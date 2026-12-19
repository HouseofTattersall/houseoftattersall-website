import type { FaqItem } from "@/components/faq";
import { embedUrl, type VideoSource } from "@/components/video-embed";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

/** Question-and-answer markup so AI systems can lift the answers directly. */
export function FaqSchema({ items }: { items: FaqItem[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((i) => ({
          "@type": "Question",
          name: i.q,
          acceptedAnswer: { "@type": "Answer", text: i.a },
        })),
      }}
    />
  );
}

const SITE = "https://www.houseoftattersall.com";

/** Article markup so search and AI systems can attribute and date each post. */
export function ArticleSchema({
  title,
  description,
  slug,
  image,
  datePublished,
}: {
  title: string;
  description: string;
  slug: string;
  image: string;
  datePublished?: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: title,
        description,
        image: `${SITE}${image}`,
        mainEntityOfPage: `${SITE}/blog/${slug}/`,
        url: `${SITE}/blog/${slug}/`,
        ...(datePublished ? { datePublished, dateModified: datePublished } : {}),
        author: { "@type": "Person", name: "Andy Tattersall" },
        publisher: { "@id": `${SITE}/#business` },
        inLanguage: "en-GB",
      }}
    />
  );
}

/** VideoObject markup for a film embedded in a post. */
export function VideoSchema({
  name,
  description,
  videoId,
  thumbnail,
  uploadDate,
  source = "vidflow",
}: {
  name: string;
  description: string;
  videoId: string;
  thumbnail: string;
  uploadDate?: string;
  source?: VideoSource;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "VideoObject",
        name,
        description,
        thumbnailUrl: `${SITE}${thumbnail}`,
        embedUrl: embedUrl(videoId, source),
        ...(uploadDate ? { uploadDate } : {}),
        publisher: { "@id": `${SITE}/#business` },
      }}
    />
  );
}

export function LocalBusinessSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "@id": "https://www.houseoftattersall.com/#business",
        name: "House of Tattersall",
        description:
          "House of Tattersall offers award-winning cinematic and documentary-style wedding videography across Derbyshire, Staffordshire and Nottinghamshire. Run by Andy Tattersall from Denstone on the Staffordshire and Derbyshire border, filming a maximum of 15 weddings a year, every one personally. East Midlands Winner and Videographer of the Year at The Wedding Industry Awards 2025. Packages from £2,000, with the first 50 miles of travel included.",
        url: "https://www.houseoftattersall.com/",
        email: "info@houseoftattersall.com",
        image: "https://www.houseoftattersall.com/images/banner-films.jpg",
        logo: "https://www.houseoftattersall.com/images/logo.png",
        founder: { "@type": "Person", name: "Andy Tattersall" },
        foundingDate: "2022",
        priceRange: "££££",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Denstone",
          addressRegion: "Staffordshire",
          addressCountry: "GB",
        },
        areaServed: [
          { "@type": "AdministrativeArea", name: "Staffordshire" },
          { "@type": "AdministrativeArea", name: "Derbyshire" },
          { "@type": "AdministrativeArea", name: "Nottinghamshire" },
          { "@type": "AdministrativeArea", name: "Leicestershire" },
          { "@type": "AdministrativeArea", name: "Peak District" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        knowsAbout: [
          "Luxury wedding videography",
          "Cinematic wedding videography",
          "Documentary wedding films",
          "Barn wedding videography",
          "Multicultural wedding films",
          "Destination and international filming",
        ],
        sameAs: ["https://www.instagram.com/houseoftattersallfilms"],
        makesOffer: {
          "@type": "Offer",
          name: "Wedding film core package",
          description:
            "Three films from your wedding day: a 10+ minute cinematic feature film, your ceremony in full and your speeches in full. Made with a pre-wedding consultation, 10 hours of full-day coverage, drone footage, and a 6-9 week expected turnaround. Delivered through Vidflow with 10 years of access.",
          priceCurrency: "GBP",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: 2000,
            maxPrice: 2800,
            priceCurrency: "GBP",
          },
        },
        award: [
          "The Wedding Industry Awards 2026 Finalist & Highly Commended",
          "I Do Wedding Awards 2026 Finalist",
          "The Wedding Industry Awards 2025 National Finalist",
          "The Wedding Industry Awards 2025 East Midlands Winner, Videographer of the Year",
          "The Wedding Industry Awards 2024 Finalist",
        ],
      }}
    />
  );
}

