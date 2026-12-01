"use client";

import { useEffect, useState } from "react";
import { Quote as QuoteIcon, RefreshCw } from "lucide-react";
import { quotes } from "@/config/site";

export default function Quote() {
  const [i, setI] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- random start only on the client
    setI(Math.floor(Math.random() * quotes.length));
    const t = setInterval(() => setI((n) => (n + 1) % quotes.length), 9000);
    return () => clearInterval(t);
  }, []);

  const q = quotes[i];
  return (
    <figure className="relative rounded-2xl border border-line bg-card px-6 py-7 sm:px-8">
      <QuoteIcon className="absolute -top-3 left-6 size-6 rounded-md bg-bg p-1 text-accent" />
      <blockquote key={i} className="fade font-serif text-2xl leading-snug sm:text-[1.7rem]">
        “{q.text}”
      </blockquote>
      <figcaption className="mt-3 flex items-center justify-between text-sm text-muted">
        <span>— {q.by}</span>
        <button
          aria-label="Next quote"
          onClick={() => setI((n) => (n + 1) % quotes.length)}
          className="rounded-md p-1.5 hover:bg-accent-soft hover:text-fg"
        >
          <RefreshCw className="size-3.5" />
        </button>
      </figcaption>
    </figure>
  );
}
