import React from 'react';
import { useForm, Link, Head } from '@inertiajs/react';
import MainLayout from '@/Layouts/MainLayout';
// Page de création d'un coût pour une culture
export default function Create({ cultures, culture_id }) {
  const { data, setData, post, processing, errors } = useForm({
    culture_id: culture_id || '',
    type: '',
    montant: '',
    date_depense: '',
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('couts.store'));
  };

  return (
    <MainLayout>
      <Head title="Ajouter un coût" />

      <h1 className="text-2xl font-bold mb-6">Ajouter un coût</h1>

      <form onSubmit={submit} className="space-y-4 bg-white p-6 rounded-xl border">
        {/* ------- Sélection de la culture ------- */}
        <div>
          <label className="block text-sm font-medium">Culture</label>
          {culture_id ? (
            // Si on vient de la page d'une culture, on affiche son nom en lecture seule
            <input
              type="text"
              value={cultures.find((c) => c.id === culture_id)?.nom || ''}
              disabled
              className="mt-1 w-full rounded border px-3 py-2 bg-gray-100"
            />
          ) : (
            <select
              value={data.culture_id}
              onChange={(e) => setData('culture_id', e.target.value)}
              className="mt-1 w-full rounded border px-3 py-2"
            >
              <option value="">Choisir une culture </option>
              {cultures.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nom}
                </option>
              ))}
            </select>
          )}
          {errors.culture_id && <p className="text-red-500 text-sm">{errors.culture_id}</p>}
        </div>

        {/* ------- Type de coût ------- */}
        <div>
          <label className="block text-sm font-medium">Type de coût</label>
          <input
            type="text"
            value={data.type}
            onChange={(e) => setData('type', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.type && <p className="text-red-500 text-sm">{errors.type}</p>}
        </div>

        {/* ------- Montant ------- */}
        <div>
          <label className="block text-sm font-medium">Montant</label>
          <input
            type="number"
            step="0.01"
            value={data.montant}
            onChange={(e) => setData('montant', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.montant && <p className="text-red-500 text-sm">{errors.montant}</p>}
        </div>

        {/* ------- Date de dépense ------- */}
        <div>
          <label className="block text-sm font-medium">Date de dépense</label>
          <input
            type="date"
            value={data.date_depense}
            onChange={(e) => setData('date_depense', e.target.value)}
            className="mt-1 w-full rounded border px-3 py-2"
          />
          {errors.date_depense && <p className="text-red-500 text-sm">{errors.date_depense}</p>}
        </div>

        {/* ------- Boutons ------- */}
        <div className="flex gap-4">
          <button
            type="submit"
            disabled={processing}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            Enregistrer
          </button>
          <Link
            href={route('home')}
            className="px-4 py-2 bg-gray-300 rounded-lg"
          >
            Annuler
          </Link>
        </div>
      </form>
    </MainLayout>
  );
}
