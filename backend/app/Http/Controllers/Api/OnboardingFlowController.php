<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;

class OnboardingFlowController extends Controller
{
    public function __invoke(): JsonResponse
    {
        return response()->json([
            'flow' => config('onboarding'),
        ]);
    }
}
