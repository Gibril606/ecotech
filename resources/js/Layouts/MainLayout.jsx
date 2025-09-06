import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function MainLayout({ children }) {
  const { props } = usePage(); // pour récupérer flash messages etc.
  const success = props.flash?.success;

  return (
    <div className="min-h-screen bg-gray-50 text-slate-800">
      {/* Top nav  */}
      <header className="bg-white border-b">
        <nav className="mx-auto max-w-5xl flex items-center justify-between py-3 px-4">
          <div className="font-bold text-lg">AgriCalc</div>
          <div className="flex items-center gap-4 text-sm">
            <Link href={route('home')}>Accueil</Link>
            <Link href={route('cultures.create')}>Ajouter une culture</Link>
            <Link href={route('couts.create')}>Ajouter un coût</Link>
          </div>
        </nav>
      </header>

      {/* Flash message succès */}
      {success && (
        <div className="mx-auto max-w-5xl mt-4 px-4">
          <div className="rounded-md bg-green-100 border border-green-200 p-3 text-sm">
            {success}
          </div>
        </div>
      )}

      {/* Contenu */}
      <main className="mx-auto max-w-5xl p-4">
        {children}
      </main>
    </div>
  );
}
