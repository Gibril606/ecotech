import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
// Page d'édition d'une culture et gestion de ses coûts
export default function Edit({ culture, couts }) {
  const { data, setData, put, processing, errors } = useForm({
    nom: culture.nom || '',
    superficie: culture.superficie || '',
    rendement: culture.rendement || '',
    prix_unitaire: culture.prix_unitaire || '',
    date_implantation: culture.date_implantation || '',
  });

  const submit = (e) => {
    e.preventDefault();
    put(route('cultures.update', culture.id));
  };

  return (
    <MainLayout>
      <Head title={`Modifier ${culture.nom}`} />

      <h1 className="text-2xl font-bold mb-6">Modifier la culture</h1>

      {/* FORMULAIRE DE LA CULTURE  */}
      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-xl border">
        <div>
          <label className="block text-sm font-medium">Nom</label>
          <input
            type="text"
            value={data.nom}
            onChange={(e) => setData('nom', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.nom && <p className="text-red-500 text-sm">{errors.nom}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Superficie (ha)</label>
          <input
            type="number"
            step="0.01"
            value={data.superficie}
            onChange={(e) => setData('superficie', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.superficie && <p className="text-red-500 text-sm">{errors.superficie}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Rendement (t/ha)</label>
          <input
            type="number"
            step="0.01"
            value={data.rendement}
            onChange={(e) => setData('rendement', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.rendement && <p className="text-red-500 text-sm">{errors.rendement}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Prix unitaire (par tonne)</label>
          <input
            type="number"
            step="0.01"
            value={data.prix_unitaire}
            onChange={(e) => setData('prix_unitaire', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.prix_unitaire && <p className="text-red-500 text-sm">{errors.prix_unitaire}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium">Date d’implantation</label>
          <input
            type="date"
            value={data.date_implantation || ''}
            onChange={(e) => setData('date_implantation', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.date_implantation && <p className="text-red-500 text-sm">{errors.date_implantation}</p>}
        </div>

        <button
          type="submit"
          disabled={processing}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg"
        >
          Sauvegarder
        </button>
      </form>

      {/* TABLEAU DES COÛTS */}
      <section className="mt-10 bg-white p-6 rounded-xl border">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Coûts associés</h2>
          <Link
            href={route('couts.create', { culture_id: culture.id })}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            + Ajouter un coût
          </Link>
        </div>

        {couts.length === 0 ? (
          <p className="text-slate-500">Aucun coût enregistré pour cette culture.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-100">
                <tr>
                  <th className="p-2 text-left">Type</th>
                  <th className="p-2 text-right">Montant</th>
                  <th className="p-2 text-right">Date</th>
                  <th className="p-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {couts.map((cout) => (
                  <tr key={cout.id} className="border-b last:border-0">
                    <td className="p-2">{cout.type}</td>
                    <td className="p-2 text-right">{Number(cout.montant).toFixed(2)}</td>
                    <td className="p-2 text-right">
                      {cout.date_depense ?? '-'}
                    </td>
                    <td className="p-2 text-right flex gap-2 justify-end">
                      <Link
                        href={route('couts.edit', cout.id)}
                        className="px-2 py-1 border rounded"
                      >
                        Modifier
                      </Link>
                      <form
                        method="post"
                        action={route('couts.destroy', cout.id)}
                        onSubmit={(e) => {
                          if (!confirm('Supprimer ce coût ?')) e.preventDefault();
                        }}
                      >
                        <input type="hidden" name="_method" value="delete" />
                        <input
                          type="hidden"
                          name="_token"
                          value={document.querySelector('meta[name=csrf-token]').content}
                        />
                        <button className="px-2 py-1 bg-red-200 border rounded text-red-600">
                          Supprimer
                        </button>
                      </form>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </MainLayout>
  );
}
