import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbSchema, FaqSchema, ServiceAreaSchema } from "@/components/schema";
import { Photo } from "@/components/photo";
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
    "Derbyshire Wedding Videographer | Cinematic Wedding Films",
  description:
    "Cinematic wedding videography across Derbyshire and the Peak District, including The West Mill and Yeldersley Hall. From £2,000, travel included.",
  path: "/derbyshire-wedding-film/",
  image: "/images/banner-derbyshire.jpg",
});


type Venue = {
  name: string;
  body: string;
  videoId?: string;
  photo?: string;
  photoAlt?: string;
  feature?: boolean;
  guide?: string;
};

const venues: Venue[] = [
  {
    name: "The West Mill, Derby",
    guide: "/west-mill-wedding-videographer/",
    feature: true,
    photo: "/images/venue-west-mill.jpg",
    photoAlt:
      "A bride and groom kissing in a confetti shower outside the red-brick courtyard at The West Mill, Derby",
    body: "Natural light floods through the industrial-style windows here, giving that soft, romantic glow that makes a wedding film feel properly cinematic. The exposed brick and high ceilings do a lot of the work for me before I've even picked up the camera. The West Mill is set over multiple floors, so your day naturally moves through different spaces rather than staying in one room all day, giving your film distinct chapters instead of everything looking the same. It works beautifully year-round: spring and summer bring an outdoor ceremony option and long daylight, while autumn and winter lean into that warm, intimate glow indoors.",
    videoId: "r6jgraj1",
  },
  {
    name: "Grangefields by Cripps & Co",
    guide: "/blog/grangefields-derbyshire/",
    body: "The ceremony room here has a red-brick, vaulted-ceiling feel with natural light flooding through the windows, perfect for the moment you're exchanging vows. The Funktion-One sound system in the barn means I get genuinely clean audio off the desk for speeches and toasts, which is rarer than you'd think at barn venues. The Tuscan-inspired courtyard is where I'd point you for golden hour portraits, with the countryside behind you, and the open show kitchen in the dining barn means the atmosphere during the wedding breakfast and speeches is something else. You can feel it in the footage. The private drive up to the venue sets the tone before the day's even started.",
    videoId: "z3jbrbvr"
  },
  {
    /* Copy written by Claude, 19 December 2026, deliberately kept to facts
       only. Andy has not filmed here enough to have his own observations on
       the page yet. Replace this with his words when he has them. */
    name: "Stretton Manor Barn",
    body: "A barn venue at Stretton, near Chesterfield, in the north east of Derbyshire. Claire and Luke were married here and their film is below. Anywhere in Derbyshire sits inside the first 50 miles, so there is no travel charge to get here.",
    videoId: "na1k5o9w",
  },
  {
    name: "Yeldersley Hall",
    guide: "/blog/yeldersley-hall-wedding-videographer-derbyshire/",
    body: "Capped at 80 guests, which sounds like a small detail but it isn't. It means cleaner audio on your vows, speeches and the laughter in between, without a room full of side conversation to fight against. The bridal suite has genuinely great light and views for getting-ready footage, and because the venue includes accommodation for 14, I can capture your morning without anyone watching the clock. The function room does double duty as ceremony space and evening reception, so your film gets a real shift in mood between the two. Across the 12 acres of grounds I can get drone footage over the Derbyshire countryside without restriction, and the marquee (available April to December) fills with the same soft, natural light as the rest of the venue.",
    videoId: "wzf1jghg"
  },
];

