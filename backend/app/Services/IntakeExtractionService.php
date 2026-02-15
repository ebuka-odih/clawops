<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Str;

class IntakeExtractionService
{
    public function extract(string $rawInput, bool $aiRefine = false): array
    {
        $normalized = $this->ensureUrl($rawInput);
        $isUrl = $this->looksLikeUrl($normalized);

        if ($isUrl && Str::contains($normalized, 'instagram.com')) {
            $signals = $this->instagramLinkSignals($normalized);
        } elseif ($isUrl) {
            $signals = $this->fetchWebsiteSignals($normalized);
        } else {
            $signals = $this->textSignals($rawInput);
        }

        $basePatch = $this->buildSnapshotPatch($rawInput, $signals);
        $refined = $this->maybeRefineWithOpenRouter($basePatch, $signals, $rawInput, $aiRefine);

        return [
            'signals' => $signals,
            'snapshotPatch' => $refined['patch'],
            'mode' => $refined['mode'],
        ];
    }

    private function looksLikeUrl(string $input): bool
    {
        return filter_var($input, FILTER_VALIDATE_URL) !== false;
    }

    private function ensureUrl(string $raw): string
    {
        $trimmed = trim($raw);
        if ($trimmed === '') {
            return '';
        }

        if ($this->looksLikeUrl($trimmed)) {
            return $trimmed;
        }

        if (preg_match('/^[\w.-]+\.[A-Za-z]{2,}/', $trimmed) === 1) {
            return 'https://'.$trimmed;
        }

        return $trimmed;
    }

    private function extractTag(string $html, string $pattern): string
    {
        if (preg_match($pattern, $html, $matches) === 1 && isset($matches[1])) {
            return trim($matches[1]);
        }

        return '';
    }

    private function stripHtml(string $text): string
    {
        $withoutScripts = preg_replace('/<script[\s\S]*?<\/script>/i', ' ', $text) ?? $text;
        $withoutStyles = preg_replace('/<style[\s\S]*?<\/style>/i', ' ', $withoutScripts) ?? $withoutScripts;
        $withoutTags = preg_replace('/<[^>]+>/', ' ', $withoutStyles) ?? $withoutStyles;
        $normalizedSpaces = preg_replace('/\s+/', ' ', $withoutTags) ?? $withoutTags;

        return trim($normalizedSpaces);
    }

    private function inferIndustry(string $sourceText): string
    {
        $text = Str::lower($sourceText);
        if (preg_match('/clean|fumigation|upholstery|janitor|sanitation/', $text) === 1) {
            return 'Home Services';
        }
        if (preg_match('/law|legal|attorney|contract/', $text) === 1) {
            return 'Legal Services';
        }
        if (preg_match('/salon|barber|beauty|hair/', $text) === 1) {
            return 'Beauty & Wellness';
        }
        if (preg_match('/marketing|seo|ads|agency/', $text) === 1) {
            return 'Marketing Services';
        }
        if (preg_match('/software|saas|app|automation|ai/', $text) === 1) {
            return 'Software';
        }

        return 'Professional Services';
    }

    private function inferLocation(string $sourceText): string
    {
        if (preg_match('/\b(in|from|at)\s+([A-Z][a-zA-Z\s]{2,30})/', $sourceText, $explicit) === 1 && isset($explicit[2])) {
            return trim($explicit[2]);
        }

        $lower = Str::lower($sourceText);
        if (Str::contains($lower, 'abuja')) {
            return 'Abuja';
        }
        if (Str::contains($lower, 'lagos')) {
            return 'Lagos';
        }
        if (Str::contains($lower, 'berlin')) {
            return 'Berlin';
        }
        if (Str::contains($lower, 'london')) {
            return 'London';
        }
        if (Str::contains($lower, 'new york') || Str::contains($lower, 'nyc')) {
            return 'New York';
        }

        return 'Not specified';
    }

    private function inferAudience(string $industry, string $sourceText): string
    {
        $lower = Str::lower($sourceText);
        if ($industry === 'Home Services') {
            if (preg_match('/commercial|office|facility|industrial/', $lower) === 1) {
                return 'Facility managers and businesses needing reliable cleaning';
            }

            return 'Households and busy professionals needing trusted cleaning';
        }

        if ($industry === 'Legal Services') {
            return 'Founders and operators needing legal clarity';
        }
        if ($industry === 'Software') {
            return 'Teams seeking efficiency through automation';
        }
        if ($industry === 'Marketing Services') {
            return 'Growth-focused business owners';
        }

        return 'Decision-makers seeking a reliable specialist';
    }

