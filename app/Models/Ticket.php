<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Ticket extends Model
{
    protected $fillable = [
        'name', 'price', 'quota', 'sold_count', 'status', 
        'description', 'benefits', 'sales_start', 'sales_end'
    ];

    public function registrations()
    {
        return $this->hasMany(Registration::class);
    }
}