<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\API\TicketController;
use App\Http\Controllers\API\RegistrationController;
use App\Http\Controllers\API\PaymentController;

// Public Routes (Dapat diakses Guest)
Route::get('/tickets', [TicketController::class, 'index']);

// Protected Routes (Harus Login - Participant & Admin bisa akses)
Route::middleware('auth:sanctum')->group(function () {
    
    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Fitur Peserta
    Route::get('/my-registrations', [RegistrationController::class, 'index']);
    Route::post('/register-event', [RegistrationController::class, 'store']);
    Route::post('/upload-payment/{registration_id}', [PaymentController::class, 'uploadProof']);
});

// Admin Only Routes (Harus Login + Role Admin)
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    
    // Konfirmasi Pembayaran
    Route::post('/verify-payment/{payment_id}', [PaymentController::class, 'verifyPayment']);
    
    // Nantinya Anda bisa menambahkan rute manajemen tiket, laporan, dll di sini
    // Route::post('/tickets', [TicketController::class, 'store']);
    // Route::put('/tickets/{id}', [TicketController::class, 'update']);
});