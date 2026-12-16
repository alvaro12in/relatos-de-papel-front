export const BOOK_FORMATS = {
  PHYSICAL: "physical",
  DIGITAL: "digital",
};

const SAMPLE_REVIEW_POOL = [
  {
    author: "Marta Ceballos",
    comment:
      "La edición llegó muy bien cuidada y con una calidad de lectura excelente. Una historia que atrapa desde la primera página.",
    date: "2026-10-14",
  },
  {
    author: "Diego Navarro",
    comment:
      "Imprescindible en cualquier estantería. Muy buena relación calidad-precio y una narrativa impecable.",
    date: "2026-11-02",
  },
  {
    author: "Javier Morales",
    comment:
      "Una obra sólida y muy bien estructurada. Totalmente recomendable para quienes disfrutan del género.",
    date: "2026-09-19",
  },
];

const parseSingleFormat = (rawValue) => {
  const normalized = String(rawValue ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

  if (normalized.includes("digital") || normalized.includes("ebook")) {
    return BOOK_FORMATS.DIGITAL;
  }
  if (normalized.includes("physical") || normalized.includes("fisico")) {
    return BOOK_FORMATS.PHYSICAL;
  }
  return null;
};

// Determina qué formatos tiene habilitados el libro:
// - Sin campo format/formats -> ["physical"] (solo físico por defecto)
// - String o array de 1 -> ["physical"] o ["digital"]
// - Array con ambos -> ["physical", "digital"]
export const getAvailableFormats = (book) => {
  const rawFormat = book?.formats ?? book?.format;

  if (Array.isArray(rawFormat)) {
    const parsedList = [...new Set(rawFormat.map(parseSingleFormat).filter(Boolean))];
    return parsedList.length > 0 ? parsedList : [BOOK_FORMATS.PHYSICAL];
  }

  const singleParsed = parseSingleFormat(rawFormat);
  return singleParsed ? [singleParsed] : [BOOK_FORMATS.PHYSICAL];
};

// Devuelve un formato válido dentro de lo que ofrece el libro
export const resolveBookFormat = (book, preferredFormat) => {
  const availableFormats = getAvailableFormats(book);
  const normalizedPreferred = parseSingleFormat(preferredFormat);

  if (normalizedPreferred && availableFormats.includes(normalizedPreferred)) {
    return normalizedPreferred;
  }

  return availableFormats[0];
};

export const isBookAvailable = (book, format = BOOK_FORMATS.PHYSICAL) => {
  if (!book) return false;
  if (typeof book.available === "boolean") return book.available;

  const availableFormats = getAvailableFormats(book);

  if (format === BOOK_FORMATS.DIGITAL) {
    if (typeof book.digitalAvailable === "boolean") return book.digitalAvailable;
    // Si el libro es exclusivamente digital y usa stock numérico, lo respetamos si es > 0 o no está definido
    if (availableFormats.length === 1 && typeof book.stock === "number") {
      return book.stock > 0;
    }
    return true;
  }

  return Number(book.stock ?? 0) > 0;
};

export const getIdentifierMeta = (book, format = BOOK_FORMATS.PHYSICAL) => {
  const rawIsbn = book?.isbn || "Sin identificador";

  if (format === BOOK_FORMATS.DIGITAL) {
    return {
      label: "eISBN",
      value: book?.eisbn || `${rawIsbn}-E`,
    };
  }

  return {
    label: "ISBN",
    value: rawIsbn,
  };
};

export const getPricingMeta = (book, format = BOOK_FORMATS.PHYSICAL, available = true) => {
  const basePrice = Number(book?.price ?? 0);

  if (!available) {
    const editionLabel = format === BOOK_FORMATS.DIGITAL ? "digital" : "física";
    return {
      effectivePrice: basePrice,
      shippingNote: "Temporalmente sin existencias",
      accessNotice: `Esta edición ${editionLabel} se encuentra agotada en este momento. Puedes volver a consultar su disponibilidad próximamente.`,
    };
  }

  if (format === BOOK_FORMATS.DIGITAL) {
    return {
      effectivePrice: basePrice,
      shippingNote: "IVA incluido · Sin gastos de envío",
      accessNotice: "Acceso inmediato tras el pago en formatos EPUB y PDF sin DRM.",
    };
  }

  return {
    effectivePrice: basePrice,
    shippingNote: "IVA incluido · Envío en 24–48 h",
    accessNotice: null,
  };
};

export const getTechnicalSpecs = (book, format = BOOK_FORMATS.PHYSICAL) => {
  const pages = Number(book?.pages ?? 0);
  const pagesText = pages > 0 ? `${pages} págs.` : "Páginas no especificadas";

  if (format === BOOK_FORMATS.DIGITAL) {
    return [
      { label: "Formato", value: "Libro digital (eBook)" },
      { label: "Archivos incluidos", value: book?.filesIncluded || "EPUB y PDF sin DRM" },
      {
        label: "Compatibilidad",
        value: book?.compatibility || `eReaders, tablet y PC · ${pagesText}`,
      },
    ];
  }

  const bindingType =
    book?.binding || (pages >= 450 ? "Tapa dura con sobrecubierta" : "Tapa blanda con solapas");
  const dimensions = book?.dimensions || (pages >= 500 ? "15 × 23 cm" : "14 × 22 cm");

  return [
    { label: "Formato", value: "Libro físico" },
    { label: "Tipo de pasta", value: bindingType },
    { label: "Tamaño", value: `${dimensions} · ${pagesText}` },
  ];
};

export const formatRatingValue = (rating) => {
  const numeric = Number(rating);
  if (Number.isNaN(numeric) || numeric <= 0) return "Sin valorar";

  return numeric.toLocaleString("es-ES", {
    minimumFractionDigits: Number.isInteger(numeric) ? 0 : 1,
    maximumFractionDigits: 1,
  });
};

export const getBookReviews = (book) => {
  if (!book) return [];
  if (Array.isArray(book.reviews)) return book.reviews;

  const baseRating = Number(book.rating ?? 0);
  if (!baseRating) return [];

  const seed = Number(book.id ?? 1);
  const count = (seed % 2) + 1;

  return Array.from({ length: count }, (_, index) => {
    const template = SAMPLE_REVIEW_POOL[(seed + index) % SAMPLE_REVIEW_POOL.length];
    const score =
      index === 0
        ? Math.min(5, Math.round(baseRating * 2) / 2)
        : Math.max(3, Math.round((baseRating - 0.2) * 2) / 2);

    return {
      id: `${book.id}-review-${index + 1}`,
      author: template.author,
      rating: score,
      comment: template.comment,
      date: template.date,
    };
  });
};