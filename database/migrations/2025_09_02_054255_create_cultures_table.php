<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('cultures', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); 
            //  Chaque culture appartient à un utilisateur
            $table->string('nom');
            $table->decimal('superficie', 8, 2)->default(0);
            $table->decimal('rendement', 8, 2)->default(0);
            $table->decimal('prix_unitaire', 10, 2)->default(0);
            $table->date('date_implantation')->nullable();
            $table->timestamps();
        });
    }


    public function down(): void {// Supprime le tableau des cultures
        Schema::dropIfExists('cultures');
    }
};
