<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    protected $fillable = [
        'registration_id', 'amount', 'payment_proof', 'status', 
        'admin_note', 'confirmed_by', 'confirmed_at'
    ];

    public function registration()
    {
        return $this->belongsTo(Registration::class);
    }

    public function admin()
    {
        return $this->belongsTo(User::class, 'confirmed_by');
    }
}