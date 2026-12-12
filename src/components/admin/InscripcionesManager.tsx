"use client";
import { useEffect, useState } from "react";

type Inscripcion = {
  id: number;
  created_at: string;
  expedicion: string;
  nombre: string;
  email: string;
  telefono: string;
  personas: number;
  fecha_preferida: string;
  mensaje: string;
  estado: string;
};

const ESTADOS = ["nuevo", "contactado", "seña", "confirmado", "cancelado"];

export const InscripcionesManager = () => {
  const [items, setItems] = useState<Inscripcion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/inscripciones", { cache: "no-store" });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setItems(Array.isArray(data) ? data : []);
    } catch {
      setError("No se pudieron cargar las inscripciones.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const setEstado = async (id: number, estado: string) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, estado } : i)));
    await fetch("/api/inscripciones", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, estado }),
    });
  };

  const waLink = (i: Inscripcion) =>
    `https://wa.me/${i.telefono.replace(/\D/g, "")}?text=${encodeURIComponent(`Hola ${i.nombre.split(" ")[0]}! Soy Jonco, te escribo por tu inscripción a ${i.expedicion}.`)}`;

  if (loading) return <p className="text-zinc-500 text-sm">Cargando...</p>;
  if (error) return <p className="text-red-400 text-sm">{error}</p>;

  return (
    <div className="space-y-4 max-w-5xl">
      <div className="flex items-center justify-between">
        <h2 className="text-white font-black uppercase tracking-tighter text-xl">
          Inscripciones <span className="text-zinc-500 text-sm font-light">({items.length})</span>
        </h2>
        <button onClick={load} className="text-[10px] uppercase tracking-widest font-black text-zinc-400 hover:text-white">
          Actualizar
        </button>
      </div>

      {items.length === 0 && <p className="text-zinc-500 text-sm">Todavía no hay inscripciones.</p>}

      {items.map((i) => (
        <div key={i.id} className="border border-white/10 rounded-2xl p-5 bg-black/30 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-white font-black">{i.nombre} · {i.personas} pax</p>
              <p className="text-zinc-500 text-xs">
                {i.expedicion} · {new Date(i.created_at).toLocaleString("es-AR")}
              </p>
            </div>
            <select
              value={i.estado}
              onChange={(e) => setEstado(i.id, e.target.value)}
              className="bg-zinc-800 border border-white/10 rounded-lg px-3 py-1 text-white text-xs"
            >
              {ESTADOS.map((e) => <option key={e} value={e}>{e}</option>)}
            </select>
          </div>
          <p className="text-zinc-300 text-sm">
            {i.email} · {i.telefono}
            {i.fecha_preferida ? ` · Fecha: ${i.fecha_preferida}` : ""}
          </p>
          {i.mensaje && <p className="text-zinc-400 text-sm italic">"{i.mensaje}"</p>}
          <a href={waLink(i)} target="_blank" className="inline-block text-[10px] uppercase tracking-widest font-black text-gold hover:text-white">
            Escribir por WhatsApp →
          </a>
        </div>
      ))}
    </div>
  );
};
