<?php
// routes/web.php - Définit les routes web de l'application
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\CultureController;
use App\Http\Controllers\CoutController;
// Tableau de bord (après connexion)
Route::get('/dashboard',[DashboardController::class, '__invoke'])->middleware(['auth', 'verified'])->name('dashboard');
// Page d’accueil (tableau récapitulatif OU onboarding si aucune donnée)
Route::get('/', DashboardController::class)->middleware(['auth', 'verified'])->name('home');


// Cultures (CRUD)
Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/cultures/creer', [CultureController::class, 'create'])->name('cultures.create');
    Route::post('/cultures', [CultureController::class, 'store'])->name('cultures.store');
    Route::get('/cultures/{culture}/modifier', [CultureController::class, 'edit'])->name('cultures.edit');
    Route::put('/cultures/{culture}', [CultureController::class, 'update'])->name('cultures.update');
    Route::delete('/cultures/{culture}', [CultureController::class, 'destroy'])->name('cultures.destroy');

    // Coûts (CRUD)
    Route::get('/couts/creer', [CoutController::class, 'create'])->name('couts.create');
    Route::post('/couts', [CoutController::class, 'store'])->name('couts.store');
    Route::get('/couts/{cout}/modifier', [CoutController::class, 'edit'])->name('couts.edit');
    Route::put('/couts/{cout}', [CoutController::class, 'update'])->name('couts.update');
    Route::delete('/couts/{cout}', [CoutController::class, 'destroy'])->name('couts.destroy');
});

require __DIR__.'/auth.php';// Routes d'authentification (login, register, etc.)
