<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('registration_id')->constrained('registrations')->onDelete('cascade');
            $table->decimal('amount', 10, 2);
            $table->string('payment_proof'); // Menyimpan nama file/path foto bukti transfer
            $table->string('status')->default('Menunggu Konfirmasi Admin');
            $table->text('admin_note')->nullable(); // Catatan jika pembayaran ditolak
            $table->foreignId('confirmed_by')->nullable()->constrained('users')->onDelete('set null'); // Admin yang memverifikasi
            $table->timestamp('confirmed_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};