    private function inferOffer(string $industry, string $sourceText): string
    {
        $lower = Str::lower($sourceText);

        if ($industry === 'Home Services') {
            if (preg_match('/fumigation|pest/', $lower) === 1) {
                return 'Fumigation and pest control services';
            }
            if (preg_match('/upholstery|sofa|chair/', $lower) === 1) {
                return 'Upholstery and sofa deep-cleaning services';
            }
            if (preg_match('/commercial|industrial/', $lower) === 1) {
                return 'Commercial and industrial cleaning services';
            }

            return 'Residential and commercial cleaning services';
        }

        if ($industry === 'Legal Services') {
            return 'Contract drafting, review, and advisory';
        }
        if ($industry === 'Software') {
            return 'Subscription software platform';
        }
        if ($industry === 'Marketing Services') {
            return 'Lead generation and conversion campaigns';
        }

        return 'Specialized service package';
    }

    private function inferTone(string $sourceText): string
    {
        $text = Str::lower($sourceText);
        if (preg_match('/premium|luxury|elite/', $text) === 1) {
            return 'Premium';
        }
        if (preg_match('/fast|quick|instant/', $text) === 1) {
            return 'Urgent';
        }
        if (preg_match('/trusted|verified|certified/', $text) === 1) {
            return 'Trustworthy';
        }

        return 'Confident';
    }

    private function parseInstagramUsername(string $urlText): ?string
    {
        $path = parse_url($this->ensureUrl($urlText), PHP_URL_PATH);
        if (! is_string($path) || $path === '') {
            return null;
        }

        $segments = array_values(array_filter(explode('/', $path)));
        if (count($segments) === 0) {
            return null;
        }

        $first = $segments[0];
        if (in_array($first, ['p', 'reel', 'stories', 'explore', 'accounts'], true)) {
            return null;
        }

        return $first;
    }

    private function instagramLinkSignals(string $input): array
    {
        $username = $this->parseInstagramUsername($input) ?? '';

        return [
            'sourceType' => 'instagram',
            'profileHandle' => $username,
            'businessName' => $username !== '' ? str_replace(['_', '-'], ' ', $username) : 'Instagram Business',
            'summary' => 'Instagram URL captured as owner-provided reference. No scraping is performed without an official OAuth connection.',
        ];
    }

    private function fetchWebsiteSignals(string $input): array
    {
        $normalizedUrl = $this->ensureUrl($input);
        $response = Http::timeout(12)->withHeaders([
            'user-agent' => 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
            'accept' => 'text/html,application/xhtml+xml',
        ])->get($normalizedUrl);

        if (! $response->successful()) {
            throw new \RuntimeException('Website fetch failed ('.$response->status().')');
        }

        $html = (string) $response->body();
        $title = $this->extractTag($html, '/<title[^>]*>([^<]*)<\/title>/i');
        $description = $this->extractTag($html, '/<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)["\'][^>]*>/i');
        if ($description === '') {
            $description = $this->extractTag($html, '/<meta[^>]+content=["\']([^"\']*)["\'][^>]+name=["\']description["\'][^>]*>/i');
        }
        if ($description === '') {
            $description = $this->extractTag($html, '/<meta[^>]+property=["\']og:description["\'][^>]+content=["\']([^"\']*)["\'][^>]*>/i');
        }
        $siteName = $this->extractTag($html, '/<meta[^>]+property=["\']og:site_name["\'][^>]+content=["\']([^"\']*)["\'][^>]*>/i');

        return [
            'sourceType' => 'website',
            'normalizedUrl' => $normalizedUrl,
            'title' => $title,
            'description' => $description,
            'siteName' => $siteName,
            'textSnippet' => Str::limit($this->stripHtml($html), 1200, ''),
            'summary' => 'Website metadata and visible page copy extracted.',
        ];
    }

    private function textSignals(string $input): array
    {
        return [
            'sourceType' => 'text',
            'textSnippet' => $input,
            'summary' => 'Business details extracted from text input.',
        ];
    }

