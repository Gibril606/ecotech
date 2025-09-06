<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Cout extends Model
{
    use HasFactory;

   // Champs autorisés à l'insertion/mise à jour (sécurité mass assignment).
    protected $fillable = [
        'type',
        'montant',
        'date',
        'culture_id',
        'user_id', //  Chaque coût appartient aussi à un utilisateur
    ];

    // Relation : un coût appartient à une culture.
    public function culture()
    {
        return $this->belongsTo(Culture::class);
    }

    // Relation : un coût appartient à un utilisateur.
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