/**
 * Client testimonials, marked up as reviews.
 *
 * Deliberately carries no star ratings: the testimonials are written quotes,
 * not scored reviews, and inventing a rating would be a fabrication. Note that
 * Google does not show rich-result stars for reviews a business hosts about
 * itself, so the value here is that AI assistants can identify and quote them.
 */
export function ReviewSchema({
  items,
}: {
  items: { names: string; venue: string; quote: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Client testimonials for House of Tattersall",
        numberOfItems: items.length,
        itemListElement: items.map((t, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Review",
            author: { "@type": "Person", name: t.names },
            reviewBody: t.quote,
            itemReviewed: {
              "@type": "LocalBusiness",
              "@id": `${SITE}/#business`,
              name: "House of Tattersall",
            },
            locationCreated: { "@type": "Place", name: t.venue },
          },
        })),
      }}
    />
  );
}

/** Site-level markup, rendered once in the root layout. */
export function WebSiteSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        "@id": `${SITE}/#website`,
        url: `${SITE}/`,
        name: "House of Tattersall",
        description:
          "Luxury cinematic wedding videography across Derbyshire, Staffordshire and Nottinghamshire.",
        publisher: { "@id": `${SITE}/#business` },
        inLanguage: "en-GB",
      }}
    />
  );
}

/** Trail markup, so search engines show a path rather than a bare URL. */
export function BreadcrumbSchema({
  trail,
}: {
  /** Ordered, excluding Home, which is added automatically */
  trail: { name: string; path: string }[];
}) {
  const items = [{ name: "Home", path: "/" }, ...trail];
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: item.name,
          item: `${SITE}${item.path}`,
        })),
      }}
    />
  );
}

/** Andy himself, so he can be recognised as an entity rather than only the business. */
export function PersonSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Person",
        "@id": `${SITE}/#andy`,
        name: "Andy Tattersall",
        jobTitle: "Wedding Videographer",
        description:
          "Award-winning luxury wedding videographer, filming a deliberately limited number of weddings each year across Derbyshire, Staffordshire and Nottinghamshire. Professional filming since November 2014, weddings since 2022.",
        url: `${SITE}/about/`,
        image: `${SITE}/images/house-of-tattersall-andy.jpg`,
        worksFor: { "@id": `${SITE}/#business` },
        homeLocation: {
          "@type": "Place",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Denstone",
            addressRegion: "Staffordshire",
            addressCountry: "GB",
          },
        },
        knowsAbout: [
          "Wedding videography",
          "Cinematic wedding films",
          "Documentary filmmaking",
          "Wedding audio recording",
          "Drone cinematography",
        ],
        sameAs: ["https://www.instagram.com/houseoftattersallfilms"],
      }}
    />
  );
}

/** A portfolio of films, as a list search engines can read. */
export function FilmListSchema({
  films,
}: {
  films: { couple?: string; venue: string; videoId: string }[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: "Wedding films by House of Tattersall",
        numberOfItems: films.length,
        itemListElement: films.map((film, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "VideoObject",
            name: film.couple
              ? `${film.couple}, ${film.venue.split(" | ")[0]}`
              : `A wedding film at ${film.venue.split(" | ")[0]}`,
            description: film.couple
              ? `A cinematic wedding film by House of Tattersall for ${film.couple}, filmed at ${film.venue.split(" | ")[0]}.`
              : `A cinematic wedding film by House of Tattersall, filmed at ${film.venue.split(" | ")[0]}.`,
            thumbnailUrl: `${SITE}/images/banner-films.jpg`,
            embedUrl: `https://galleries.vidflow.co/videos/${film.videoId}`,
            publisher: { "@id": `${SITE}/#business` },
          },
        })),
      }}
    />
  );
}

