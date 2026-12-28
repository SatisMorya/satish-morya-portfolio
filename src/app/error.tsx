"use client";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap blockpad">
      <h1>This page couldn’t load</h1>
      <button className="btn" onClick={reset}>
        Try again
      </button>
    </main>
  );
}
