<?php

namespace App\Http\Controllers;

use App\Models\Culture;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke()
    {
        // Ne récupère que les cultures de l’utilisateur connecté
        $cultures = Culture::where('user_id', Auth::id())
            ->withSum('couts as cout_variable_total', 'montant') // somme des coûts par culture
            ->orderByDesc('created_at')
            ->get()
            ->map(function ($c) {
                // Casts & calculs côté serveur
                $superficie = (float) $c->superficie;
                $rendement  = (float) $c->rendement;
                $prix       = (float) $c->prix_unitaire;
                $production = $superficie * $rendement;
                $ca         = $production * $prix;
                $couts      = (float) ($c->cout_variable_total ?? 0);
                $marge      = $ca - $couts;
                $cpt        = $production > 0 ? $couts / $production : null;
// Renvoie les données formatées à React
                return [
                    'id'                         => $c->id,
                    'nom'                        => $c->nom,
                    'superficie'                 => $superficie,
                    'rendement'                  => $rendement,
                    'prix_unitaire'              => $prix,
                    'production'                 => $production,
                    'chiffre_affaires'           => $ca,
                    'cout_variable_total'        => $couts,
                    'marge_brute'                => $marge,
                    'cout_production_par_tonne'  => $cpt,
                ];
            });
// Envoie les données à la vue React
        return Inertia::render('Home', [
            'cultures' => $cultures,
            'hasData'  => $cultures->count() > 0,
        ]);
    }
}

