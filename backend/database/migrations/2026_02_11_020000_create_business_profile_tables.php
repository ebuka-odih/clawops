<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('businesses', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('owner_user_id');
            $table->string('status')->default('draft');
            $table->timestamps();

            $table->foreign('owner_user_id')->references('id')->on('users')->cascadeOnDelete();
        });

        Schema::create('onboarding_sessions', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('business_id');
            $table->string('ai_conversation_id')->nullable();
            $table->string('stage', 1)->default('A');
            $table->json('stage_state')->nullable();
            $table->unsignedTinyInteger('completion_score')->default(0);
            $table->timestamp('last_activity_at')->nullable();
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
            $table->index(['business_id', 'stage']);
        });

        Schema::create('business_profiles', function (Blueprint $table) {
            $table->uuid('business_id')->primary();
            $table->string('display_name')->nullable();
            $table->string('legal_name')->nullable();
            $table->string('category_primary')->nullable();
            $table->json('categories_secondary')->nullable();
            $table->string('description_short')->nullable();
            $table->text('description_long')->nullable();
            $table->json('phone')->nullable();
            $table->string('email')->nullable();
            $table->string('whatsapp')->nullable();
            $table->string('website')->nullable();
            $table->string('price_band')->nullable();
            $table->json('payment_methods')->nullable();
            $table->json('booking_methods')->nullable();
            $table->string('brand_tone')->nullable();
            $table->string('status')->default('draft');
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
        });

        Schema::create('business_locations', function (Blueprint $table) {
            $table->uuid('business_id')->primary();
            $table->string('address')->nullable();
            $table->string('city')->nullable();
            $table->string('state')->nullable();
            $table->string('country')->nullable();
            $table->string('landmark')->nullable();
            $table->decimal('lat', 10, 7)->nullable();
            $table->decimal('lng', 10, 7)->nullable();
            $table->decimal('service_area_km', 8, 2)->nullable();
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
        });

        Schema::create('business_hours', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('business_id');
            $table->unsignedTinyInteger('day_of_week');
            $table->time('opens_at')->nullable();
            $table->time('closes_at')->nullable();
            $table->boolean('is_closed')->default(false);
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
            $table->unique(['business_id', 'day_of_week']);
        });

        Schema::create('business_offerings', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('business_id');
            $table->string('type');
            $table->string('name');
            $table->text('description')->nullable();
            $table->decimal('price_min', 10, 2)->nullable();
            $table->decimal('price_max', 10, 2)->nullable();
            $table->string('currency', 3)->default('NGN');
            $table->json('tags')->nullable();
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
            $table->index(['business_id', 'type']);
        });

        Schema::create('business_media', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('business_id');
            $table->string('type');
            $table->string('path');
            $table->string('source');
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
            $table->index(['business_id', 'type']);
        });

        Schema::create('business_oauth_accounts', function (Blueprint $table) {
            $table->uuid('id')->primary();
            $table->uuid('business_id');
            $table->string('provider');
            $table->string('provider_user_id')->nullable();
            $table->text('access_token')->nullable();
            $table->text('refresh_token')->nullable();
            $table->json('scopes')->nullable();
            $table->timestamp('expires_at')->nullable();
            $table->json('meta')->nullable();
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
            $table->unique(['business_id', 'provider']);
        });

        Schema::create('business_verifications', function (Blueprint $table) {
            $table->uuid('business_id')->primary();
            $table->json('completeness_report')->nullable();
            $table->json('conflicts_report')->nullable();
            $table->timestamp('verified_at')->nullable();
            $table->uuid('verified_by_user_id')->nullable();
            $table->timestamps();

            $table->foreign('business_id')->references('id')->on('businesses')->cascadeOnDelete();
            $table->foreign('verified_by_user_id')->references('id')->on('users')->nullOnDelete();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('business_verifications');
        Schema::dropIfExists('business_oauth_accounts');
        Schema::dropIfExists('business_media');
        Schema::dropIfExists('business_offerings');
        Schema::dropIfExists('business_hours');
        Schema::dropIfExists('business_locations');
        Schema::dropIfExists('business_profiles');
        Schema::dropIfExists('onboarding_sessions');
        Schema::dropIfExists('businesses');
    }
};
