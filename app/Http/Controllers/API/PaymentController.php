<?php

namespace App\Http\Controllers\API;

use App\Http\Controllers\Controller;
use App\Models\Payment;
use App\Models\Registration;
use App\Models\Ticket;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

class PaymentController extends Controller
{
    // Peserta mengunggah bukti pembayaran
    public function uploadProof(Request $request, $registration_id)
    {
        $request->validate([
            'payment_proof' => 'required|image|mimes:jpeg,png,jpg|max:2048',
        ]);

        $registration = Registration::where('id', $registration_id)
            ->where('user_id', Auth::id())
            ->firstOrFail();

        // Menyimpan file bukti bayar ke storage/app/public/payments
        $path = $request->file('payment_proof')->store('payments', 'public');

        $payment = Payment::updateOrCreate(
            ['registration_id' => $registration->id],
            [
                'amount' => $registration->ticket->price,
                'payment_proof' => $path,
                'status' => 'Menunggu Konfirmasi Admin'
            ]
        );

        $registration->update(['payment_status' => 'Menunggu Konfirmasi Admin']);

        return response()->json([
            'success' => true,
            'message' => 'Bukti pembayaran berhasil diunggah. Menunggu verifikasi admin.',
            'data' => $payment
        ]);
    }

    // Admin memverifikasi pembayaran
    public function verifyPayment(Request $request, $payment_id)
    {
        $validated = $request->validate([
            'status' => 'required|in:Dikonfirmasi,Ditolak',
            'admin_note' => 'nullable|string'
        ]);

        try {
            DB::beginTransaction();

            $payment = Payment::with('registration.ticket')->findOrFail($payment_id);
            $registration = $payment->registration;
            $ticket = $registration->ticket;

            if ($validated['status'] === 'Dikonfirmasi') {
                // Generate Nomor Tiket Otomatis (Contoh: TL2026-0001)
                $ticketNumber = 'TL' . date('Y') . '-' . str_pad($registration->id, 4, '0', STR_PAD_LEFT);

                // Kurangi kuota tiket dan tambah sold count
                $ticket->decrement('quota');
                $ticket->increment('sold_count');

                // Jika kuota habis setelah dikurangi, ubah status tiket
                if ($ticket->quota === 0) {
                    $ticket->update(['status' => 'Sold Out']);
                }

                $registration->update([
                    'payment_status' => 'Pembayaran Dikonfirmasi',
                    'ticket_number' => $ticketNumber,
                    'whatsapp_group_access' => true
                ]);

                $payment->update([
                    'status' => 'Dikonfirmasi',
                    'confirmed_by' => Auth::id(),
                    'confirmed_at' => now()
                ]);

            } else {
                // Jika ditolak
                $registration->update(['payment_status' => 'Pembayaran Ditolak']);
                $payment->update([
                    'status' => 'Ditolak',
                    'admin_note' => $validated['admin_note'],
                    'confirmed_by' => Auth::id(),
                    'confirmed_at' => now()
                ]);
            }

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Verifikasi pembayaran berhasil disimpan.'
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan sistem: ' . $e->getMessage()
            ], 500);
        }
    }
}