"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { JON_CONTACT } from "@/lib/constants";

type Props = { expedicion: string; onCancel: () => void };

const input =
  "w-full bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-light focus:outline-none focus:border-gold/60 placeholder:text-zinc-600";
const label = "text-zinc-500 text-[10px] uppercase tracking-[0.25em] font-black block mb-2";

export const SignupForm = ({ expedicion, onCancel }: Props) => {
  const t = useTranslations("signup");
  const [form, setForm] = useState({ nombre: "", email: "", telefono: "", personas: "1", fecha_preferida: "", mensaje: "", website: "" });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!form.nombre.trim() || !form.email.trim() || !form.telefono.trim() || !Number(form.personas)) {
      setError(t("required"));
      return;
    }
    // Abrimos la pestaña de WhatsApp ya (evita el bloqueo de pop-ups) y la completamos después
    const waTab = window.open("", "_blank");
    setSending(true);
    try {
      const res = await fetch("/api/inscripciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, personas: Number(form.personas), expedicion }),
      });
      if (!res.ok) throw new Error();
      const msg = `*INSCRIPCIÓN · ${expedicion}*

* *Nombre:* ${form.nombre}
* *Personas:* ${form.personas}
* *Fecha preferida:* ${form.fecha_preferida || "-"}
* *Email:* ${form.email}
${form.mensaje ? `\n${form.mensaje}\n` : ""}
Hola Jonco! Me quiero anotar. ¿Cómo sigo con la seña?`;
      const url = JON_CONTACT.getWhatsAppLink(msg);
      if (waTab) waTab.location.href = url;
      else window.location.href = url;
      onCancel();
    } catch {
      waTab?.close();
      setError(t("error"));
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <h3 className="text-3xl font-black uppercase tracking-tighter text-white leading-none italic">{t("title")}</h3>
        <p className="text-gold text-[10px] uppercase tracking-[0.3em] font-black mt-2">{expedicion}</p>
        <p className="text-zinc-400 text-sm font-light mt-4">{t("subtitle")}</p>
      </div>

      <div>
        <label className={label}>{t("name")} *</label>
        <input className={input} value={form.nombre} onChange={set("nombre")} autoComplete="name" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={label}>{t("email")} *</label>
          <input className={input} type="email" value={form.email} onChange={set("email")} autoComplete="email" />
        </div>
        <div>
          <label className={label}>{t("phone")} *</label>
          <input className={input} type="tel" value={form.telefono} onChange={set("telefono")} autoComplete="tel" placeholder="+54 9 11 ..." />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className={label}>{t("people")} *</label>
          <input className={input} type="number" min={1} max={50} value={form.personas} onChange={set("personas")} />
        </div>
        <div>
          <label className={label}>{t("date")}</label>
          <input className={input} value={form.fecha_preferida} onChange={set("fecha_preferida")} placeholder={t("date_placeholder")} />
        </div>
      </div>
      <div>
        <label className={label}>{t("message")}</label>
        <textarea className={`${input} min-h-[90px]`} value={form.mensaje} onChange={set("mensaje")} placeholder={t("message_placeholder")} />
      </div>
      {/* Campo trampa para bots */}
      <input type="text" tabIndex={-1} autoComplete="off" value={form.website} onChange={set("website")} className="hidden" aria-hidden="true" />

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={sending}
        className="w-full bg-white text-black text-center py-5 rounded-full font-black uppercase tracking-[0.2em] text-[10px] hover:bg-gold transition-all active:scale-95 disabled:opacity-50"
      >
        {sending ? t("sending") : t("submit")}
      </button>
      <button
        type="button"
        onClick={onCancel}
        className="w-full text-zinc-500 text-center py-2 text-[10px] uppercase tracking-[0.3em] font-black hover:text-white transition-colors"
      >
        {t("cancel")}
      </button>
    </form>
  );
};
