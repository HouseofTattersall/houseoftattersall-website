import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageBanner } from "@/components/page-banner";
import { VideoEmbed } from "@/components/video-embed";
import { CtaButton, CtaBand } from "@/components/cta";
import { GuidePrompt } from "@/components/guide-prompt";
import { BreadcrumbSchema, FilmListSchema } from "@/components/schema";

export const metadata: Metadata = pageMeta({
  title:
    "Wedding Films | Derbyshire & Staffordshire Videography",
  description:
    "Watch recent cinematic wedding films from venues across Derbyshire, Staffordshire and Nottinghamshire, including The West Mill and Hanbury Barns.",
  path: "/films/",
  image: "/images/banner-films.jpg",
});


type Film = {
  couple?: string;
  venue: string;
  videoId: string;
  venuePage?: { href: string; label: string };
};

const films: Film[] = [
  {
    couple: "Josh & Emma",
    venue: "Hawkstone Hall, Shropshire | 2026",
    videoId: "xqzvk44k",
    venuePage: {
      href: "/blog/josh-emma-hawkstone-hall/",
      label: "Hawkstone Hall",
    },
  },
  {
    couple: "Ashton & Ben",
    venue: "Irnham Hall, Lincolnshire | 2026",
    videoId: "iei8p632",
    venuePage: {
      href: "/blog/ashton-ben-irnham-hall/",
      label: "Irnham Hall",
    },
  },
  {
    couple: "Rob & Jack",
    venue: "The Wilderness, Canterbury | 2026",
    videoId: "prev8ow4",
  },
  {
    couple: "Emily & James",
    venue: "The Pumping House, Ollerton | 2025",
    videoId: "bcd7089f",
  },
  {
    couple: "Olivia & Charles",
    venue: "The West Mill, Derbyshire | 2026",
    videoId: "r6jgraj1",
    venuePage: { href: "/west-mill-wedding-videographer/", label: "The West Mill" },
  },
  {
    couple: "Hattie & Jack",
    venue: "Normanton Church | 2026",
    videoId: "xdn589wd",
  },
  {
    couple: "Mira & Mitul",
    venue: "Leicestershire | 2026",
    videoId: "0bf128e7",
  },
  {
    couple: "Laura & Dan",
    venue: "Hanbury Wedding Barns, Staffordshire | 2026",
    videoId: "jqkfthxi",
  },
  {
    couple: "Laura & Dan",
    venue: "Lower Damgate Farm, Derbyshire | 2025",
    videoId: "31305438",
  },
  {
    couple: "Faye & Daniel",
    venue: "Bourton Hall, Warwickshire | 2026",
    videoId: "rmvfmefr",
  },
  {
    couple: "Mikki & Richard",
    venue: "Hazel Gap Barn, Nottinghamshire | 2025",
    videoId: "cdff82d2",
  },
  {
    couple: "Elisy & Sam",
    venue: "West Mill, Derbyshire | 2025",
    videoId: "356a0a1b",
    venuePage: { href: "/west-mill-wedding-videographer/", label: "The West Mill" },
  },
  /* Added 19 December 2026. */
  {
    couple: "Claire & Luke",
    venue: "Stretton Manor Barn, Derbyshire | 2023",
    videoId: "na1k5o9w",
  },
  {
    couple: "Harriet & James",
    venue: "Foxtail Barns, Staffordshire | 2025",
    videoId: "f5xswxcq",
    venuePage: {
      href: "/staffordshire-wedding-videographer/",
      label: "Foxtail Barns",
    },
  },
  {
    couple: "Katie & Ashley",
    venue: "The West Mill, Derbyshire | 2024",
    videoId: "crlerd33",
    venuePage: {
      href: "/west-mill-wedding-videographer/",
      label: "The West Mill",
    },
  },
  {
    couple: "Clemmie & Karl",
    venue: "Yeldersley Hall, Derbyshire | 2024",
    videoId: "wzf1jghg",
    venuePage: {
      href: "/derbyshire-wedding-film/",
      label: "Yeldersley Hall",
    },
  },
  {
    couple: "Georgia & Marc",
    venue: "Ten Streets Social, Liverpool | 2025",
    videoId: "tux4mpv8",
  },
  {
    couple: "Hannah & Luke",
    venue: "Grangefields, Derbyshire | 2024",
    videoId: "z3jbrbvr",
    venuePage: {
      href: "/derbyshire-wedding-film/",
      label: "Grangefields",
    },
  },
  {
    couple: "Michaela & Adam",
    venue: "Norwood Park, Nottinghamshire | 2025",
    videoId: "buyo1z0k",
  },
];

export default function FilmsPage() {
  return (
    <>
      <FilmListSchema films={films} />
      <BreadcrumbSchema trail={[{ name: "Films", path: "/films/" }]} />
      <PageBanner
        title="Films"
        eyebrow="Recent wedding films"
        image="/images/banner-films.jpg"
      />

      <div className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-xs tracking-[0.3em] text-[var(--gold)] uppercase">Films</p>

      <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {films.map((film) => (
          <div key={film.videoId}>
            <VideoEmbed
              id={film.videoId}
              title={film.couple ? `${film.couple}, ${film.venue}` : film.venue}
            />
            <p className="mt-3 text-sm tracking-wide text-[var(--ink)] uppercase">
              {film.couple ?? film.venue.split(", ")[0]}
            </p>
            <p className="text-sm text-[var(--ink-faint)]">
              {film.couple ? film.venue : film.venue.split(", ").slice(1).join(", ")}
            </p>
            {film.venuePage ? (
              <p className="mt-2 text-sm">
                <Link
                  href={film.venuePage.href}
                  className="text-[var(--khaki)] underline underline-offset-4"
                >
                  Filming at {film.venuePage.label}
                </Link>
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <CtaButton>Enquire</CtaButton>
      </div>
      </div>

      <GuidePrompt
        heading="Planning the day these films came from?"
        body="The Honest Guide is free and has no pitch in it. When to start filming, how long portraits really take, the DJ light that spoils a first dance, and the bits where I talk you out of spending money."
      />

      <CtaBand />
    </>
  );
}
