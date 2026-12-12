import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Público: guarda una inscripción a una expedición.
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const nombre = clean(body.nombre, 120);
    const email = clean(body.email, 160);
    const telefono = clean(body.telefono, 40);
    const personas = Math.max(1, Math.min(50, Number(body.personas) || 0));
    const expedicion = clean(body.expedicion, 160);
    const fecha_preferida = clean(body.fecha_preferida, 120);
    const mensaje = clean(body.mensaje, 1500);
    // Campo trampa para bots: los humanos no lo ven ni lo completan
    if (clean(body.website, 100)) return NextResponse.json({ ok: true });

    if (!nombre || !email || !telefono || !Number(body.personas)) {
      return NextResponse.json({ error: "Faltan datos obligatorios" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 });
    }

    const { error } = await supabase.from("inscripciones").insert({
      nombre, email, telefono, personas, expedicion, fecha_preferida, mensaje,
    });
    if (error) throw error;
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("Error guardando inscripción:", err);
    return NextResponse.json({ error: "No se pudo guardar" }, { status: 500 });
  }
}

// Solo admin (protegido en el middleware): lista de inscripciones.
export async function GET() {
  const { data, error } = await supabase
    .from("inscripciones")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json(data);
}

// Solo admin: cambiar estado (nuevo / contactado / seña / confirmado / cancelado)
export async function PUT(req: NextRequest) {
  const { id, estado } = await req.json();
  const { error } = await supabase.from("inscripciones").update({ estado }).eq("id", id);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
