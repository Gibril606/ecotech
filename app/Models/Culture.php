<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Culture extends Model
{
    use HasFactory;

    // Champs autorisés à l'insertion/mise à jour (sécurité mass assignment).
    protected $fillable = [
        'nom',
        'superficie',
        'rendement',
        'prix_unitaire',
        'date_implantation',
        'user_id', //  On lie chaque culture à un utilisateur
    ];

   // Relation : une culture appartient à un utilisateur.
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relation : une culture a plusieurs coûts.
    public function couts()
    {
        return $this->hasMany(Cout::class);
    }

   // Accessor : calcule la production (superficie × rendement).
    public function getProductionAttribute()
    {
        return $this->superficie * $this->rendement;
    }

   // Accessor : calcule le chiffre d’affaires (production × prix unitaire).
    public function getChiffreAffairesAttribute()
    {
        return $this->production * $this->prix_unitaire;
    }

    // Accessor : calcule la marge brute (chiffre d’affaires - coûts).
    public function getMargeBruteAttribute()
    {
        return $this->chiffre_affaires - $this->couts->sum('montant');
    }

    // Accessor : calcule le coût de production par tonne (coûts / production).
    public function getCoutProductionParTonneAttribute()
    {
        return $this->production > 0
            ? $this->couts->sum('montant') / $this->production
            : null;
    }
}
