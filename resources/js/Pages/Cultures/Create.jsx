import React from 'react';
import MainLayout from '@/Layouts/MainLayout';
import { Head, useForm, Link } from '@inertiajs/react';
// Page de création d'une culture
export default function Create() {
  const { data, setData, post, processing, errors } = useForm({
    nom: '',
    superficie: '',
    rendement: '',
    prix_unitaire: '',
    date_implantation: '',
  });

  const submit = (e) => {
    e.preventDefault();
    post(route('cultures.store'));
  };

  return (
    <MainLayout>
      <Head title="Ajouter une culture" />
      <h1 className="text-xl font-semibold mb-4">Ajouter une culture</h1>

      <form onSubmit={submit} className="bg-white border rounded-xl p-6 max-w-lg space-y-4">
        <div>
          <label className="block text-sm mb-1">Nom</label>
          <input className="w-full border rounded p-2"
            value={data.nom} onChange={e => setData('nom', e.target.value)} />
          {errors.nom && <p className="text-red-600 text-sm mt-1">{errors.nom}</p>}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-1">Superficie (ha)</label>
            <input type="number" step="0.01" className="w-full border rounded p-2"
              value={data.superficie} onChange={e => setData('superficie', e.target.value)} />
            {errors.superficie && <p className="text-red-600 text-sm mt-1">{errors.superficie}</p>}
          </div>
          <div>
            <label className="block text-sm mb-1">Rendement (t/ha)</label>
            <input type="number" step="0.01" className="w-full border rounded p-2"
              value={data.rendement} onChange={e => setData('rendement', e.target.value)} />
            {errors.rendement && <p className="text-red-600 text-sm mt-1">{errors.rendement}</p>}
          </div>
        </div>

        <div>
          <label className="block text-sm mb-1">Prix unitaire (par tonne)</label>
          <input type="number" step="0.01" className="w-full border rounded p-2"
            value={data.prix_unitaire} onChange={e => setData('prix_unitaire', e.target.value)} />
          {errors.prix_unitaire && <p className="text-red-600 text-sm mt-1">{errors.prix_unitaire}</p>}
        </div>

        <div>
          <label className="block text-sm mb-1">Date d'implantation</label>
          <input type="date" className="w-full border rounded p-2"
            value={data.date_implantation} onChange={e => setData('date_implantation', e.target.value)} />
          {errors.date_implantation && <p className="text-red-600 text-sm mt-1">{errors.date_implantation}</p>}
        </div>

        <div className="flex gap-3">
          <button disabled={processing} className="px-4 py-2 rounded bg-blue-600 text-white">
            Enregistrer
          </button>
          <Link href={route('home')} className="px-4 py-2 rounded border">Annuler</Link>
        </div>
      </form>
    </MainLayout>
  );
}
