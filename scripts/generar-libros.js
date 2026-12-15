// Genera src/data/books.js (~500 libros) y las portadas de public/covers/.
// Uso: node scripts/generar-libros.js
//
// - Los 8 primeros libros son reales y conservan id, título y precio: los pedidos de
//   src/data/orders.js los usan. El resto (títulos y autores) es inventado.
// - Los números "aleatorios" salen de un generador con semilla: cada vez que se ejecuta
//   produce exactamente los mismos libros, así que se puede regenerar sin romper nada.
// - Las portadas son pocas e iguales por categoría (ADR-0004): un SVG local por categoría.
import { mkdirSync, writeFileSync } from "node:fs";

const TOTAL_LIBROS = 500;
const SEMILLA = 16; // Grupo 16

// Generador pseudoaleatorio mulberry32: con la misma semilla, la misma secuencia.
const crearAleatorio = (semilla) => {
  let estado = semilla;
  return () => {
    estado = (estado + 0x6d2b79f5) | 0;
    let t = Math.imul(estado ^ (estado >>> 15), 1 | estado);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};
const aleatorio = crearAleatorio(SEMILLA);
const entero = (min, max) => min + Math.floor(aleatorio() * (max - min + 1));
const elegir = (lista) => lista[Math.floor(aleatorio() * lista.length)];

// "Ciencia y tecnología" → "ciencia-y-tecnologia" (para el nombre del archivo de portada).
const slug = (texto) =>
  texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\s+/g, "-");

// ISBN-13 con dígito de control válido. 978-84 = libros editados en España.
const crearIsbn = (id) => {
  const editorial = String(entero(10000, 99999));
  const numero = String(id).padStart(3, "0");
  const doce = `97884${editorial}${numero}`;
  const suma = [...doce].reduce((acc, d, i) => acc + Number(d) * (i % 2 === 0 ? 1 : 3), 0);
  const control = (10 - (suma % 10)) % 10;
  return `978-84-${editorial}-${numero}-${control}`;
};

// Precio de librería: entero + ,50 / ,90 / ,95.
const crearPrecio = (min, max) => entero(min, max) + elegir([0.5, 0.9, 0.95]);

// ---------- Categorías: cómo se generan títulos, sinopsis, páginas y precios ----------

const masculinos = ["jardín", "faro", "silencio", "puente", "río", "invierno", "secreto", "mapa", "reloj", "espejo", "bosque", "viaje", "guardián", "eco", "laberinto", "archivo", "cuaderno", "sendero", "puerto", "verano"];
const femeninos = ["casa", "ciudad", "memoria", "noche", "isla", "sombra", "carta", "voz", "frontera", "biblioteca", "tormenta", "herencia", "luz", "orilla", "llave", "promesa", "estación", "huella", "niebla", "raíz"];
const complementos = ["los relojes", "la niebla", "papel", "sal", "los olvidados", "medianoche", "las mareas", "ceniza", "los sueños", "cristal", "la montaña", "los nombres perdidos", "arena", "las cartas", "humo", "agua dulce", "los espejos", "la última estación", "seda", "las golondrinas"];
const lugares = ["Valparaíso", "Lisboa", "Cartagena", "Oaxaca", "Salamanca", "Antigua", "Cuzco", "Sevilla", "Montevideo", "Granada", "Quito", "Toledo", "Mérida", "Córdoba", "La Habana"];
const personajes = ["una bibliotecaria", "un relojero", "una fotógrafa", "un viejo marinero", "una estudiante de medicina", "un librero", "una pintora", "un profesor jubilado", "una periodista", "un músico callejero"];

