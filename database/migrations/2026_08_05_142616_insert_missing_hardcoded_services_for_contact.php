<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $services = [
            'Tax Audit Assistance',
            'Annual Tax Return Reporting Service For Corporations And Individuals',
            'Tax Refund Assistance',
            'SP2DK Assistance',
            'Tax Planning',
            'Authorized Economic Operator'
        ];

        foreach ($services as $serviceTitle) {
            DB::table('services')->insertOrIgnore([
                'title' => $serviceTitle,
                'title_eng' => $serviceTitle,
                'title_jpn' => $serviceTitle,
                'slug' => \Illuminate\Support\Str::slug($serviceTitle),
                'description' => $serviceTitle,
                'description_eng' => $serviceTitle,
                'description_jpn' => $serviceTitle,
                'SEO_title' => $serviceTitle,
                'SEO_title_eng' => $serviceTitle,
                'SEO_title_jpn' => $serviceTitle,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        $services = [
            'Tax Audit Assistance',
            'Annual Tax Return Reporting Service For Corporations And Individuals',
            'Tax Refund Assistance',
            'SP2DK Assistance',
            'Tax Planning',
            'Authorized Economic Operator'
        ];

        DB::table('services')->whereIn('title', $services)->delete();
    }
};
