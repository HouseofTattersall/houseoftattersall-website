import Link from "next/link";
import { AvailabilityLine } from "@/components/availability-note";

export function SiteFooter() {
  return (
    <footer
      data-site-footer
      className="border-t-2 border-[var(--gold)] bg-[var(--paper-alt)] py-14 text-[var(--ink-muted)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 text-sm md:flex-row md:items-start md:justify-between">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo.png"
            alt="House of Tattersall, wedding films"
            width={1200}
            height={376}
            className="h-14 w-auto"
          />
          <p className="mt-4">Denstone, Staffordshire, UK</p>
          <p className="mt-1 text-[var(--gold)]">
            <AvailabilityLine />
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <Link href="/derbyshire-wedding-film/" className="hover:text-[var(--khaki)]">
            Derbyshire Wedding Videographer
          </Link>
          <Link href="/staffordshire-wedding-videographer/" className="hover:text-[var(--khaki)]">
            Staffordshire Wedding Videographer
          </Link>
          <Link href="/nottinghamshire-wedding/" className="hover:text-[var(--khaki)]">
            Nottinghamshire Wedding Videographer
          </Link>
          <Link
            href="/west-mill-wedding-videographer/"
            className="hover:text-[var(--khaki)]"
          >
            The West Mill Wedding Videographer
          </Link>
          <Link
            href="/hanbury-wedding-barns-videographer/"
            className="hover:text-[var(--khaki)]"
          >
            Hanbury Wedding Barns Videographer
          </Link>
          <Link href="/investment/" className="hover:text-[var(--khaki)]">
            Investment
          </Link>
          <Link
            href="/wedding-videography-prices/"
            className="hover:text-[var(--khaki)]"
          >
            Wedding Videography Prices
          </Link>
          <Link href="/guide/" className="hover:text-[var(--khaki)]">
            The Honest Guide
          </Link>
          <Link href="/awards/" className="hover:text-[var(--khaki)]">
            Award Winning Wedding Films
          </Link>
          <Link href="/blog/" className="hover:text-[var(--khaki)]">
            Film Reviews
          </Link>
        </div>

        <div className="flex flex-col gap-2 md:items-end">
          <a
            href="mailto:info@houseoftattersall.com"
            className="hover:text-[var(--khaki)]"
          >
            info@houseoftattersall.com
          </a>
          <a
            href="https://www.instagram.com/houseoftattersallfilms"
            className="hover:text-[var(--khaki)]"
          >
            @houseoftattersallfilms
          </a>
          <Link
            href="/enquire/"
            className="mt-3 rounded-full bg-[var(--khaki)] px-5 py-2 text-xs tracking-[0.15em] text-[var(--paper)] uppercase hover:bg-[var(--khaki-deep)]"
          >
            Enquire
          </Link>
        </div>
      </div>
    </footer>
  );
}
