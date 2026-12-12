import { NextRequest, NextResponse } from "next/server";
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

const I18N_FIELDS = ['title_en', 'title_it', 'category_en', 'category_it', 'description_en', 'description_it'];
const pickI18n = (body: any) =>
  Object.fromEntries(I18N_FIELDS.filter((k) => k in body).map((k) => [k, body[k] ?? null]));

export async function GET(req: NextRequest) {
  try {
    const { data, error } = await supabase
      .from('expediciones')
      .select('*')
      .eq('activo', 1)
      .order('id', { ascending: true });
    
    if (error) throw error;

    // Con ?locale=en|it devuelve los textos traducidos (si están cargados); si no, el español
    const locale = new URL(req.url).searchParams.get('locale');
    if (locale === 'en' || locale === 'it') {
      const pick = (row: any, field: string) => (row[`${field}_${locale}`] || '').trim() || row[field];
      return NextResponse.json((data || []).map((row: any) => ({
        ...row,
        title: pick(row, 'title'),
        category: pick(row, 'category'),
        description: pick(row, 'description'),
      })));
    }
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Error fetching expediciones" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, category, description, price, image, gallery } = body;
    const i18n = pickI18n(body);
    
    const { data, error } = await supabase
      .from('expediciones')
      .insert({
        title,
        category,
        description,
        price: price ?? null,
        image,
        gallery: gallery ?? "",
        ...i18n
      })
      .select()
      .single();
    
    if (error) throw error;
    return NextResponse.json(data, { status: 201 });
  } catch (err) {
    return NextResponse.json({ error: "Error creating expedicion" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, title, category, description, price, image, gallery, activo } = body;
    const i18n = pickI18n(body);
    
    const { data, error } = await supabase
      .from('expediciones')
      .update({
        title,
        category,
        description,
        price: price ?? null,
        image,
        gallery: gallery ?? "",
        activo: activo ?? 1,
        ...i18n
      })
      .eq('id', id)
      .select()
      .single();
    
    if (error) throw error;
    return NextResponse.json(data);
  } catch (err) {
    return NextResponse.json({ error: "Error updating expedicion" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    
    const { error } = await supabase
      .from('expediciones')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Error deleting expedicion" }, { status: 500 });
  }
}