    private function buildSnapshotPatch(string $input, array $signals): array
    {
        $sourceText = implode("\n", array_filter([
            $input,
            $signals['businessName'] ?? null,
            $signals['bio'] ?? null,
            $signals['category'] ?? null,
            $signals['title'] ?? null,
            $signals['siteName'] ?? null,
            $signals['description'] ?? null,
            $signals['textSnippet'] ?? null,
        ]));

        $industry = $this->inferIndustry($sourceText);
        $location = $this->inferLocation($sourceText);

        $businessName = $signals['businessName']
            ?? $signals['siteName']
            ?? $signals['title']
            ?? (isset($signals['profileHandle']) ? str_replace('_', ' ', (string) $signals['profileHandle']) : null)
            ?? 'Inferred Business';

        return [
            'business_name' => $businessName,
            'industry' => $industry,
            'location' => $location,
            'target_audience' => $this->inferAudience($industry, $sourceText),
            'core_offer' => $this->inferOffer($industry, $sourceText),
            'tone_guess' => $this->inferTone($sourceText),
            'confidence' => ($signals['sourceType'] ?? '') === 'website' ? 0.82 : 0.74,
        ];
    }

    private function extractJsonObject(string $content): ?array
    {
        if ($content === '') {
            return null;
        }

        if (preg_match('/```json\s*([\s\S]*?)```/i', $content, $fenced) === 1 && isset($fenced[1])) {
            $decoded = json_decode($fenced[1], true);
            if (is_array($decoded)) {
                return $decoded;
            }
        }

        $firstBrace = strpos($content, '{');
        $lastBrace = strrpos($content, '}');
        if ($firstBrace === false || $lastBrace === false || $lastBrace <= $firstBrace) {
            return null;
        }

        $decoded = json_decode(substr($content, $firstBrace, $lastBrace - $firstBrace + 1), true);

        return is_array($decoded) ? $decoded : null;
    }

    private function sanitizePatchFromAi(array $candidate): array
    {
        $next = [];
        foreach (['business_name', 'industry', 'location', 'target_audience', 'core_offer', 'tone_guess'] as $key) {
            if (isset($candidate[$key]) && is_string($candidate[$key]) && trim($candidate[$key]) !== '') {
                $next[$key] = trim($candidate[$key]);
            }
        }

        if (isset($candidate['confidence']) && is_numeric($candidate['confidence'])) {
            $next['confidence'] = max(0, min(1, (float) $candidate['confidence']));
        }

        return $next;
    }

    private function maybeRefineWithOpenRouter(array $basePatch, array $signals, string $input, bool $aiRefine): array
    {
        if (! $aiRefine) {
            return ['patch' => $basePatch, 'mode' => 'deterministic'];
        }

        $apiKey = config('services.openrouter.key');
        if (! is_string($apiKey) || $apiKey === '') {
            return ['patch' => $basePatch, 'mode' => 'deterministic_no_key'];
        }

        $baseUrl = rtrim((string) config('services.openrouter.base_url'), '/');
        $model = (string) config('services.openrouter.model');

        try {
            $response = Http::timeout(20)->withHeaders([
                'Authorization' => 'Bearer '.$apiKey,
                'Content-Type' => 'application/json',
                'HTTP-Referer' => config('app.url'),
                'X-Title' => config('app.name').' Intake Extraction',
            ])->post($baseUrl.'/chat/completions', [
                'model' => $model,
                'temperature' => 0,
                'response_format' => ['type' => 'json_object'],
                'messages' => [
                    [
                        'role' => 'system',
                        'content' => 'You extract business snapshot fields. Return only JSON with keys: business_name, industry, location, target_audience, core_offer, tone_guess, confidence (0-1).',
                    ],
                    [
                        'role' => 'user',
                        'content' => json_encode([
                            'input' => $input,
                            'signals' => $signals,
                            'baseline' => $basePatch,
                        ], JSON_THROW_ON_ERROR),
                    ],
                ],
            ]);

            if (! $response->successful()) {
                return ['patch' => $basePatch, 'mode' => 'deterministic_openrouter_'.$response->status()];
            }

            $content = (string) data_get($response->json(), 'choices.0.message.content', '');
            $parsed = $this->extractJsonObject($content);
            $aiPatch = $parsed ? $this->sanitizePatchFromAi($parsed) : [];

            return [
                'patch' => array_merge($basePatch, $aiPatch),
                'mode' => count($aiPatch) > 0 ? 'openrouter_refined' : 'deterministic_openrouter_empty',
            ];
        } catch (\Throwable) {
            return ['patch' => $basePatch, 'mode' => 'deterministic_openrouter_error'];
        }
    }
}
