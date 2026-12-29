"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="panel">
      <h1>We couldn’t load this page.</h1>
      <button type="button" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
