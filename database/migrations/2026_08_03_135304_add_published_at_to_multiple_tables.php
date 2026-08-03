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
        Schema::table('articles', function (Blueprint $table) {
            $table->timestamp('published_at')->nullable()->after('created_at');
        });
        Schema::table('tax_updates', function (Blueprint $table) {
            $table->timestamp('published_at')->nullable()->after('created_at');
        });
        Schema::table('tax_events', function (Blueprint $table) {
            $table->timestamp('published_at')->nullable()->after('created_at');
        });
        Schema::table('regulations', function (Blueprint $table) {
            $table->timestamp('published_at')->nullable()->after('created_at');
        });
        Schema::table('advisories', function (Blueprint $table) {
            $table->timestamp('published_at')->nullable()->after('created_at');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('articles', function (Blueprint $table) {
            $table->dropColumn('published_at');
        });
        Schema::table('tax_updates', function (Blueprint $table) {
            $table->dropColumn('published_at');
        });
        Schema::table('tax_events', function (Blueprint $table) {
            $table->dropColumn('published_at');
        });
        Schema::table('regulations', function (Blueprint $table) {
            $table->dropColumn('published_at');
        });
        Schema::table('advisories', function (Blueprint $table) {
            $table->dropColumn('published_at');
        });
    }
};
