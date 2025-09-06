<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
        public function up(): void
    {
        Schema::create('couts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade'); 
            //  Chaque coût appartient à un utilisateur
            $table->foreignId('culture_id')->constrained()->onDelete('cascade');
            $table->string('type');
            $table->decimal('montant', 10, 2);
            $table->date('date_depense')->nullable();
            $table->timestamps();
        });
    }


    public function down(): void {// Supprime le tableau des coûts
        Schema::dropIfExists('couts');
    }
};
