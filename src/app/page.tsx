import { supabase } from '@/lib/supabase';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const { data: productos, error } = await supabase
    .from('productos')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Barra superior */}
      <header className="border-b border-slate-800 bg-slate-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-emerald-400">TechStore Móvil</h1>
            <p className="text-xs text-slate-400">Catálogo de accesorios en tiempo real</p>
          </div>
          <Link
            href="/agregar"
            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm transition"
          >
            + Agregar Producto
          </Link>
        </div>
      </header>

      {/* Contenido principal */}
      <main className="max-w-6xl mx-auto px-4 py-10">
        {error && (
          <div className="p-4 bg-red-500/20 border border-red-500 rounded-lg text-red-300 mb-6">
            Error al cargar datos: {error.message}
          </div>
        )}

        {!productos || productos.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 border border-slate-800 rounded-2xl">
            <p className="text-slate-400 text-lg mb-4">Aún no hay productos en el catálogo.</p>
            <Link
              href="/agregar"
              className="inline-block bg-emerald-500 text-slate-950 font-bold px-6 py-2.5 rounded-lg"
            >
              Agregar el primero
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {productos.map((prod) => (
              <div
                key={prod.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-slate-700 transition shadow-lg"
              >
                <div>
                  <div className="h-48 w-full bg-slate-800 overflow-hidden">
                    <img
                      src={prod.imagen_url}
                      alt={prod.nombre}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                      {prod.categoria}
                    </span>
                    <h2 className="text-lg font-bold mt-3 text-white">{prod.nombre}</h2>
                    <p className="text-slate-400 text-sm mt-1 line-clamp-2">
                      {prod.descripcion || 'Sin descripción disponible.'}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-800/60">
                  <span className="text-xl font-extrabold text-white">
                    ${Number(prod.precio).toFixed(2)} <span className="text-xs font-normal text-slate-400">MXN</span>
                  </span>
                  <span className="text-xs text-emerald-400">Disponible</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}