/** Packages and pricing, for the Investment page. */
export function PackagesSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: "Luxury cinematic wedding videography",
        provider: { "@id": `${SITE}/#business` },
        url: `${SITE}/investment/`,
        areaServed: [
          { "@type": "AdministrativeArea", name: "Derbyshire" },
          { "@type": "AdministrativeArea", name: "Staffordshire" },
          { "@type": "AdministrativeArea", name: "Nottinghamshire" },
          { "@type": "Country", name: "United Kingdom" },
        ],
        offers: {
          "@type": "Offer",
          name: "Wedding film core package",
          description:
            "Three films from your wedding day: a 10+ minute cinematic feature film, your ceremony in full and your speeches in full. Made with a pre-wedding consultation, 10 hours of full-day coverage, drone footage where permitted, and an expected 6 to 9 week turnaround. Delivered through Vidflow with 10 years of access.",
          priceCurrency: "GBP",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: 2000,
            maxPrice: 2800,
            priceCurrency: "GBP",
          },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Packages and optional extras",
          itemListElement: [
            { name: "Core package: three films, a 10+ minute cinematic feature film, ceremony in full and speeches in full", price: 2000 },
            {
              name: "The Complete Story package: five films, a 60 second social media trailer, a 4 to 6 minute highlight film, a 14 to 18 minute feature film, ceremony in full and speeches in full, filmed by two videographers",
              price: 2800,
            },
            {
              name: "The Complete Story package with one videographer: five films, a 60 second social media trailer, a 4 to 6 minute highlight film, a 14 to 18 minute feature film, ceremony in full and speeches in full",
              price: 2550,
            },
            {
              name: "The Short Story package, 2027 dates only, limited availability: a 4 to 5 minute highlight film and 3 to 5 social media reels, one videographer, around 8 hours of coverage. Ceremony and speeches are optional extras on this package.",
              price: 1495,
            },
            { name: "Social media trailer, 60 seconds", price: 195 },
            { name: "Highlight film, 4 to 6 minutes", price: 495 },
            { name: "Second videographer for the day", price: 450 },
            { name: "Home movie docufilm, every usable clip in one film", price: 400 },
          ].map((o) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: o.name },
            price: o.price,
            priceCurrency: "GBP",
          })),
        },
      }}
    />
  );
}

/**
 * Service page markup for a single-venue landing page.
 *
 * Names the venue as a Place rather than only as text, so an AI assistant
 * asked "who films weddings at <venue>" has something structured to match.
 */
export function VenuePageSchema({
  venue,
  locality,
  region,
  url,
  description,
}: {
  venue: string;
  locality: string;
  region: string;
  url: string;
  description: string;
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: `Wedding videography at ${venue}`,
        name: `Wedding videographer at ${venue}`,
        description,
        provider: { "@id": `${SITE}/#business` },
        url,
        areaServed: {
          "@type": "Place",
          name: venue,
          address: {
            "@type": "PostalAddress",
            addressLocality: locality,
            addressRegion: region,
            addressCountry: "GB",
          },
        },
        offers: {
          "@type": "Offer",
          name: "Wedding film core package",
          priceCurrency: "GBP",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: 2000,
            maxPrice: 2800,
            priceCurrency: "GBP",
          },
        },
      }}
    />
  );
}

/** Service page markup for the county landing pages. */
export function ServiceAreaSchema({
  county,
  url,
  venues,
}: {
  county: string;
  url: string;
  venues: string[];
}) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "Service",
        serviceType: `Wedding videography in ${county}`,
        provider: { "@id": "https://www.houseoftattersall.com/#business" },
        areaServed: { "@type": "AdministrativeArea", name: county },
        url,
        offers: {
          "@type": "Offer",
          priceCurrency: "GBP",
          priceSpecification: {
            "@type": "PriceSpecification",
            minPrice: 2000,
            maxPrice: 2800,
            priceCurrency: "GBP",
          },
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: `${county} wedding venues filmed at`,
          itemListElement: venues.map((v) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Place", name: v },
          })),
        },
      }}
    />
  );
}
