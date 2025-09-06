<?php

namespace App\Http\Controllers;

use App\Models\Culture;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CultureController extends Controller
{
    public function create()// FORMULAIRE CRÉATION D’UNE CULTURE
    {
        return Inertia::render('Cultures/Create');
    }

    public function store(Request $request)// ENREGISTREMENT D’UNE NOUVELLE CULTURE
    {
        $data = $request->validate([
            'nom'             => 'required|string|max:255',
            'superficie'      => 'required|numeric|min:0',
            'rendement'       => 'required|numeric|min:0',
            'prix_unitaire'   => 'required|numeric|min:0',
            'date_implantation' => 'nullable|date',
        ]);

        $data['user_id'] = auth()->id(); //  attache au bon utilisateur

        Culture::create($data);

        return redirect()->route('home')->with('success', 'Culture enregistrée.');
    }

    public function edit(Culture $culture)// FORMULAIRE D’ÉDITION D’UNE CULTURE
    {
        // Charger les coûts liés à la culture
        $culture->load('couts');

        return Inertia::render('Cultures/Edit', [
            'culture' => $culture,
            'couts'   => $culture->couts->map(function ($c) {
                return [
                    'id'            => $c->id,
                    'type'          => $c->type,
                    'montant'       => (float) $c->montant, //  cast en float
                    'date_depense'  => $c->date_depense,
                ];
            }),
        ]);
    }

    public function update(Request $request, Culture $culture)//  MISE À JOUR D’UNE CULTURE
    {
        $data = $request->validate([
            'nom'             => 'required|string|max:255',
            'superficie'      => 'required|numeric|min:0',
            'rendement'       => 'required|numeric|min:0',
            'prix_unitaire'   => 'required|numeric|min:0',
            'date_implantation' => 'nullable|date',
        ]);

        $culture->update($data);

        return redirect()->route('home')->with('success', 'Culture mise à jour.');
    }

    public function destroy(Culture $culture)//  SUPPRESSION D’UNE CULTURE
    {
        $culture->delete();

        return redirect()->route('home')->with('success', 'Culture supprimée.');
    }
}
