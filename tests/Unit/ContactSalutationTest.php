<?php

use App\Models\ConsultationMeetings;
use App\Models\Service;
use App\Models\User;
use Illuminate\Support\Facades\Artisan;
use Tests\TestCase;

uses(TestCase::class);

beforeEach(function () {
    $migrations = [
        'database/migrations/2014_10_12_000000_create_users_table.php',
        'database/migrations/2024_11_11_134912_add_google_id_users_table.php',
        'database/migrations/2024_10_22_132639_create_services_table.php',
        'database/migrations/2025_03_04_125430_add_ch_field_to_services_table.php',
        'database/migrations/2025_04_24_110237_create_service_categories_table.php',
        'database/migrations/2025_04_24_111139_add_service_category_field_to_services_table.php',
        'database/migrations/2024_11_05_044203_create_consultation_meetings_table.php',
        'database/migrations/2026_07_02_072237_add_source_to_consultation_meetings_table.php',
        'database/migrations/2026_12_09_004613_add_salutation_and_gender_to_consultation_meetings_table.php',
    ];

    foreach ($migrations as $path) {
        Artisan::call('migrate', ['--path' => $path]);
    }
});

function createContactService(): Service
{
    return Service::create([
        'image' => 'service.png',
        'title' => 'Layanan Pajak',
        'title_eng' => 'Tax Service',
        'title_jpn' => '税務サービス',
        'title_ch' => '税务服务',
        'slug' => 'layanan-pajak',
        'slug_eng' => 'tax-service',
        'slug_jpn' => 'tax-service-jp',
        'slug_ch' => 'tax-service-ch',
        'description' => 'Deskripsi',
        'description_eng' => 'Description',
        'description_jpn' => '説明',
        'description_ch' => '说明',
        'SEO_title' => 'SEO',
        'SEO_title_eng' => 'SEO Eng',
        'SEO_title_jpn' => 'SEO Jpn',
        'SEO_title_ch' => 'SEO Ch',
        'meta_description' => 'Meta',
        'meta_description_eng' => 'Meta Eng',
        'meta_description_jpn' => 'Meta Jpn',
        'meta_description_ch' => 'Meta Ch',
    ]);
}

test('contact form stores salutation and derives gender for all allowed options', function (string $salutation, string $expectedGender) {
    $service = createContactService();

    $response = $this->post(route('contact-store'), [
        'salutation' => $salutation,
        'name' => 'Jane Doe',
        'email' => 'jane@example.com',
        'phone' => '08123456789',
        'company' => 'Acme Corp',
        'service_id' => $service->id,
        'schedule' => '2026-12-15T10:30',
        'source' => 'Website',
        'description' => 'Need tax consultation.',
    ]);

    $response->assertSessionHasNoErrors();
    $response->assertSessionHas('type', 'success');

    $meeting = ConsultationMeetings::latest('id')->first();
    expect($meeting)->not->toBeNull();
    expect($meeting->salutation)->toBe($salutation);
    expect($meeting->gender)->toBe($expectedGender);
})->with([
    ['Mr', 'Male'],
    ['Mrs', 'Female'],
    ['Ms', 'Female'],
    ['Bapak', 'Male'],
    ['Ibu', 'Female'],
]);

test('contact form rejects missing or invalid salutation', function (?string $salutation) {
    $service = createContactService();

    $payload = [
        'name' => 'Jane Doe',
        'email' => 'jane@example.com',
        'phone' => '08123456789',
        'company' => 'Acme Corp',
        'service_id' => $service->id,
        'schedule' => '2026-12-15T10:30',
        'source' => 'Website',
        'description' => 'Need tax consultation.',
    ];

    if ($salutation !== null) {
        $payload['salutation'] = $salutation;
    }

    $response = $this->post(route('contact-store'), $payload);

    $response->assertSessionHasErrors('salutation');
})->with([
    'missing' => [null],
    'invalid' => ['Dr'],
]);

test('admin consultation meeting page includes salutation and gender', function () {
    $service = createContactService();
    $admin = User::factory()->create(['role' => 2]);

    ConsultationMeetings::create([
        'salutation' => 'Ibu',
        'gender' => 'Female',
        'name' => 'Siti',
        'email' => 'siti@example.com',
        'phone' => '08123456789',
        'company' => 'PT Maju',
        'service_id' => $service->id,
        'schedule' => '2026-12-15T10:30',
        'source' => 'Website',
        'description' => 'Consultation details',
    ]);

    $response = $this
        ->actingAs($admin)
        ->get(route('consultation-meeting.index'));

    $response->assertOk();
    $response->assertInertia(fn ($page) => $page
        ->component('Admin/ConsultationMeeting/ConsultationMeeting', false)
        ->has('meetings', 1)
        ->where('meetings.0.salutation', 'Ibu')
        ->where('meetings.0.gender', 'Female')
    );
});
