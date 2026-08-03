<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Regulation extends Model
{
    protected $fillable = [
        'title', 
        'title_eng', 
        'title_jp', 
        'slug', 
        'slug_eng', 
        'slug_jp', 
        'document',
        'published_at'
    ];

    public function scopePublished($query)
    {
        return $query->where(function ($q) {
            $q->whereNull('published_at')->orWhere('published_at', '<=', now());
        });
    }
}
