// src/lib/constants.ts

// Normaliza un teléfono para wa.me: solo dígitos y, en celulares argentinos, con el 9 después del 54.
export const toWaNumber = (raw: string) => {
  let d = (raw || "").replace(/\D/g, "");
  if (d.startsWith("54") && !d.startsWith("549")) d = "549" + d.slice(2);
  return d;
};

// Deja solo el usuario de Instagram (sin @ ni URL).
export const toIgUser = (raw: string) =>
  (raw || "").trim().replace(/^https?:\/\/(www\.)?instagram\.com\//i, "").replace(/^@/, "").replace(/\/.*$/, "");

export const JON_CONTACT = {
  phone: "5491140765354",
  email: "joncoscione@gmail.com",
  instagram: "joncoscione",
  location: "Buenos Aires, Argentina",
  coordinates: "-34.6037°S, 58.3816°W",
  getWhatsAppLink: (message: string) => 
    `https://wa.me/5491140765354?text=${encodeURIComponent(message)}`,
};

// WhatsApp message formatting functions
export interface ReservaData {
  title: string;
  category: string;
  price: number;
}

export interface ExpedicionPersonalizadaData {
  destino: string;
  fechas: string;
  pasajeros: number;
  presupuesto: number;
  notas: string;
}

export const formatReservaMessage = (data: ReservaData): string => {
  return `*RESERVA DE EXPEDICION*

* *Expedicion:* ${data.title}
* *Categoria:* ${data.category}
* *Precio:* $${data.price.toLocaleString('es-AR')}/pax

-------------------

Hola! Me interesa reservar esta expedicion. Hay disponibilidad para las proximas fechas?`;
};

export const formatExpedicionPersonalizadaMessage = (data: ExpedicionPersonalizadaData): string => {
  return `*EXPEDICION PERSONALIZADA*

* *Destino:* ${data.destino}
* *Fechas:* ${data.fechas}
* *Pasajeros:* ${data.pasajeros} personas
* *Presupuesto:* $${data.presupuesto.toLocaleString('es-AR')}/pax

-------------------

* *Detalles adicionales:*
${data.notas}

Es posible organizar una expedicion con estas caracteristicas?`;
};