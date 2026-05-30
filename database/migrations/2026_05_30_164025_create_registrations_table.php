<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('ticket_id')->constrained('tickets')->onDelete('cascade');
            $table->string('full_name');
            $table->string('email');
            $table->string('phone');
            $table->string('institution');
            $table->string('position');
            $table->string('payment_status')->default('Menunggu Pembayaran'); // Menunggu Pembayaran, Menunggu Konfirmasi Admin, Pembayaran Dikonfirmasi, Pembayaran Ditolak
            $table->string('registration_status')->default('Active'); // Active, Canceled
            $table->string('ticket_number')->unique()->nullable(); // Terisi otomatis setelah payment dikonfirmasi
            $table->boolean('whatsapp_group_access')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registrations');
    }
};