const temasEnsayo = ["la lentitud", "la lectura", "la memoria", "el aburrimiento", "la amistad", "la curiosidad", "el error", "la conversación", "el silencio", "la imaginación", "el tiempo libre", "la duda", "la nostalgia", "el humor", "la paciencia", "la belleza", "el trabajo", "la soledad", "la escritura", "el juego", "la ciudad", "la infancia", "el viaje", "la cocina"];
const temasHistoria = ["el Mediterráneo", "los mayas", "la imprenta", "el café", "las ciudades", "los mapas", "la medicina", "el Imperio inca", "las bibliotecas", "la navegación", "el papel", "los mercados", "los aztecas", "el ferrocarril", "la Ruta de la Seda", "los piratas", "el chocolate", "las universidades", "la moneda", "los castillos", "el cine", "la música popular", "las epidemias", "la astronomía"];
const temasCiencia = ["la inteligencia artificial", "el cerebro", "los algoritmos", "el clima", "los volcanes", "las redes", "el universo", "la genética", "los números primos", "la energía", "internet", "las abejas", "los agujeros negros", "las vacunas", "la programación", "los océanos", "la robótica", "el sueño", "la luz", "los bosques", "las baterías", "el ADN", "la criptografía", "los satélites"];
const nombresInfantiles = ["Lola", "Teo", "Nina", "Bruno", "Mía", "Leo", "Olivia", "Hugo", "Sara", "Max"];
const cosasInfantiles = ["el dragón dormilón", "la nube que no quería llover", "el robot de cartón", "el árbol de los deseos", "la luna perdida", "el gato astronauta", "la tortuga veloz", "el monstruo del armario"];

const mayuscula = (texto) => texto[0].toUpperCase() + texto.slice(1);
// "de el" → "del" y "a el" → "al" ("Breve historia de el café" → "Breve historia del café").
const contraer = (texto) => texto.replace(/\bde el\b/g, "del").replace(/\ba el\b/g, "al");

// Título "literario" (Ficción, Novela negra, Poesía). Recibe el lugar para que la sinopsis
// pueda usar el mismo y no se contradigan.
const tituloLiterario = (lugar) => {
  const usarMasculino = aleatorio() < 0.5;
  const sustantivo = usarMasculino ? elegir(masculinos) : elegir(femeninos);
  const articulo = usarMasculino ? "El" : "La";
  return elegir([
    `${articulo} ${sustantivo} de ${elegir(complementos)}`,
    usarMasculino ? `El último ${sustantivo}` : `La última ${sustantivo}`,
    `${articulo} ${sustantivo} de ${lugar}`,
    `Lo que guardaba ${articulo.toLowerCase()} ${sustantivo}`,
  ]);
};

