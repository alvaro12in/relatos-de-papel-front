// Pedidos de prueba (versión mínima).
// Campo que falta del esquema (ADR-0004) y se añadirá después: status.
// pedro (userId 1) tiene 6 pedidos para probar que el perfil muestra solo los 5 últimos.
// items guarda title y price copiados del libro: el precio del pedido no cambia aunque cambie el del catálogo.
export const orders = [
  {
    id: 1,
    userId: 1,
    date: "2026-10-02",
    items: [{ bookId: 1, title: "Cien años de soledad", quantity: 1, price: 19.9 }],
    total: 19.9,
  },
  {
    id: 2,
    userId: 1,
    date: "2026-10-15",
    items: [
      { bookId: 3, title: "La sombra del viento", quantity: 1, price: 18.95 },
      { bookId: 8, title: "El túnel", quantity: 2, price: 11.9 },
    ],
    total: 42.75,
  },
  {
    id: 3,
    userId: 2,
    date: "2026-10-20",
    items: [{ bookId: 2, title: "Don Quijote de la Mancha", quantity: 1, price: 24.5 }],
    total: 24.5,
  },
  {
    id: 4,
    userId: 1,
    date: "2026-11-03",
    items: [{ bookId: 5, title: "Pedro Páramo", quantity: 1, price: 12.9 }],
    total: 12.9,
  },
  {
    id: 5,
    userId: 1,
    date: "2026-11-18",
    items: [
      { bookId: 4, title: "Rayuela", quantity: 1, price: 16.5 },
      { bookId: 7, title: "Ficciones", quantity: 1, price: 14.5 },
    ],
    total: 31,
  },
  {
    id: 6,
    userId: 2,
    date: "2026-11-25",
    items: [{ bookId: 6, title: "La casa de los espíritus", quantity: 2, price: 17.9 }],
    total: 35.8,
  },
  {
    id: 7,
    userId: 1,
    date: "2026-12-01",
    items: [{ bookId: 2, title: "Don Quijote de la Mancha", quantity: 1, price: 24.5 }],
    total: 24.5,
  },
  {
    id: 8,
    userId: 1,
    date: "2026-12-08",
    items: [
      { bookId: 6, title: "La casa de los espíritus", quantity: 1, price: 17.9 },
      { bookId: 1, title: "Cien años de soledad", quantity: 1, price: 19.9 },
    ],
    total: 37.8,
  },
];
