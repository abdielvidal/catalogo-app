'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function AgregarProducto() {
  const router = useRouter();
  const [claveAdmin, setClaveAdmin] = useState('');
  const [nombre, setNombre] = useState('');
  const [categoria, setCategoria] = useState('Fundas');
  const [precio, setPrecio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [imagenUrl, setImagenUrl] = useState('');
  const [cargando, setCargando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje('');

    if (claveAdmin !== 'admin2026') {
      setMensaje('Clave de administrador incorrecta. Acceso denegado.');
      return;
    }

    setCargando(true);

    const { error } = await supabase.from('productos').insert([
      {
        nombre,
        categoria,
        precio: parseFloat(precio),
        descripcion,
        imagen_url: imagenUrl || 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500',
      },
    ]);

    setCargando(false);

    if (error) {
      setMensaje('Error al guardar: ' + error.message);
    } else {
      router.push('/');
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-12 px-4">
      <div className="max-w-xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <div>
            <span className="text-xs uppercase tracking-wider text-amber-400 font-semibold">Panel Privado</span>
            <h1 className="text-2xl font-bold text-emerald-400">Nuevo Producto</h1>
          </div>
          <Link href="/" className="text-sm text-slate-400 hover:text-white transition">
            ← Ver vista pública
          </Link>
        </div>

        {mensaje && (
          <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500 text-red-300 text-sm">
            {mensaje}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-amber-300 mb-1">Clave de Administrador *</label>
            <input
              type="password"
              required
              placeholder="Ingresa tu contraseña de administrador"
              value={claveAdmin}
              onChange={(e) => setClaveAdmin(e.target.value)}
              className="w-full rounded-lg bg-slate-800 border border-amber-500/40 px-4 py-2.5 text-white focus:outline-none focus:border-amber-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Nombre del producto *</label>
            <input
              type="text"
              required
              placeholder="Ej. Cargador Carga Rápida 35W"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Categoría *</label>
              <select
                value={categoria}
                onChange={(e) => setCategoria(e.target.value)}
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
              >
                <option value="Fundas">Fundas</option>
                <option value="Cargadores">Cargadores</option>
                <option value="Audífonos">Audífonos</option>
                <option value="Cables">Cables</option>
                <option value="Micas">Micas</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Precio (MXN) *</label>
              <input
                type="number"
                step="0.01"
                required
                placeholder="299.00"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">URL de Imagen (opcional)</label>
            <input
              type="url"
              placeholder="https://ejemplo.com/imagen.jpg"
              value={imagenUrl}
              onChange={(e) => setImagenUrl(e.target.value)}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Descripción</label>
            <textarea
              rows={3}
              placeholder="Características principales del accesorio..."
              value={descripcion}
              onChange={(e) => setDescripcion(e.target.value)}
              className="w-full rounded-lg bg-slate-800 border border-slate-700 px-4 py-2.5 text-white focus:outline-none focus:border-emerald-500"
            />
          </div>

          <button
            type="submit"
            disabled={cargando}
            className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-3 rounded-lg transition cursor-pointer disabled:opacity-50"
          >
            {cargando ? 'Guardando en Supabase...' : 'Guardar Producto'}
          </button>
        </form>
      </div>
    </div>
  );
}