// Cada categoría tiene crear(): elige UNA vez el tema (o el lugar, el personaje…) y lo usa
// en el título y en la sinopsis, para que los dos cuenten lo mismo.
const categorias = [
  {
    nombre: "Ficción",
    color: "#92400e",
    paginas: [180, 620],
    precio: [14, 24],
    crear: () => {
      const lugar = elegir(lugares);
      return {
        title: tituloLiterario(lugar),
        synopsis: `En ${lugar}, ${elegir(personajes)} descubre ${elegir(["una carta sin remitente", "un diario escondido", "una fotografía antigua", "un nombre borrado"])} que cambia la historia de su familia. Una novela sobre ${elegir(["la memoria", "las segundas oportunidades", "los secretos", "el paso del tiempo"])}.`,
      };
    },
  },
  {
    nombre: "Novela negra",
    color: "#1c1917",
    paginas: [240, 560],
    precio: [15, 23],
    crear: () => {
      const lugar = elegir(lugares);
      return {
        title: elegir([`Crimen en ${lugar}`, `El caso de ${elegir(complementos)}`, tituloLiterario(lugar)]),
        synopsis: `Una inspectora ${elegir(["cansada", "recién llegada", "a punto de jubilarse", "sin miedo a nada"])} investiga ${elegir(["una desaparición", "un robo imposible", "un asesinato en un hotel", "una serie de cartas anónimas"])} en ${lugar}. Nadie dice toda la verdad.`,
      };
    },
  },
  {
    nombre: "Fantasía",
    color: "#5b21b6",
    paginas: [300, 880],
    precio: [16, 29],
    crear: () => {
      const reino = elegir(complementos);
      return {
        title: elegir([`Las crónicas de ${reino}`, `El reino de ${reino}`, `La guardiana de ${reino}`, `El trono de ${reino}`, `Los hijos de ${reino}`, `La espada de ${reino}`]),
        synopsis: `En el reino de ${reino}, ${elegir(["una aprendiz de maga", "un ladrón con un mapa robado", "la última guardiana de un bosque", "un príncipe sin trono"])} debe cruzar ${elegir(["las montañas del norte", "un mar encantado", "la ciudad de los espejos", "un desierto que cambia de forma"])} antes de que ${elegir(["se apague la última luz", "despierte el dragón", "se rompa el pacto", "llegue el invierno eterno"])}.`,
      };
    },
  },
  {
    nombre: "Ensayo",
    color: "#0f766e",
    paginas: [120, 340],
    precio: [12, 22],
    crear: () => {
      const tema = elegir(temasEnsayo);
      return {
        title: contraer(elegir([`Elogio de ${tema}`, `Sobre ${tema}`, `Pensar ${tema}`, `${mayuscula(tema)} en tiempos de prisa`])),
        synopsis: `Un ensayo breve y ${elegir(["luminoso", "provocador", "lleno de humor", "muy personal"])} sobre ${tema}, con ejemplos de la literatura, la filosofía y la vida diaria.`,
      };
    },
  },
  {
    nombre: "Historia",
    color: "#9a3412",
    paginas: [220, 720],
    precio: [17, 32],
    crear: () => {
      const tema = elegir(temasHistoria);
      return {
        title: contraer(elegir([`Breve historia de ${tema}`, `Una historia de ${tema}`, `${mayuscula(tema)}: una historia`, `Los siglos de ${tema}`])),
        synopsis: contraer(`Un recorrido ameno por la historia de ${tema}: ${elegir(["sus protagonistas", "sus grandes inventos", "sus guerras y sus pactos", "la vida cotidiana de cada época"])}, explicado para cualquier lector curioso.`),
      };
    },
  },
  {
    nombre: "Ciencia y tecnología",
    color: "#1d4ed8",
    paginas: [160, 480],
    precio: [15, 34],
    crear: () => {
      const tema = elegir(temasCiencia);
      const funciona = /^(los|las) /.test(tema) ? "funcionan" : "funciona"; // concordancia en plural
      return {
        title: contraer(elegir([`Introducción a ${tema}`, `Cómo ${funciona} ${tema}`, `${mayuscula(tema)} para curiosos`, `El misterio de ${tema}`])),
        synopsis: contraer(`Una explicación clara de ${tema}, sin fórmulas complicadas y con ejemplos de la vida diaria. Ideal para entender ${elegir(["cómo cambia nuestro mundo", "las noticias de ciencia", "lo que viene en los próximos años"])}.`),
      };
    },
  },
  {
    nombre: "Infantil",
    color: "#ca8a04",
    paginas: [24, 120],
    precio: [7, 15],
    crear: () => {
      const nombre = elegir(nombresInfantiles);
      const cosa = elegir(cosasInfantiles);
      return {
        title: elegir([`${nombre} y ${cosa}`, `${nombre} busca ${cosa}`, `${mayuscula(cosa)}`]),
        synopsis: `${nombre} vive una aventura con ${cosa} y aprende que ${elegir(["la amistad es lo más importante", "no pasa nada por tener miedo", "compartir es divertido", "todos somos diferentes"])}. Para leer en familia.`,
      };
    },
  },
  {
    nombre: "Poesía",
    color: "#be123c",
    paginas: [60, 200],
    precio: [9, 18],
    crear: () => {
      const tema = elegir(["el amor y la ausencia", "la infancia", "el mar", "la ciudad de noche", "el paso de las estaciones", "la familia", "los viajes"]);
      return {
        title: elegir([`Poemas de ${elegir(complementos)}`, `Canciones para la ${elegir(femeninos)}`, tituloLiterario(elegir(lugares))]),
        synopsis: `Poemas sobre ${tema}, escritos con un lenguaje ${elegir(["sencillo y cercano", "lleno de imágenes", "breve y preciso"])}.`,
      };
    },
  },
];

