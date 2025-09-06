<?php

namespace App\Http\Controllers;

use App\Models\Cout;
use App\Models\Culture;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CoutController extends Controller
{
    // FORMULAIRE CRÉATION D’UN COÛT 
    public function create()
    {
        // Charger toutes les cultures pour le <select>
        $cultures = Culture::select('id', 'nom')->orderBy('nom')->get();

        return Inertia::render('Couts/Create', [
            'cultures' => $cultures, // ✅ toujours défini côté React
        ]);
    }

    //  ENREGISTREMENT D’UN NOUVEAU COÛT 
    public function store(Request $request)
    {
        $data = $request->validate([
            'culture_id'   => 'required|exists:cultures,id',
            'type'         => 'required|string|max:255',
            'montant'      => 'required|numeric|min:0',
            'date_depense' => 'nullable|date',
        ]);
        $data['user_id'] = auth()->id(); // attache au bon utilisateur

        Cout::create($data);

        return redirect()->route('home')->with('success', 'Coût enregistré.');
    }

    // FORMULAIRE D’ÉDITION D’UN COÛT
    public function edit(Cout $cout)
    {
        $cultures = Culture::select('id', 'nom')->orderBy('nom')->get();

        return Inertia::render('Couts/Edit', [
            'cout'     => $cout,     //  envoyé au React
            'cultures' => $cultures, //  toujours défini
        ]);
    }

    //  MISE À JOUR D’UN COÛT 
    public function update(Request $request, Cout $cout)
    {
        $data = $request->validate([
            'culture_id'   => 'required|exists:cultures,id',
            'type'         => 'required|string|max:255',
            'montant'      => 'required|numeric|min:0',
            'date_depense' => 'nullable|date',
        ]);

        $cout->update($data);

        return redirect()->route('home')->with('success', 'Coût mis à jour.');
    }

    //  SUPPRESSION D’UN COÛT 
    public function destroy(Cout $cout)
    {
        $cout->delete();

        return redirect()->route('home')->with('success', 'Coût supprimé.');
    }
}
