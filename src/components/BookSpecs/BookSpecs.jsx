const BookSpecs = ({ specs = [] }) => {
  if (!Array.isArray(specs) || specs.length === 0) return null;

  return (
    <section
      aria-label="Ficha técnica"
      className="rounded-lg border border-stone-200 bg-stone-50 p-4"
    >
      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {specs.map(({ label, value }) => (
          <div key={label} className="flex flex-col gap-0.5">
            <dt className="text-xs font-semibold tracking-wide text-stone-500 uppercase">
              {label}
            </dt>
            <dd className="text-sm font-medium text-stone-900">
              {value || "No especificado"}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
};

export default BookSpecs;