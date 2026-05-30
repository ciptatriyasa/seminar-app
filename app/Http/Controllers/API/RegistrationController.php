<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Registration;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class RegistrationController extends Controller
{
    // Mengambil riwayat pendaftaran user yang sedang login (Untuk Dashboard Peserta)
    public function index()
    {
        $registrations = Registration::with(['ticket', 'payment'])
            ->where('user_id', Auth::id())
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $registrations
        ]);
    }

    // Memproses form pendaftaran
    public function store(Request $request)
    {
        $validated = $request->validate([
            'ticket_id' => 'required|exists:tickets,id',
            'full_name' => 'required|string|max:255',
            'email' => 'required|email',
            'phone' => 'required|string|max:20',
            'institution' => 'required|string|max:255',
            'position' => 'required|string|max:255',
        ]);

        try {
            DB::beginTransaction();

            // Pengecekan kuota tiket
            $ticket = Ticket::lockForUpdate()->find($validated['ticket_id']);
            
            if ($ticket->status !== 'Available' || $ticket->quota <= 0) {
                return response()->json([
                    'success' => false,
                    'message' => 'Maaf, tiket sudah habis atau tidak tersedia.'
                ], 400);
            }

            // Membuat record pendaftaran
            $registration = Registration::create([
                'user_id' => Auth::id(),
                'ticket_id' => $ticket->id,
                'full_name' => $validated['full_name'],
                'email' => $validated['email'],
                'phone' => $validated['phone'],
                'institution' => $validated['institution'],
                'position' => $validated['position'],
                'payment_status' => 'Menunggu Pembayaran',
                'registration_status' => 'Active',
            ]);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Pendaftaran berhasil, silakan lanjutkan ke pembayaran.',
                'data' => $registration
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan sistem: ' . $e->getMessage()
            ], 500);
        }
    }
}