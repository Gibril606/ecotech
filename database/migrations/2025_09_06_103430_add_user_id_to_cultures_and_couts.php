<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        // Ajoute user_id aux tables cultures et coûts
        Schema::table('cultures', function (Blueprint $table) {
            $table->foreignId('user_id')->nullable()->after('id')->constrained()->onDelete('cascade');
            $table->index('user_id');
        });

        Schema::table('couts', function (Blueprint $table) {
            $table->foreignId('user_id')->nullable()->after('id')->constrained()->onDelete('cascade');
            $table->index('user_id');
        });
    }

    public function down(): void
    {
        Schema::table('couts', function (Blueprint $table) {
            // Supprime la colonne user_id
            $table->dropConstrainedForeignId('user_id');
        });

        Schema::table('cultures', function (Blueprint $table) {
            $table->dropConstrainedForeignId('user_id');
        });
    }
};
