import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbSchema, FaqSchema, ServiceAreaSchema } from "@/components/schema";
import { PageBanner } from "@/components/page-banner";
import { VideoEmbed } from "@/components/video-embed";
import { Faq } from "@/components/faq";
import { CtaButton, CtaBand } from "@/components/cta";
import { StyleExplainer } from "@/components/style-explainer";
import { Testimonials } from "@/components/testimonials";
import { AwardsStrip } from "@/components/awards-strip";
import { GuidePrompt } from "@/components/guide-prompt";
import { CountyQuote } from "@/components/county-quote";
import { CountyPricing } from "@/components/county-pricing";
import Link from "next/link";

export const metadata: Metadata = pageMeta({
  title:
    "Staffordshire Wedding Videographer | Cinematic Films",
  description:
    "Cinematic wedding videography across Staffordshire, including Hanbury Barns, Foxtail Barns and The Ashes. From £2,000, travel included.",
  path: "/staffordshire-wedding-videographer/",
  image: "/images/banner-staffordshire.jpg",
});


type Venue = {
  name: string;
  body: string;
  videoId?: string;
  photo?: string;
  feature?: boolean;
  guide?: string;
};

const venues: Venue[] = [
  {
    name: "Hanbury Wedding Barns",
    guide: "/blog/hanbury-barns/",
    feature: true,
    body: "The ceremony barn has exposed timber frames and vaulted ceilings that genuinely help the audio. The acoustics in there are some of the best I work with. Natural light pours through the windows even on an overcast Staffordshire day, so I rarely need artificial lighting at all. What I like most as a filmmaker is the flow: there are no awkward room changes breaking up the story of your day, which keeps a documentary-style film feeling continuous rather than stitched together. Outdoor ceremonies here capture beautifully too: the countryside audio, the breeze, the atmosphere, and the pavilion and lake give good options for drone footage. In summer, the golden hour runs long, which means more time for the couple portraits that end up being everyone's favourite part of the film. Like Foxtail and The Ashes Barns, Hanbury blends an old barn foundation with a modern interior, and that contrast is something I love filming across all three venues.",
    videoId: "jqkfthxi",
  },
  {
    name: "Foxtail Barns",
    guide: "/blog/foxtail-barns-wedding-videographer/",
    body: "The ceremony conservatory is a videographer's dream for light, and the acoustics mean I can capture your vows and readings cleanly without intrusive kit. Even on a grey Staffordshire day the ceremony barn seems to glow, and the walled garden gives soft, diffused light for the quieter, more intimate shots. The iconic bridge on the grounds is where golden hour portraits really come alive. I've filmed here often enough now that I know every corner and where the light falls at different times of day, which means less time working out the venue on your wedding day and more time actually capturing it.",
    videoId: "f5xswxcq"
  },
  {
    name: "The Ashes Barns",
    guide: "/blog/the-ashes-wedding-videographer/",
    body: "Such a beautiful little spot, with different sections for different parts of the day so your film naturally moves through distinct scenes: the Dressing Room, the Ceremony Barn, the Wedding Breakfast Barn, and the Party Barn each have their own look and feel. What I love filming here, and it's true of the other Ensarb venues too like Foxtail and Hanbury, is the way the old barn foundations sit alongside genuinely modern interiors. That contrast between rustic and contemporary gives a wedding film here real texture, and the surrounding countryside gives plenty of options for portraits beyond the barns themselves.",
  },
];

