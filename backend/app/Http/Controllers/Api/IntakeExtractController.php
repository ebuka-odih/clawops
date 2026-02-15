<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\IntakeExtractionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class IntakeExtractController extends Controller
{
    public function __invoke(Request $request, IntakeExtractionService $service): JsonResponse
    {
        $data = $request->validate([
            'input' => ['required', 'string', 'max:4000'],
            'aiRefine' => ['sometimes', 'boolean'],
        ]);

        try {
            $payload = $service->extract((string) $data['input'], (bool) ($data['aiRefine'] ?? false));

            return response()->json($payload);
        } catch (\Throwable $error) {
            return response()->json([
                'signals' => [
                    'sourceType' => 'fallback',
                    'summary' => 'Extractor fallback used due to source fetch error.',
                ],
                'snapshotPatch' => [],
                'mode' => 'fallback_error',
                'error' => $error->getMessage(),
            ]);
        }
    }
}
