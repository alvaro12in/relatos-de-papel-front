// Funciones de formato compartidas: así todas las páginas muestran fechas y precios igual.

// "2026-12-08" → "8 de diciembre de 2026". Se añade la hora para que la fecha se lea
// en hora local; sin ella se toma como UTC y en América saldría el día anterior.
export const formatearFecha = (fecha) =>
  new Date(`${fecha}T00:00:00`).toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

// 37.8 → "37,80 €" (formato español: coma decimal y el símbolo detrás).
const formatoPrecio = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" });

export const formatearPrecio = (precio) => formatoPrecio.format(precio);