// ---------- Autores inventados ----------

const nombres = ["Lucía", "Martín", "Elena", "Andrés", "Carmen", "Diego", "Paula", "Javier", "Irene", "Tomás", "Valeria", "Rodrigo", "Marina", "Gabriel", "Julia", "Sergio", "Alba", "Ignacio", "Rocío", "Héctor", "Clara", "Mateo", "Inés", "Raúl", "Beatriz", "Emilio", "Noelia", "Óscar", "Adriana", "Felipe"];
const apellidos = ["Montero", "Salazar", "Ibáñez", "Quiroga", "Bermúdez", "Ferrer", "Navas", "Castellanos", "Ríos", "Olmedo", "Prieto", "Valdivia", "Soler", "Arriaga", "Benítez", "Cuevas", "Duarte", "Echeverría", "Lozano", "Medina", "Paredes", "Roldán", "Saavedra", "Toledo", "Urrutia", "Villalba", "Zamora", "Esquivel", "Gallardo", "Herrera"];

const autores = new Set();
while (autores.size < 160) {
  autores.add(`${elegir(nombres)} ${elegir(apellidos)}`);
}
const listaAutores = [...autores];

// ---------- Los 8 libros reales (los usan los pedidos) ----------

const reales = [
  { id: 1, title: "Cien años de soledad", author: "Gabriel García Márquez", price: 19.9, category: "Ficción", publishedYear: 1967, pages: 471, synopsis: "La historia de siete generaciones de la familia Buendía en el pueblo de Macondo, desde su fundación hasta su final." },
  { id: 2, title: "Don Quijote de la Mancha", author: "Miguel de Cervantes", price: 24.5, category: "Ficción", publishedYear: 1605, pages: 1376, synopsis: "Un hidalgo que ha leído demasiados libros de caballerías sale a recorrer los caminos con su escudero Sancho Panza." },
  { id: 3, title: "La sombra del viento", author: "Carlos Ruiz Zafón", price: 18.95, category: "Novela negra", publishedYear: 2001, pages: 576, synopsis: "En la Barcelona de posguerra, un niño elige un libro olvidado y empieza a buscar el rastro de su misterioso autor." },
  { id: 4, title: "Rayuela", author: "Julio Cortázar", price: 16.5, category: "Ficción", publishedYear: 1963, pages: 736, synopsis: "Una novela que se puede leer en más de un orden y sigue a Horacio Oliveira entre París y Buenos Aires." },
  { id: 5, title: "Pedro Páramo", author: "Juan Rulfo", price: 12.9, category: "Ficción", publishedYear: 1955, pages: 124, synopsis: "Juan Preciado llega a Comala buscando a su padre y encuentra un pueblo habitado por voces y recuerdos." },
  { id: 6, title: "La casa de los espíritus", author: "Isabel Allende", price: 17.9, category: "Ficción", publishedYear: 1982, pages: 496, synopsis: "La saga de la familia Trueba a lo largo de varias generaciones, entre la política, el amor y lo sobrenatural." },
  { id: 7, title: "Ficciones", author: "Jorge Luis Borges", price: 14.5, category: "Ficción", publishedYear: 1944, pages: 224, synopsis: "Cuentos sobre bibliotecas infinitas, laberintos, espejos y mundos inventados que acaban siendo reales." },
  { id: 8, title: "El túnel", author: "Ernesto Sabato", price: 11.9, category: "Novela negra", publishedYear: 1948, pages: 160, synopsis: "Desde la cárcel, el pintor Juan Pablo Castel cuenta por qué mató a la única persona que lo entendía." },
];

// ---------- Generación ----------

