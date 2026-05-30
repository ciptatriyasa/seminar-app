<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->decimal('price', 10, 2);
            $table->integer('quota');
            $table->integer('sold_count')->default(0);
            $table->string('status')->default('Available'); // Available, Sold Out, Coming Soon, Closed
            $table->text('description')->nullable();
            $table->text('benefits')->nullable(); // Bisa menyimpan format teks panjang atau JSON
            $table->dateTime('sales_start');
            $table->dateTime('sales_end');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};