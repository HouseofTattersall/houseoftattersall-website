"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * The Short Story: a limited 2027 package, added 19 December 2026.
 *
 * The early bird is a real deadline, so it takes itself down rather than
 * relying on anyone remembering. It renders on the server so the offer is in
 * the static HTML and visible to crawlers, then the effect removes it once
 * the deadline has passed. First client render matches the server, so there
 * is no hydration mismatch.
 */
export const EARLY_BIRD_ENDS = "2027-02-01T00:00:00Z";

function EarlyBird({ children }: { children: React.ReactNode }) {
  const [over, setOver] = useState(false);
  useEffect(() => {
    if (Date.now() >= Date.parse(EARLY_BIRD_ENDS)) setOver(true);
  }, []);
  return over ? null : <>{children}</>;
}

const films = [
  { name: "Highlight film", length: "4 to 5 min" },
  { name: "Social media reels", length: "3 to 5" },
];

const included = [
  "One videographer",
  "Coverage from 1 hour before your ceremony until 30 minutes after your first dance, usually around 8 hours",
  "6 week expected turnaround",
];

const addOns = [
  { name: "Your ceremony, in full", price: "£175" },
  { name: "Your speeches, in full", price: "£175" },
  { name: "Ceremony and speeches together", price: "£275" },
];

export function ShortStory({ className = "" }: { className?: string }) {
  return (
    <section id="short-story" className={`scroll-mt-28 ${className}`}>
      <p className="text-xs tracking-[0.3em] text-[var(--gold)] uppercase">
        2027 dates only, limited availability
      </p>
      <h2 className="mt-4 font-serif text-3xl text-[var(--khaki)]">
        The Short Story
      </h2>

      <div className="mt-6 border border-[var(--rule)] bg-[var(--paper-alt)] p-8 md:p-10">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
          <p className="font-serif text-4xl text-[var(--khaki)]">£1,495</p>
          <EarlyBird>
            <p className="text-sm text-[var(--ink-muted)]">
              <span className="font-serif text-2xl text-[var(--khaki)]">
                £1,350
              </span>{" "}
              if you enquire and pay your £200 deposit by 31 January 2027
            </p>
          </EarlyBird>
        </div>

        <p className="mt-8 font-serif text-xl text-[var(--khaki)]">
          What you end up with
        </p>
        <ul className="mt-3 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
          {films.map((f) => (
            <li
              key={f.name}
              className="flex items-baseline justify-between gap-4 py-3"
            >
              <span className="text-[var(--ink)]">{f.name}</span>
              <span className="shrink-0 font-serif text-sm whitespace-nowrap text-[var(--ink-faint)] italic">
                {f.length}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-faint)]">
          The reels are the moments that matter: the first look, the first
          kiss, the confetti, the speeches, the first dance.
        </p>

        <p className="mt-8 text-xs tracking-[0.3em] text-[var(--gold)] uppercase">
          How they get made
        </p>
        <ul className="mt-3 space-y-2">
          {included.map((item) => (
            <li
              key={item}
              className="flex gap-3 text-sm leading-relaxed text-[var(--ink-muted)]"
            >
              <span
                aria-hidden="true"
                className="mt-[0.45rem] block h-[6px] w-[10px] shrink-0 -rotate-45 border-b-[1.5px] border-l-[1.5px] border-[var(--gold)]"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8 border-t border-[var(--rule)] pt-6">
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            Your ceremony and speeches are not included in this one. They are
            included as standard on Core and The Complete Story, and here they
            are optional:
          </p>
          <ul className="mt-4 divide-y divide-[var(--rule)] border-t border-[var(--rule)]">
            {addOns.map((a) => (
              <li
                key={a.name}
                className="flex items-baseline justify-between gap-4 py-3 text-sm"
              >
                <span className="text-[var(--ink)]">{a.name}</span>
                <span className="shrink-0 font-serif text-base text-[var(--khaki)]">
                  {a.price}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-7">
        <Link
          href="/blog/why-i-made-the-short-story/"
          className="inline-block rounded-full border border-[var(--khaki)] px-7 py-3 text-xs tracking-[0.15em] text-[var(--khaki)] uppercase transition-colors hover:bg-[var(--khaki)] hover:text-[var(--paper)]"
        >
          Why I made this package
        </Link>
      </p>

      <p className="mt-5 text-sm leading-relaxed text-[var(--ink-faint)]">
        This is a shorter day and a shorter film, offered on a limited number
        of 2027 dates. If you want the full day covered, the ceremony and
        speeches in full, and a feature film you will still be watching in
        twenty years, that is{" "}
        <Link
          href="/investment/"
          className="text-[var(--khaki)] underline underline-offset-4"
        >
          Core at £2,000
        </Link>{" "}
        and it is the one I would point most couples at.
      </p>
    </section>
  );
}
