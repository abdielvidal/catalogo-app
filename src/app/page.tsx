import { supabase } from '@/lib/supabase';
import CatalogoInteractivo from '@/components/CatalogoInteractivo';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { data: productos, error } = await supabase
    .from('productos')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Barra superior pública */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-emerald-400">TechStore Móvil</h1>
            <p className="text-xs text-slate-400">Catálogo oficial de accesorios para smartphones</p>
          </div>
          <span className="text-xs text-emerald-300 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/30 w-fit">
            ● Catálogo actualizado en tiempo real
          </span>
        </div>
      </header>

      {/* Contenido principal con pestañas y buscador */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {error && (
          <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-300 mb-6">
            Error al cargar datos: {error.message}
          </div>
        )}

        <CatalogoInteractivo productos={productos || []} />
      </main>
    </div>
  );
}