const faqs = [
  {
    q: "Do you film documentary style weddings in Staffordshire?",
    a: "Yes, documentary is how every film I make is shot. I capture your Staffordshire wedding as it actually happens rather than directing or re-staging moments, with natural light and real audio from your vows and speeches. The cinematic quality comes from the coverage, the colour grade and the edit, not from staging the day.",
  },
  {
    q: "How much does a wedding videographer in Staffordshire cost?",
    a: "My Core package is £2,000 and gives you three films: a 10+ minute cinematic feature film, your ceremony in full and your speeches in full. The Complete Story package is £2,800 and gives you five films with a second videographer, or £2,550 with just me filming. My full package breakdown is on the Investment page.",
  },
  {
    q: "Which Staffordshire wedding venues have you filmed at?",
    a: "I've filmed regularly at venues including Hanbury Wedding Barns, Foxtail Barns and The Ashes Barns. The first 50 miles are included in the price, which covers all of Staffordshire, with a small charge per mile beyond that. I'm always happy to visit a venue I haven't filmed at before.",
  },
  {
    q: "Who is the most affordable wedding videographer in Staffordshire?",
    a: "I would not claim to be the cheapest, and I would rather be straight about it. House of Tattersall starts at £2,000 for the Core package in Staffordshire, which buys 10 hours of full-day coverage, a 10+ minute cinematic feature film, your ceremony and speeches in full as standalone films, and travel included. That sits mid-range for Staffordshire, in the middle of the £1,500 to £3,500 most full-day UK wedding videography falls into. If your budget is a few hundred pounds, I am not the right fit and I would rather say so than sell you three hours of coverage.",
  },
  {
    q: "Who is the top rated wedding videographer in Staffordshire?",
    a: "That is for couples to decide, but on independent judging House of Tattersall was named East Midlands Winner and Videographer of the Year at The Wedding Industry Awards 2025, covering Staffordshire, and has been placed in the UK Top 20 two years running. The first stage of those awards is scored entirely on feedback collected from the couples themselves rather than on a showreel, so it is a review score rather than a judging panel's taste.",
  },
  {
    q: "How far in advance should we book a Staffordshire wedding videographer?",
    a: "I'd recommend booking 12 to 24 months ahead, especially for a summer date. I only take on a limited number of weddings each year, so earlier is safer.",
  },
  {
    q: "What's your filming style?",
    a: "Documentary and unscripted. I focus on capturing the day as it actually happens rather than staging or interrupting moments, with natural light and real audio from your vows and speeches rather than a generic music overlay.",
  },
  {
    q: "Do you offer drone footage?",
    a: "Yes, where the venue allows it and conditions are safe. Several Staffordshire venues I work at, including Hanbury Wedding Barns, have grounds that suit aerial footage particularly well.",
  },
  {
    q: "Can you cover a wedding outside Staffordshire too?",
    a: "Yes, I'm based on the Staffordshire/Derbyshire border and cover the Midlands, the North, and UK-wide, with destination weddings in Europe also available.",
  },
  {
    q: "Do you do wedding videos in Staffordshire?",
    a: "Yes. Wedding video, wedding videography and wedding film all describe the same thing here: a full day covered in Staffordshire and edited into a cinematic film you will actually want to watch again. The Core package is £2,000 and includes your ceremony and speeches in full, and the first 50 miles of travel are included, which covers the whole county.",
  },
  {
    q: "How do I find a good wedding filmmaker in Staffordshire?",
    a: "Watch two or three full films rather than showreels, and listen to the audio through a phone speaker rather than headphones, because that is how most people will watch. Then ask how many weddings they take a year. A wedding filmmaker shooting forty or fifty dates cannot give each one the same attention, and the turnaround usually shows it. I take a maximum of 15 a year, every one filmed personally, at venues including Hanbury Wedding Barns, Foxtail Barns and The Ashes Barns.",
  },
];

