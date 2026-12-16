const SearchBar = ({ query, onQueryChange }) => {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section
      aria-labelledby="hero-search-title"
      className="rounded-xl border border-stone-200 bg-amber-50 px-5 py-10 text-center sm:px-8 sm:py-12"
    >
      <h1
        id="hero-search-title"
        className="mx-auto max-w-3xl text-2xl font-bold tracking-tight text-amber-900 sm:text-4xl"
      >
        Encuentra tu próxima lectura en papel o digital
      </h1>
      <p className="mx-auto mt-3 max-w-2xl text-base text-stone-700 sm:text-lg">
        Explora nuestro catálogo de libros físicos y ediciones seleccionadas
      </p>

      <form
        role="search"
        onSubmit={handleSubmit}
        className="mx-auto mt-6 flex max-w-xl flex-col gap-3 sm:flex-row"
      >
        <label htmlFor="book-title-search" className="sr-only">
          Buscar por título
        </label>
        <input
          id="book-title-search"
          type="search"
          placeholder="Buscar por título..."
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          className="w-full flex-1 rounded-md border border-stone-300 bg-white px-4 py-2.5 text-stone-900 placeholder:text-stone-400 focus:border-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-800"
        />
        <button
          type="submit"
          className="shrink-0 cursor-pointer rounded-md bg-amber-800 px-6 py-2.5 font-semibold text-white transition-colors hover:bg-amber-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
        >
          Buscar libros
        </button>
      </form>
    </section>
  );
};

export default SearchBar;