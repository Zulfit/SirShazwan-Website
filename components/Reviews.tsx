import { site } from "@/content/site";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, index) => {
        const filled = index < rating;
        return (
          <svg
            key={index}
            viewBox="0 0 20 20"
            className={`h-4 w-4 ${filled ? "text-[#fbbc04]" : "text-line"}`}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M10 1.5l2.47 5.01 5.53.8-4 3.9.94 5.49L10 14.1l-4.94 2.6.94-5.49-4-3.9 5.53-.8L10 1.5z" />
          </svg>
        );
      })}
    </div>
  );
}

export function Reviews() {
  const { reviews } = site;

  return (
    <section id="reviews" className="scroll-mt-24 bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-gold">Reviews</p>
            <h2 className="mt-3 font-serif text-3xl tracking-tight text-navy sm:text-4xl">
              What parents &amp; students say
            </h2>
          </div>
          <div className="rounded-2xl border border-line bg-paper px-5 py-4">
            <p className="text-xs uppercase tracking-wider text-muted">
              {reviews.summary.label}
            </p>
            <div className="mt-1 flex items-center gap-2">
              <span className="font-serif text-3xl text-navy">
                {reviews.summary.rating}
              </span>
              <Stars rating={5} />
            </div>
            <p className="mt-1 text-sm text-muted">
              Based on {reviews.summary.count} reviews
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.items.map((review) => (
            <article
              key={`${review.name}-${review.date}`}
              className="flex flex-col rounded-2xl border border-line bg-paper p-5 shadow-[0_1px_0_rgba(0,0,0,0.03)]"
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1a73e8] text-sm font-medium text-white"
                  aria-hidden="true"
                >
                  {review.name.charAt(0)}
                </div>
                <div className="min-w-0">
                  <p className="font-medium text-navy">{review.name}</p>
                  <p className="text-xs text-muted">{review.role}</p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Stars rating={review.rating} />
                <span className="text-xs text-muted">{review.date}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-ink">{review.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted">
          Sample reviews for layout — replace the entries in{" "}
          <code className="rounded bg-paper px-1 py-0.5 text-navy">content/site.ts</code>{" "}
          with your real feedback.
        </p>
      </div>
    </section>
  );
}
