import Link from "next/link";
import { VideoEmbed } from "@/components/video-embed";

/**
 * A vertical teaser shown at its own shape, with the full film a click away.
 *
 * The film is 9:16, so it is held to a phone-ish width rather than stretched
 * across the page. Copy here is Claude's placeholder, written 29 December
 * 2026; replace it with Andy's own words when the Hawkstone post is written.
 */
export function TeaserFeature({
  videoId,
  eyebrow = "A recent film",
  heading,
  body,
  href,
  cta = "Watch the full film",
}: {
  videoId: string;
  eyebrow?: string;
  heading: string;
  body: string;
  href: string;
  cta?: string;
}) {
  return (
    <section className="bg-[var(--paper-alt)] px-6 py-20">
      <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[minmax(0,340px)_1fr] md:gap-16">
        <div className="mx-auto w-full max-w-[340px]">
          <VideoEmbed id={videoId} title={heading} aspect="9:16" />
        </div>

        <div>
          <p className="text-xs tracking-[0.3em] text-[var(--gold)] uppercase">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl text-[var(--khaki)]">
            {heading}
          </h2>
          <p className="mt-5 leading-relaxed text-[var(--ink-muted)]">{body}</p>
          <p className="mt-8">
            <Link
              href={href}
              className="inline-block rounded-full bg-[var(--khaki)] px-8 py-3 text-xs tracking-[0.15em] text-[var(--paper)] uppercase transition-colors hover:bg-[var(--khaki-deep)]"
            >
              {cta}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
