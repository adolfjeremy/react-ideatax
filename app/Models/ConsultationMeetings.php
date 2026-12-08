<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ConsultationMeetings extends Model
{
    protected $fillable = [
        'name',
        'salutation',
        'gender',
        'email',
        'phone',
        'company',
        'service_id',
        'schedule',
        'description',
        'source',
    ];

    public function service()
    {
        return $this->belongsTo(Service::class, "service_id", "id");
    }
}
