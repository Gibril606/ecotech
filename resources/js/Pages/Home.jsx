import React from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Link, Head } from '@inertiajs/react';

export default function Home({ cultures, hasData }) {
  return (
    <MainLayout>
      <Head title="Accueil" />

      {!hasData ? (
        // --- Cas 1 : aucune donnée (1ere connection) 
        <section className="bg-white rounded-xl p-6 border">
          <h1 className="text-2xl font-semibold mb-2">Bienvenue sur AgriCalc</h1>
          <p className="text-sm text-slate-600 mb-6">
            Commencez par enregistrer votre première culture, puis ajoutez vos coûts pour obtenir le coût de production et la marge brute.
          </p>
          <div className="flex gap-3">
            <Link href={route('cultures.create')} className="px-4 py-2 rounded-lg bg-blue-600 text-white">
              Ajouter une culture
            </Link>
            <Link href={route('couts.create')} className="px-4 py-2 rounded-lg border">
              Ajouter un coût
            </Link>
          </div>
        </section>
      ) : (
        // --- Cas 2 : données présentes => tableau récapitulatif ---
        <section className="bg-white rounded-xl p-6 border">
          <h1 className="text-xl font-semibold mb-4">Tableau récapitulatif</h1>

          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="text-left p-2">Culture</th>
                  <th className="text-right p-2">Superficie (ha)</th>
                  <th className="text-right p-2">Rendement (t/ha)</th>
                  <th className="text-right p-2">Production (t)</th>
                  <th className="text-right p-2">Prix (par t)</th>
                  <th className="text-right p-2">Chiffre d'affaires</th>
                  <th className="text-right p-2">Coûts</th>
                  <th className="text-right p-2">Marge brute</th>
                  <th className="text-right p-2">Coût prod./t</th>
                  <th className="text-right p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cultures.map(c => (
                  <tr key={c.id} className="border-b last:border-0">
                    <td className="p-2">{c.nom}</td>
                    <td className="p-2 text-right">{c.superficie.toFixed(2)}</td>
                    <td className="p-2 text-right">{c.rendement.toFixed(2)}</td>
                    <td className="p-2 text-right">{c.production.toFixed(2)}</td>
                    <td className="p-2 text-right">{c.prix_unitaire.toFixed(2)}</td>
                    <td className="p-2 text-right">{c.chiffre_affaires.toFixed(2)}</td>
                    <td className="p-2 text-right">{c.cout_variable_total.toFixed(2)}</td>
                    <td className="p-2 text-right">{c.marge_brute.toFixed(2)}</td>
                    <td className="p-2 text-right">
                      {c.cout_production_par_tonne != null ? c.cout_production_par_tonne.toFixed(2) : '-'}
                    </td>
                    <td className="p-2 text-right">
                      <div className="flex gap-2 justify-end">
                        <Link href={route('cultures.edit', c.id)} className="px-2 py-1 rounded border">
                          Modifier
                        </Link>
                        <form method="post" action={route('cultures.destroy', c.id)} onSubmit={(e) => {
                          if (!confirm('Supprimer cette culture ?')) e.preventDefault();
                        }}>
                          <input type="hidden" name="_method" value="delete" />
                          <input type="hidden" name="_token" value={document.querySelector('meta[name=csrf-token]').content} />
                          <button className="px-2 py-1 bg-red-200 rounded border">Supprimer</button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex gap-3 mt-6">
            <Link href={route('cultures.create')} className="px-4 py-2 rounded-lg bg-blue-600 text-white">
              Ajouter une culture
            </Link>
            <Link href={route('couts.create')} className="px-4 py-2 rounded-lg border">
              Ajouter un coût
            </Link>
          </div>
        </section>
      )}
    </MainLayout>
  );
}
