# ADR-0004: Datos de prueba en archivos JS con un esquema reutilizable en la A2

- **Estado:** Aceptado
- **Fecha:** 2026-12-12
- **Decidido por:** Grupo 16
- **Relacionado con:** criterio 5 y criterio 6 (IA para datos) · Clases 04 y 06

## Contexto
La A1 no tiene back-end ni base de datos. El enunciado pide usar IA para generar archivos extensos de datos de prueba, sin hacerlos a mano. En clase se habló de unos **500 libros**; en la Clase 06 se aclaró que la cifra es orientativa y que solo se refiere a los libros, no a usuarios ni pedidos. En la A2 serviremos estos mismos datos desde microservicios Spring (`catalogue`, `orders`, `users`).

## Decisión
- Mocks en `src/data/`: `books.js` (~500), `users.js` y `orders.js`.
- Sin peticiones HTTP: los custom hooks leen directamente de esos módulos.
- Esquema fijo (el de `CLAUDE.md`), pensado para convertirse en entidades JPA y en documentos de Elasticsearch en la A2:
  - **book**: `id, isbn, title, author, category, price, stock, rating, publishedYear, pages, cover, synopsis`
  - **user**: `id, username, password, name, email, address`
  - **order**: `id, userId, date, items: [{ bookId, title, quantity, price }], total, status`
- Carátulas: unas pocas URLs o imágenes repetidas (en clase se dijo que no penaliza si alguna se cae).

## Alternativas consideradas
- **API pública de datos estáticos**: permitida, pero el profesor la desaconsejó (en la A2 los datos los serviremos nosotros).
- **Generar los datos a mano**: lo prohíbe el enunciado y no es viable.

## Consecuencias
- El esquema **no se cambia sin avisar al grupo**, porque lo hereda la A2. Si cambia, se crea un ADR nuevo.
- Las contraseñas de `users.js` son de prueba y están en claro; en la A2 irán cifradas y con JWT.
- Hay que contar en el vídeo cómo se generaron los datos y cuántas líneas son (criterio 6).
