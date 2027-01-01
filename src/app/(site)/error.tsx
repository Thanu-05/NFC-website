"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="section">
      <div className="container cta-final">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="h2">We couldn&rsquo;t load this page.</h1>
        <p className="lede">Please try again. If the problem continues, contact us.</p>
        <button type="button" className="btn btn--primary" onClick={reset}>Try again</button>
      </div>
    </section>
  );
}
