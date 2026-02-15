<?php

use App\Http\Controllers\Api\IntakeExtractController;
use App\Http\Controllers\Api\OnboardingFlowController;
use Illuminate\Support\Facades\Route;

Route::get('/onboarding/flow', OnboardingFlowController::class);
Route::post('/intake/extract', IntakeExtractController::class);
