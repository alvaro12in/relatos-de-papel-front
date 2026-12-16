// Usuarios de prueba. Contraseñas en claro: solo para la A1, sin back-end (en la A2, cifradas).
// Esquema (ADR-0004): id, username, password, name, email, address. Las direcciones son inventadas.
export const users = [
  { id: 1, username: "pedro", password: "1234", name: "Pedro Cajas", email: "pedro@example.com", address: "Calle de los Libreros 12, 2.º B, 28013 Madrid" },
  { id: 2, username: "alvaro", password: "1234", name: "Alvaro Munive", email: "alvaro@example.com", address: "Avenida del Papel 45, 08025 Barcelona" },
  { id: 3, username: "xosed", password: "1234", name: "Xosed Peñaloza", email: "xosed@example.com", address: "Plaza de las Letras 3, 41004 Sevilla" },
];
