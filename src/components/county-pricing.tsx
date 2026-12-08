import Link from "next/link";

/**
 * A pricing block with a real heading, high on each county page.
 *
 * Run 19 kept asking for the same thing in four different wordings: a
 * self-contained sentence naming the county, the style and the price, with
 * the packages set out as a list rather than buried in prose. AI engines
 * answering "best videographers in X with their styles and rough pricing"
 * lift structured figures far more readily than a paragraph.
 */

type Row = { name: string; price: string; detail: string };

const rows: Row[] = [
  {
    name: "Core",
    price: "£2,000",
    detail:
      "Three films: a 10+ minute cinematic feature film, your ceremony in full, your speeches in full.",
  },
  {
    name: "The Complete Story",
    price: "£2,800",
    detail:
      "Five films, with a second videographer alongside me all day: a 60 second social media trailer, a 4 to 6 minute highlight film, a 14 to 18 minute feature film, your ceremony and speeches in full.",
  },
  {
    name: "The Complete Story, one videographer",
    price: "£2,550",
    detail: "The same five films, filmed by me on my own.",
  },
];

export function CountyPricing({
  county,
  towns,
  className = "",
}: {
  county: string;
  /** Named so the answer covers "videographer near <town>" style questions */
  towns: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="font-serif text-2xl text-[var(--khaki)]">
        Wedding videography prices in {county}
      </h2>

      <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
        House of Tattersall offers award winning, documentary and cinematic
        wedding videography across {county}, including {towns}, with full day
        packages starting from £2,000. Every package includes 10 hours of
        coverage, professionally recorded vows and speeches, drone footage
        where your venue allows it, your ceremony and speeches as films in
        their own right, and travel across the county.
      </p>

      <ul className="mt-8 divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
        {rows.map((r) => (
          <li key={r.name} className="py-5">
            <p className="flex items-baseline justify-between gap-6">
              <span className="text-[var(--ink)]">{r.name}</span>
              <span className="shrink-0 font-serif text-xl text-[var(--khaki)]">
                {r.price}
              </span>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--ink-faint)]">
              {r.detail}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-sm leading-relaxed text-[var(--ink-faint)]">
        A £200 deposit secures your date and comes out of the price rather than
        being added to it. Optional extras are a social media trailer at £195,
        a highlight film at £495, a second videographer at £450 and a home
        movie at £400.{" "}
        <Link
          href="/investment/"
          className="text-[var(--khaki)] underline underline-offset-4"
        >
          The full breakdown is on the Investment page
        </Link>
        .
      </p>
    </section>
  );
}