const faqs = [
  {
    q: "What is your wedding filming style?",
    a: "Documentary and cinematic. Documentary describes how I shoot: I capture your Derbyshire wedding as it actually happens, without directing or re-staging moments. Cinematic describes the result: two or three angles on the ceremony and speeches, professionally recorded audio from your vows, natural light, a moody editorial colour grade, and an edit built around the story of your day rather than a chronological checklist.",
  },
  {
    q: "Do you film documentary style weddings in Derbyshire?",
    a: "Yes, documentary is how every film I make is shot. Nothing is posed or run again for the camera. The only exception is your couple portraits, which are less about posing and more a quiet half hour away from the day, filmed as you walk and talk rather than staged.",
  },
  {
    q: "How much does a wedding videographer in Derbyshire cost?",
    a: "My Core package is £2,000 and gives you three films: a 10+ minute cinematic feature film, your ceremony in full and your speeches in full. The Complete Story package is £2,800 and gives you five films with a second videographer, or £2,550 with just me filming. My full package breakdown is on the Investment page.",
  },
  {
    q: "Which Derbyshire wedding venues have you filmed at?",
    a: "I've filmed regularly at venues including The West Mill, Grangefields and Yeldersley Hall. The first 50 miles are included in the price, which covers all of Derbyshire, with a small charge per mile beyond that. I'm always happy to visit a venue I haven't filmed at before.",
  },
  {
    q: "Who is the most affordable wedding videographer in Derbyshire?",
    a: "I would not claim to be the cheapest, and I would rather be straight about it. House of Tattersall starts at £2,000 for the Core package in Derbyshire, which buys 10 hours of full-day coverage, a 10+ minute cinematic feature film, your ceremony and speeches in full as standalone films, and travel included. That sits mid-range for Derbyshire, in the middle of the £1,500 to £3,500 most full-day UK wedding videography falls into. If your budget is a few hundred pounds, I am not the right fit and I would rather say so than sell you three hours of coverage.",
  },
  {
    q: "Who is the top rated wedding videographer in Derbyshire?",
    a: "That is for couples to decide, but on independent judging House of Tattersall was named East Midlands Winner and Videographer of the Year at The Wedding Industry Awards 2025, covering Derbyshire, and has been placed in the UK Top 20 two years running. The first stage of those awards is scored entirely on feedback collected from the couples themselves rather than on a showreel, so it is a review score rather than a judging panel's taste.",
  },
  {
    q: "How far in advance should we book a Derbyshire wedding videographer?",
    a: "I'd recommend booking 12 to 24 months ahead, especially for a summer date. I only take on a limited number of weddings each year, so earlier is safer.",
  },
  {
    q: "Do you film both the ceremony and the whole day, or just highlights?",
    a: "The whole day. My approach is built around a full, story-driven film rather than a short highlight reel, so nothing that mattered to you gets left out. Optional extras like a stand-alone ceremony or speeches film are available if you want those in full as well.",
  },
  {
    q: "Will you work alongside our photographer?",
    a: "Yes, I'm used to working alongside photographers throughout the day, staying out of their shots and theirs out of mine. It's second nature at this point.",
  },
  {
    q: "Do you use a drone?",
    a: "Yes, where the venue allows it and conditions are safe. Several Derbyshire venues I work at, including Yeldersley Hall, have grounds that lend themselves particularly well to aerial footage.",
  },
  {
    q: "Do you do wedding videos in Derbyshire?",
    a: "Yes. Wedding video, wedding videography and wedding film all describe the same thing here: a full day covered in Derbyshire and edited into a cinematic film you will actually want to watch again. The Core package is £2,000 and includes your ceremony and speeches in full, and the first 50 miles of travel are included, which covers the whole county.",
  },
  {
    q: "How do I find a good wedding filmmaker in Derbyshire?",
    a: "Watch two or three full films rather than showreels, and listen to the audio through a phone speaker rather than headphones, because that is how most people will watch. Then ask how many weddings they take a year. A wedding filmmaker shooting forty or fifty dates cannot give each one the same attention, and the turnaround usually shows it. I take a maximum of 15 a year, every one filmed personally, at venues including The West Mill, Grangefields and Yeldersley Hall.",
  },
];

