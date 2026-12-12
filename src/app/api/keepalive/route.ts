import { createClient } from "@supabase/supabase-js";
import { NextRequest } from "next/server";

// Lo llama el cron de Vercel una vez por día (ver vercel.json) para que
// Supabase registre actividad y no pause el proyecto del plan gratuito.
export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization");
  if (!process.env.CRON_SECRET || authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  );

  // Consulta real a una tabla existente para que cuente como uso de la base
  const { error } = await supabase.from("configuracion").select("clave").limit(1);

  if (error) {
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }

  return Response.json({ ok: true, ts: new Date().toISOString() });
}