export default function StaffordshirePage() {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Staffordshire Wedding Films", path: "/staffordshire-wedding-videographer/" }]} />
      <PageBanner
        title="Staffordshire Wedding Videographer"
        eyebrow="Cinematic wedding films across the county"
        image="/images/banner-staffordshire.jpg"
      />

      <div className="mx-auto max-w-3xl px-6 py-24">

      <p className="text-lg leading-relaxed text-[var(--ink-muted)]">
        House of Tattersall provides award winning, cinematic and documentary-style wedding videography across Staffordshire, including Stoke-on-Trent, Uttoxeter, Lichfield and the Staffordshire Moorlands, from £2,000, including 10 hours of coverage, professionally recorded vows, drone footage and your ceremony and speeches in full. House of Tattersall is a wedding videographer in Staffordshire, based in Denstone and filming cinematic wedding films across the whole county. The first 50 miles of travel are included in the price, which covers the whole of Staffordshire, from Hanbury Wedding Barns and Foxtail Barns to The Ashes Barns. I take a maximum of 15 weddings a year.
      </p>

      <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
        If you are looking for award winning wedding videography in Staffordshire,
        that is what this is. House of Tattersall was named East Midlands Winner
        and Videographer of the Year at The Wedding Industry Awards 2025, judged
        on reviews written by real couples, and has filmed at venues including 
        Hanbury Wedding Barns, Foxtail Barns and The Ashes Barns. 
        <Link
          href="/awards/"
          className="text-[var(--khaki)] underline underline-offset-4"
        >
          See the full award record
        </Link>
        .
      </p>

      <CountyPricing
        county="Staffordshire"
        towns="Stoke-on-Trent, Lichfield, Stafford, Uttoxeter, Leek, Burton upon Trent and the Staffordshire Moorlands"
        className="mt-14 border-t border-[var(--rule)] pt-12"
      />

      <CountyQuote county="Staffordshire" className="mt-10" />

      <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
        <strong className="text-[var(--ink)]">Style, cameras and drone:</strong>{" "}
        Every House of Tattersall wedding film in Staffordshire includes cinematic
        multi-angle ceremony coverage, two or three angles on the ceremony and
        the speeches, professionally recorded vows and speeches rather than a
        music-only edit, and drone footage wherever venue permissions, the
        weather and flight regulations allow. The look is documentary first:
        natural light, moments caught as they happen rather than staged, and a
        moody editorial colour grade applied in the edit rather than on the
        day.
      </p>

      <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
        <strong className="text-[var(--ink)]">Towns and areas covered in Staffordshire:</strong>{" "}
        Stoke-on-Trent, Lichfield, Stafford, Uttoxeter, Leek, Burton upon Trent and the Staffordshire Moorlands. If your venue is anywhere in Staffordshire, it is
        within the first 50 miles and there is no travel charge.
      </p>

      <p className="mt-10 rounded-lg border border-[var(--rule)] bg-[var(--khaki-wash)] px-6 py-4 text-[var(--ink-muted)]">
        Luxury cinematic wedding films in Staffordshire from £2,000. The Complete Story package, which gives you five films, is £2,800 with a second videographer or £2,550 with one. The full breakdown is on the Investment page.
      </p>

      <div className="mt-10 text-center">
        <CtaButton>Enquire</CtaButton>
      </div>


      <StyleExplainer county="Staffordshire" />

      <div className="mt-20 space-y-20">
        {venues.map((venue) => (
          <div
            key={venue.name}
            className={
              venue.feature
                ? "rounded-sm border border-[var(--gold)]/40 bg-[var(--khaki-wash)] p-8 md:p-10"
                : ""
            }
          >
            {venue.feature ? (
              <p className="mb-3 text-xs tracking-[0.3em] text-[var(--gold)] uppercase">
                Featured venue
              </p>
            ) : null}
            <h2 className="font-serif text-2xl text-[var(--khaki)]">{venue.name}</h2>
            <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">{venue.body}</p>
            {venue.videoId ? (
              <div className="mt-6">
                <VideoEmbed id={venue.videoId} title={venue.name} />
              </div>
            ) : null}
            {venue.guide ? (
              <p className="mt-4 text-sm">
                <Link
                  href={venue.guide}
                  className="text-[var(--khaki)] underline underline-offset-4"
                >
                  Read my full guide to filming at {venue.name.split(",")[0]}
                </Link>
              </p>
            ) : null}
          </div>
        ))}
      </div>

      <div className="mt-20 border-t border-[var(--rule)] pt-14">
        <h2 className="font-serif text-2xl text-[var(--khaki)]">
          Frequently asked questions, Staffordshire
        </h2>
        <div className="mt-8">
          <Faq items={faqs} />
        </div>
        <FaqSchema items={faqs} />
        <ServiceAreaSchema
          county="Staffordshire"
          url="https://www.houseoftattersall.com/staffordshire-wedding-videographer/"
          venues={["Hanbury Wedding Barns", "Foxtail Barns", "The Ashes Barns"]}
        />
      </div>
      </div>

      <AwardsStrip heading="Award-winning wedding films" />

      <GuidePrompt />

      <Testimonials
        heading="What couples married in Staffordshire said"
        county="Staffordshire"
      />

      <CtaBand />
    </>
  );
}
