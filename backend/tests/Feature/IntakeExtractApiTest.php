<?php

namespace Tests\Feature;

use Tests\TestCase;

class IntakeExtractApiTest extends TestCase
{
    public function test_instagram_input_is_treated_as_link_reference_only(): void
    {
        $response = $this->postJson('/api/intake/extract', [
            'input' => 'https://instagram.com/divinecuts',
            'aiRefine' => false,
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('signals.sourceType', 'instagram')
            ->assertJsonPath('mode', 'deterministic');
    }

    public function test_text_input_returns_snapshot_patch(): void
    {
        $response = $this->postJson('/api/intake/extract', [
            'input' => 'We provide legal advisory for startups in Lagos.',
            'aiRefine' => false,
        ]);

        $response
            ->assertOk()
            ->assertJsonPath('signals.sourceType', 'text')
            ->assertJsonStructure([
                'snapshotPatch' => [
                    'business_name',
                    'industry',
                    'location',
                    'target_audience',
                    'core_offer',
                    'tone_guess',
                    'confidence',
                ],
            ]);
    }
}
