import { formatearFecha } from "../../utils/formato.js";
import { formatRatingValue } from "../../utils/bookDetailHelpers.js";

const BookReviews = ({ reviews = [], averageRating }) => {
  const safeReviews = Array.isArray(reviews) ? reviews : [];

  return (
    <section aria-labelledby="reader-reviews-heading" className="flex flex-col gap-5">
      <header className="flex flex-wrap items-baseline justify-between gap-4 border-b border-stone-200 pb-3">
        <h2
          id="reader-reviews-heading"
          className="text-xl font-bold text-amber-900 sm:text-2xl"
        >
          Reseñas de lectores ({safeReviews.length})
        </h2>
        <p className="text-sm font-semibold text-stone-700">
          Valoración media:{" "}
          <span className="text-amber-900">{formatRatingValue(averageRating)} / 5</span>
        </p>
      </header>

      {safeReviews.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-6 py-8 text-center text-sm text-stone-600">
          Este libro todavía no tiene reseñas de lectores.
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {safeReviews.map((review) => (
            <li key={review.id} className="h-full">
              <article className="flex h-full flex-col justify-between gap-3 rounded-xl border border-stone-200 bg-stone-50 p-5 shadow-xs">
                <div className="flex flex-col gap-2.5">
                  <header className="flex items-baseline justify-between gap-3">
                    <strong className="text-base font-bold text-stone-900">
                      {review.author || "Lector anónimo"}
                    </strong>
                    <span className="shrink-0 rounded bg-amber-50 px-2 py-0.5 text-xs font-bold text-amber-900 ring-1 ring-amber-200">
                      {formatRatingValue(review.rating)} / 5 ★
                    </span>
                  </header>

                  <blockquote className="text-sm leading-relaxed text-stone-700">
                    <p>«{review.comment}»</p>
                  </blockquote>
                </div>

                {review.date && (
                  <footer className="text-xs text-stone-500">
                    <time dateTime={review.date}>{formatearFecha(review.date)}</time>
                  </footer>
                )}
              </article>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default BookReviews;