<?php

namespace Tests\Feature;

use Tests\TestCase;

class OnboardingFlowApiTest extends TestCase
{
    public function test_flow_endpoint_returns_stages_and_questions(): void
    {
        $response = $this->getJson('/api/onboarding/flow');

        $response
            ->assertOk()
            ->assertJsonStructure([
                'flow' => [
                    'flow_version',
                    'projection_default',
                    'stages',
                    'questions',
                ],
            ]);
    }
}
