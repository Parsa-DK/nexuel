"use client";
import { useEffect, useRef, useState } from "react";
import { QuoteForm } from "./QuoteForm";
export function QuoteDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [key, setKey] = useState(0);
  useEffect(() => {
    function open(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element).closest('a[href="/quote/"]');
      if (a && ref.current?.showModal) {
        e.preventDefault();
        ref.current.showModal();
      }
    }
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={() => setKey((x) => x + 1)}
      aria-labelledby="quote-title"
    >
      <button
        className="close"
        onClick={() => ref.current?.close()}
        aria-label="Close quote form"
      >
        ×
      </button>
      <h2 id="quote-title">Request a quote.</h2>
      <QuoteForm key={key} />
    </dialog>
  );
}