const crearStock = () => (aleatorio() < 0.08 ? 0 : entero(1, 40)); // ~8 % agotados
const crearValoracion = () => Math.round((3 + aleatorio() * 2) * 10) / 10; // 3,0 a 5,0

const titulosUsados = new Set(reales.map((libro) => libro.title));

const libros = reales.map((libro) => ({
  id: libro.id,
  isbn: crearIsbn(libro.id),
  title: libro.title,
  author: libro.author,
  category: libro.category,
  price: libro.price,
  stock: crearStock(),
  rating: Math.round((4.3 + aleatorio() * 0.7) * 10) / 10, // clásicos: 4,3 a 5,0
  publishedYear: libro.publishedYear,
  pages: libro.pages,
  cover: `/covers/${slug(libro.category)}.svg`,
  synopsis: libro.synopsis,
}));

for (let id = reales.length + 1; id <= TOTAL_LIBROS; id++) {
  const categoria = elegir(categorias);

  // Se repite hasta encontrar un título que no exista (los títulos son únicos).
  // El límite evita un bucle infinito si una categoría se queda sin combinaciones.
  let creado = categoria.crear();
  let intentos = 1;
  while (titulosUsados.has(creado.title)) {
    if (intentos++ > 1000) throw new Error(`Sin títulos libres en ${categoria.nombre}`);
    creado = categoria.crear();
  }
  titulosUsados.add(creado.title);

  libros.push({
    id,
    isbn: crearIsbn(id),
    title: creado.title,
    author: elegir(listaAutores),
    category: categoria.nombre,
    price: crearPrecio(...categoria.precio),
    stock: crearStock(),
    rating: crearValoracion(),
    publishedYear: categoria.nombre === "Infantil" ? entero(2005, 2026) : entero(1960, 2026),
    pages: entero(...categoria.paginas),
    cover: `/covers/${slug(categoria.nombre)}.svg`,
    synopsis: creado.synopsis,
  });
}

// ---------- Escritura de src/data/books.js: un libro por línea ----------

const aLinea = (libro) =>
  `  { ${Object.entries(libro).map(([clave, valor]) => `${clave}: ${JSON.stringify(valor)}`).join(", ")} },`;

const contenido = `// ARCHIVO GENERADO por scripts/generar-libros.js: no lo edites a mano, cambia el script y vuelve a ejecutarlo.
// ${libros.length} libros. Los 8 primeros son reales (los usan los pedidos); el resto es inventado.
// Esquema (ADR-0004): id, isbn, title, author, category, price, stock, rating, publishedYear, pages, cover, synopsis.
export const books = [
${libros.map(aLinea).join("\n")}
];
`;

writeFileSync(new URL("../src/data/books.js", import.meta.url), contenido);

// ---------- Portadas: un SVG por categoría ----------

const carpetaPortadas = new URL("../public/covers/", import.meta.url);
mkdirSync(carpetaPortadas, { recursive: true });

for (const categoria of categorias) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="450" viewBox="0 0 300 450">
  <rect width="300" height="450" fill="${categoria.color}"/>
  <rect x="20" y="20" width="260" height="410" fill="none" stroke="#fffbeb" stroke-opacity="0.6" stroke-width="2"/>
  <text x="150" y="215" fill="#fffbeb" font-family="Georgia, serif" font-size="26" text-anchor="middle">${categoria.nombre}</text>
  <text x="150" y="400" fill="#fffbeb" fill-opacity="0.8" font-family="Georgia, serif" font-size="16" text-anchor="middle">Relatos de Papel</text>
</svg>
`;
  writeFileSync(new URL(`${slug(categoria.nombre)}.svg`, carpetaPortadas), svg);
}

const recuento = Object.fromEntries(categorias.map((c) => [c.nombre, libros.filter((l) => l.category === c.nombre).length]));
console.log(`${libros.length} libros generados. Agotados: ${libros.filter((l) => l.stock === 0).length}.`, recuento);
