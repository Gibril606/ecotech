import React from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Head, useForm, Link } from '@inertiajs/react';
// Page d'édition d'un coût pour une culture
export default function Edit({ cout, cultures }) {
  const { data, setData, put, processing, errors } = useForm({
    culture_id: cout.culture_id ?? '',
    type: cout.type ?? '',
    montant: cout.montant ?? '',
    date_depense: cout.date_depense ?? '',
  });

  const submit = (e) => {
    e.preventDefault();
    put(route('couts.update', cout.id));
  };

  return (
    <MainLayout>
      <Head title="Modifier un coût" />
      <h1 className="text-xl font-semibold mb-4">Modifier un coût</h1>

      <form onSubmit={submit} className="bg-white border rounded-xl p-6 max-w-lg space-y-4">
        <div>
          <label className="block text-sm mb-1">Culture</label>
          <select className="w-full border rounded p-2"
                  value={data.culture_id}
                  onChange={e => setData('culture_id', e.target.value)}>
            {cultures.map(c => <option key={c.id} value={c.id}>{c.nom}</option>)}
          </select>
          {errors.culture_id && <p className="text-red-600 text-sm mt-1">{errors.culture_id}</p>}
        </div>

        <div>
          <label className="block text-sm mb-1">Type de coût</label>
          <input className="w-full border rounded p-2"
            value={data.type} onChange={e => setData('type', e.target.value)} />
          {errors.type && <p className="text-red-600 text-sm mt-1">{errors.type}</p>}
        </div>

        <div>
          <label className="block text-sm mb-1">Montant</label>
          <input type="number" step="0.01" className="w-full border rounded p-2"
            value={data.montant} onChange={e => setData('montant', e.target.value)} />
          {errors.montant && <p className="text-red-600 text-sm mt-1">{errors.montant}</p>}
        </div>

        <div>
          <label className="block text-sm mb-1">Date de dépense</label>
          <input type="date" className="w-full border rounded p-2"
            value={data.date_depense} onChange={e => setData('date_depense', e.target.value)} />
          {errors.date_depense && <p className="text-red-600 text-sm mt-1">{errors.date_depense}</p>}
        </div>

        <div className="flex gap-3">
          <button disabled={processing} className="px-4 py-2 rounded bg-blue-600 text-white">
            Mettre à jour
          </button>
          <Link href={route('home')} className="px-4 py-2 rounded border">Annuler</Link>
        </div>
      </form>
    </MainLayout>
  );
}