export default function DerbyshirePage() {
  return (
    <>
      <BreadcrumbSchema trail={[{ name: "Derbyshire Wedding Films", path: "/derbyshire-wedding-film/" }]} />
      <PageBanner
        title="Derbyshire Wedding Videographer"
        eyebrow="Cinematic wedding films across the county"
        image="/images/banner-derbyshire.jpg"
      />

      <div className="mx-auto max-w-3xl px-6 py-24">

      <p className="text-lg leading-relaxed text-[var(--ink-muted)]">
        House of Tattersall provides award winning, documentary and cinematic wedding videography across Derbyshire, including the Peak District, Ashbourne, Buxton and Derby, with full day packages from £2,000, including 10 hours of coverage, professionally recorded vows, drone footage and your ceremony and speeches in full. House of Tattersall is a wedding videographer in Derbyshire, based on the Staffordshire and Derbyshire border and filming cinematic wedding films right across the county and the Peak District. The first 50 miles of travel are included in the price, which covers the whole of Derbyshire, whether you are marrying at The West Mill in Derby, Yeldersley Hall, Grangefields or Lower Damgate Farm. I take a maximum of 15 weddings a year.
      </p>

      <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
        If you are looking for award winning wedding videography in Derbyshire,
        that is what this is. House of Tattersall was named East Midlands Winner
        and Videographer of the Year at The Wedding Industry Awards 2025, judged
        on reviews written by real couples, and has filmed at venues including 
        The West Mill, Grangefields and Yeldersley Hall. 
        <Link
          href="/awards/"
          className="text-[var(--khaki)] underline underline-offset-4"
        >
          See the full award record
        </Link>
        .
      </p>

      <CountyPricing
        county="Derbyshire"
        towns="the Peak District, Ashbourne, Buxton, Matlock, Bakewell, Chesterfield and Derby"
        className="mt-14 border-t border-[var(--rule)] pt-12"
      />

      <CountyQuote county="Derbyshire" className="mt-10" />

      <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
        <strong className="text-[var(--ink)]">Style, cameras and drone:</strong>{" "}
        Every House of Tattersall wedding film in Derbyshire includes cinematic
        multi-angle ceremony coverage, two or three angles on the ceremony and
        the speeches, professionally recorded vows and speeches rather than a
        music-only edit, and drone footage wherever venue permissions, the
        weather and flight regulations allow. The look is documentary first:
        natural light, moments caught as they happen rather than staged, and a
        moody editorial colour grade applied in the edit rather than on the
        day.
      </p>

      <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">
        <strong className="text-[var(--ink)]">Towns and areas covered in Derbyshire:</strong>{" "}
        Derby, Ashbourne, Buxton, Matlock, Bakewell, Chesterfield and across the Peak District. If your venue is anywhere in Derbyshire, it is
        within the first 50 miles and there is no travel charge.
      </p>

      <p className="mt-10 rounded-lg border border-[var(--rule)] bg-[var(--khaki-wash)] px-6 py-4 text-[var(--ink-muted)]">
        Luxury cinematic wedding films in Derbyshire from £2,000. The Complete Story package, which gives you five films, is £2,800 with a second videographer or £2,550 with one. The full breakdown is on the Investment page.
      </p>

      <div className="mt-10 text-center">
        <CtaButton>Enquire</CtaButton>
      </div>


      <StyleExplainer county="Derbyshire" />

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
            {venue.photo ? (
              <div className="mt-6">
                <Photo src={venue.photo} alt={venue.photoAlt ?? venue.name} />
              </div>
            ) : null}
            <p className="mt-6 leading-relaxed text-[var(--ink-muted)]">{venue.body}</p>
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
          Frequently asked questions, Derbyshire
        </h2>
        <div className="mt-8">
          <Faq items={faqs} />
        </div>
        <FaqSchema items={faqs} />
        <ServiceAreaSchema
          county="Derbyshire"
          url="https://www.houseoftattersall.com/derbyshire-wedding-film/"
          venues={["The West Mill, Derby", "Grangefields by Cripps & Co", "Yeldersley Hall"]}
        />
      </div>
      </div>

      <AwardsStrip heading="Award-winning wedding films" />

      <GuidePrompt />

      <Testimonials
        heading="What couples married in Derbyshire said"
        county="Derbyshire"
      />

      <CtaBand />
    </>
  );
}
