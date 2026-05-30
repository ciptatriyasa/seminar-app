<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function index()
    {
        // Mengambil semua tiket yang tidak ditutup
        $tickets = Ticket::where('status', '!=', 'Closed')->get();
        
        return response()->json([
            'success' => true,
            'message' => 'Daftar Tiket Berhasil Diambil',
            'data'    => $tickets
        ], 200);
    }
}