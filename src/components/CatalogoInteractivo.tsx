'use client';

import { useState } from 'react';

interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  descripcion: string;
  imagen_url: string;
}

const CATEGORIAS = ['Todos', 'Fundas', 'Cargadores', 'Audífonos', 'Cables', 'Micas'];

export default function CatalogoInteractivo({ productos }: { productos: Producto[] }) {
  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  // Filtramos los productos según la pestaña elegida y lo que se escriba en el buscador
  const productosFiltrados = productos.filter((prod) => {
    const coincideCategoria =
      categoriaActiva === 'Todos' || prod.categoria === categoriaActiva;

    const coincideTexto = prod.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    return coincideCategoria && coincideTexto;
  });

  return (
    <div>
      {/* Barra de pestañas por categoría y buscador */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 bg-slate-900/70 p-4 rounded-2xl border border-slate-800">
        {/* Pestañas */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIAS.map((cat) => {
            const estaActiva = categoriaActiva === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  estaActiva
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Buscador */}
        <div className="w-full md:w-72">
          <input
            type="text"
            placeholder="Buscar accesorio..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-slate-200">
          {categoriaActiva === 'Todos' ? 'Todos los productos' : `Categoría: ${categoriaActiva}`}
        </h2>
        <span className="text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
          {productosFiltrados.length} {productosFiltrados.length === 1 ? 'resultado' : 'resultados'}
        </span>
      </div>

      {/* Cuadrícula de productos filtrados */}
      {productosFiltrados.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <p className="text-slate-400 text-base">
            No se encontraron accesorios en <span className="text-emerald-400 font-semibold">{categoriaActiva}</span>.
          </p>
          <button
            onClick={() => {
              setCategoriaActiva('Todos');
              setBusqueda('');
            }}
            className="mt-4 text-sm text-emerald-400 hover:underline cursor-pointer"
          >
            Ver todo el catálogo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productosFiltrados.map((prod) => (
            <div
              key={prod.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-emerald-500/50 transition shadow-lg"
            >
              <div>
                <div className="h-48 w-full bg-slate-800 overflow-hidden">
                  <img
                    src={prod.imagen_url}
                    alt={prod.nombre}
                    className="w-full h-full object-cover hover:scale-105 transition duration-300"
                  />
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    {prod.categoria}
                  </span>
                  <h3 className="text-lg font-bold mt-3 text-white">{prod.nombre}</h3>
                  <p className="text-slate-400 text-sm mt-1 line-clamp-2">
                    {prod.descripcion || 'Sin descripción disponible.'}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 flex items-center justify-between border-t border-slate-800/60">
                <span className="text-xl font-extrabold text-white">
                  ${Number(prod.precio).toFixed(2)}{' '}
                  <span className="text-xs font-normal text-slate-400">MXN</span>
                </span>
                <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-md">
                  En stock
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}