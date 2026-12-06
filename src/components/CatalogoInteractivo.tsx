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
  const [ordenPrecio, setOrdenPrecio] = useState('recientes');
  const [productoSeleccionado, setProductoSeleccionado] = useState<Producto | null>(null);

  // 1. Filtrar por pestaña y texto de búsqueda
  const productosFiltrados = productos.filter((prod) => {
    const coincideCategoria =
      categoriaActiva === 'Todos' || prod.categoria === categoriaActiva;

    const coincideTexto = prod.nombre
      .toLowerCase()
      .includes(busqueda.toLowerCase());

    return coincideCategoria && coincideTexto;
  });

  // 2. Ordenar según la opción elegida
  const productosOrdenados = [...productosFiltrados].sort((a, b) => {
    if (ordenPrecio === 'menor') {
      return Number(a.precio) - Number(b.precio);
    }
    if (ordenPrecio === 'mayor') {
      return Number(b.precio) - Number(a.precio);
    }
    return 0; // 'recientes' mantiene el orden que viene de Supabase
  });

  return (
    <div>
      {/* Banner destacado */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-emerald-600/20 via-slate-900 to-slate-900 border border-emerald-500/30 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">
            Colección 2026
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Accesorios originales y de carga rápida
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            Filtra por categoría, compara precios y consulta disponibilidad al instante.
          </p>
        </div>
        <div className="bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-xl text-right shrink-0">
          <p className="text-xs text-slate-400">Total en catálogo</p>
          <p className="text-lg font-extrabold text-emerald-400">{productos.length} artículos</p>
        </div>
      </div>

      {/* Barra de pestañas, buscador y filtro de precio */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8 bg-slate-900/70 p-4 rounded-2xl border border-slate-800">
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

        {/* Buscador y Selector de Orden */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Buscar accesorio..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full sm:w-56 rounded-xl bg-slate-800 border border-slate-700 px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />

          <select
            value={ordenPrecio}
            onChange={(e) => setOrdenPrecio(e.target.value)}
            className="rounded-xl bg-slate-800 border border-slate-700 px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-emerald-500 cursor-pointer"
          >
            <option value="recientes">Ordenar: Más recientes</option>
            <option value="menor">Precio: Menor a mayor</option>
            <option value="mayor">Precio: Mayor a menor</option>
          </select>
        </div>
      </div>

      {/* Encabezado de sección y contador */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-slate-200">
          {categoriaActiva === 'Todos' ? 'Todos los productos' : `Categoría: ${categoriaActiva}`}
        </h3>
        <span className="text-xs text-slate-400 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full">
          {productosOrdenados.length} {productosOrdenados.length === 1 ? 'resultado' : 'resultados'}
        </span>
      </div>

      {/* Cuadrícula de productos */}
      {productosOrdenados.length === 0 ? (
        <div className="text-center py-16 bg-slate-900/50 border border-slate-800 rounded-2xl">
          <p className="text-slate-400 text-base">
            No se encontraron accesorios en{' '}
            <span className="text-emerald-400 font-semibold">{categoriaActiva}</span>.
          </p>
          <button
            onClick={() => {
              setCategoriaActiva('Todos');
              setBusqueda('');
              setOrdenPrecio('recientes');
            }}
            className="mt-4 text-sm text-emerald-400 hover:underline cursor-pointer"
          >
            Restablecer filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {productosOrdenados.map((prod) => (
            <div
              key={prod.id}
              onClick={() => setProductoSeleccionado(prod)}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-emerald-500/50 transition shadow-lg cursor-pointer group"
            >
              <div>
                <div className="h-48 w-full bg-slate-800 overflow-hidden relative">
                  <img
                    src={prod.imagen_url}
                    alt={prod.nombre}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-3 right-3 text-xs font-semibold bg-slate-950/80 text-emerald-400 px-2.5 py-1 rounded-lg border border-slate-800">
                    Ver ficha
                  </span>
                </div>
                <div className="p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full">
                    {prod.categoria}
                  </span>
                  <h4 className="text-lg font-bold mt-3 text-white group-hover:text-emerald-300 transition">
                    {prod.nombre}
                  </h4>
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
                  Disponible
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal (Ventana emergente de detalle del producto) */}
      {productoSeleccionado && (
        <div
          onClick={() => setProductoSeleccionado(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-slate-900 border border-slate-700 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
          >
            <div className="h-64 w-full bg-slate-800 relative">
              <img
                src={productoSeleccionado.imagen_url}
                alt={productoSeleccionado.nombre}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setProductoSeleccionado(null)}
                className="absolute top-3 right-3 bg-slate-950/80 hover:bg-slate-950 text-white w-9 h-9 rounded-full flex items-center justify-center font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                {productoSeleccionado.categoria}
              </span>

              <h3 className="text-2xl font-bold text-white mt-3">
                {productoSeleccionado.nombre}
              </h3>

              <p className="text-2xl font-extrabold text-emerald-400 mt-2">
                ${Number(productoSeleccionado.precio).toFixed(2)}{' '}
                <span className="text-sm font-normal text-slate-400">MXN</span>
              </p>

              <p className="text-slate-300 text-sm mt-4 leading-relaxed">
                {productoSeleccionado.descripcion ||
                  'Accesorio garantizado compatible con carga rápida y protección diaria.'}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/?text=${encodeURIComponent(
                    `Hola, me interesa el producto: ${productoSeleccionado.nombre} ($${Number(
                      productoSeleccionado.precio
                    ).toFixed(2)} MXN)`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 rounded-xl transition"
                >
                  Consultar por WhatsApp
                </a>
                <button
                  onClick={() => setProductoSeleccionado(null)}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold transition cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}