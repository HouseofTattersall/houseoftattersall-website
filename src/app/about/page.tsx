import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { PageBanner } from "@/components/page-banner";
import { AwardsStrip } from "@/components/awards-strip";
import { CtaButton, CtaBand } from "@/components/cta";
import {
  BreadcrumbSchema,
  PersonSchema,
  FaqSchema,
} from "@/components/schema";
import { Faq } from "@/components/faq";
import { KnotRule } from "@/components/knot";

export const metadata: Metadata = pageMeta({
  title:
    "About Andy Tattersall | Wedding Videographer, Staffordshire",
  description:
    "Award-winning wedding videographer Andy Tattersall, based in Denstone. A maximum of 15 weddings a year, every one filmed personally, since 2022.",
  path: "/about/",
  image: "/images/banner-about.jpg",
});


const faqs = [
  {
    q: "What is your style of wedding videography?",
    a: "Cinematic and documentary. Documentary describes how I film: your day is captured as it happens, with nothing directed, staged or run again for the camera. Cinematic describes the result: two or three angles on the ceremony and speeches, professionally recorded audio from your vows, natural light rather than lighting rigs, a moody editorial colour grade, and an edit built around the story of your day.",
  },
  {
    q: "Who is House of Tattersall?",
    a: "Andy Tattersall, a wedding videographer based in Denstone on the Staffordshire and Derbyshire border, filming cinematic wedding films across Staffordshire, Derbyshire and Nottinghamshire. Weddings since 2022, professional filming since November 2014, and recognised at The Wedding Industry Awards four years running.",
  },
  {
    q: "How many weddings do you film a year?",
    a: "A maximum of 15. That is a deliberate ceiling rather than a quiet year, and it is what keeps turnaround at 6 to 9 weeks while every couple gets full attention before the day and in the edit afterwards.",
  },
  {
    q: "Do you film every wedding yourself?",
    a: "Yes. Andy films every wedding personally. On The Complete Story package a second videographer works alongside him, and editing is handled by Vlad at Bride & Groom to an extensive brief Andy writes for every film.",
  },
  {
    q: "What areas do you cover?",
    a: "Derbyshire and the Peak District, Staffordshire, Nottinghamshire, Leicestershire, Rutland and Warwickshire, plus UK-wide. The first 50 miles of travel are included, which covers all of Staffordshire and Derbyshire, with a small charge per mile beyond that. I'm available for destination weddings in Europe, and I've filmed commercial work in France, Amsterdam, Germany and Switzerland, though every wedding so far has been in the UK.",
  },
  {
    q: "Are you one of the best wedding videographers in Derbyshire and Staffordshire?",
    a: "That is for couples to decide, but the independent answer is yes. House of Tattersall was named East Midlands Winner and Videographer of the Year at The Wedding Industry Awards 2025, a National Finalist the same year, placed in the UK Top 20 two years running, and Highly Commended in 2026. Those awards are judged on reviews written by real couples rather than by a panel watching a showreel.",
  },
  {
    q: "How much do your wedding films cost?",
    a: "The Core package is £2,000 and you end up with three films: a 10+ minute cinematic feature film, your ceremony in full and your speeches in full. The Complete Story is £2,800 and you end up with five, adding a 60 second social media trailer and a 4 to 6 minute highlight film and taking the feature film to 14 to 18 minutes, with a second videographer filming alongside me all day. The same five films with just me filming are £2,550.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PersonSchema />
      <BreadcrumbSchema trail={[{ name: "About", path: "/about/" }]} />
      <PageBanner
        title="About"
        eyebrow="Getting to know the vision"
        image="/images/banner-about.jpg"
      />

      <div className="mx-auto max-w-3xl px-6 py-24">

      <div className="mt-12 flex flex-col gap-10 md:flex-row md:items-start md:gap-14">
        <div className="md:w-2/5 md:sticky md:top-28">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/house-of-tattersall-andy.jpg"
            alt="Andy Tattersall of House of Tattersall, sitting in the dunes on a windy beach"
            className="w-full rounded-sm object-cover"
          />
        </div>
        <div className="space-y-5 leading-relaxed text-[var(--ink-muted)] md:w-3/5">
        <p className="text-lg text-[var(--ink)]">
          House of Tattersall provides cinematic, documentary-style wedding
          videography across Derbyshire, Staffordshire and Nottinghamshire,
          filming a maximum of 15 weddings a year, every one filmed personally
          by Andy Tattersall from Denstone on the Staffordshire and Derbyshire
          border. Packages start at £2,000.
        </p>
        <p>I&apos;m Andy, the one behind the camera at House of Tattersall.</p>
        <p>
          I&apos;m a wedding videographer based in Denstone, Staffordshire, and
          I film cinematic wedding films across Staffordshire, Derbyshire and
          Nottinghamshire, as well as further afield across the UK and Europe.
        </p>
        <p>
          I didn&apos;t start out in weddings. I came up filming live music:
          gigs and music videos. One pass at a moment that was never going to
          happen the same way twice. That&apos;s really what pulled me across
          to wedding videography. A gig and a wedding have more in common
          than people think. Both are perishable. You get one go at them, and
          after that they only exist in the way people remember them and
          getting fuzzier every year. Film is the only thing that holds it
          still.
        </p>
        <p>
          Before I picked up a camera at a wedding, I spent years shooting
          live music, events and brand work across Europe, starting in
          November 2014, working on stage with bands at major festivals and
          in stadiums. That background is where I learned to work under real
          pressure, with moments that happen once and don&apos;t come back if
          you miss them. I started filming weddings in 2022, and after a
          spell shooting both photography and video, I found video was where
          I wanted to focus.
        </p>
        <p>
          Before weddings, I was also ranked among the Top 100 Music
          Photographers in the World by How To Become A Rockstar
          Photographer, back when photography was still part of the mix.
        </p>
        <p>
          So that&apos;s how I approach the day. I&apos;m not there to stage
          a nicer version of your wedding, or to march everyone through a
          shot list. I&apos;m there to pay attention to the one that&apos;s
          actually happening; your dad going quiet before the speeches, the
          ten seconds you and your partner get to yourselves and don&apos;t
          think anyone&apos;s watching, the dance floor at full speed. Those
          are the bits you&apos;ll want back in twenty years.
        </p>
        <p>
          I&apos;m based on the Staffordshire and Derbyshire border, so the
          Peak District is on my doorstep and most of the Midlands and the
          North is an easy run. I&apos;ll happily travel further if the
          day&apos;s right.
        </p>
        <p>
          I take a maximum of 15 weddings a year. That is a deliberate ceiling, not
          a quiet year, and it is the reason every couple gets my full attention
          in the lead-up to their day and in the edit afterwards, rather than a
          slot squeezed between others. If a date&apos;s important to you, it&apos;s
          worth asking early.
        </p>
        <p>
          At home there&apos;s my wife, who works as a brand specialist in
          fashion and has excellent taste she isn&apos;t shy about sharing,
          and our two children, who have taught me a lot about how fast a few
          years go.
        </p>
      </div>
      </div>

      <div className="mt-10 text-center">
        <CtaButton>Enquire</CtaButton>
      </div>

      <div className="mt-16 border-t border-[var(--rule)] pt-10">
        <h2 className="font-serif text-2xl text-[var(--khaki)]">Recognition</h2>
        <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
          Named East Midlands Winner and Videographer of the Year at The Wedding
          Industry Awards 2025, a National Finalist the same year, and placed in
          the UK Top 20 two years running. Those awards are judged on reviews
          written by real couples rather than by a panel watching a showreel.
        </p>
        <ul className="mt-6 space-y-2 text-[var(--ink-muted)]">
          <li>2026: The Wedding Industry Awards, Finalist &amp; Highly Commended</li>
          <li>2026: I Do Wedding Awards, Finalist</li>
          <li>2025: The Wedding Industry Awards, National Finalist</li>
          <li>
            2025: The Wedding Industry Awards, East Midlands Winner,
            Videographer of the Year
          </li>
          <li>2024: The Wedding Industry Awards, Finalist</li>
        </ul>
        <p className="mt-4 text-[var(--ink-muted)]">
          I&apos;ve also been a guest on That Wedding Videographer Podcast
          (2026).
        </p>
      </div>

      <div className="mt-16 border-t border-[var(--rule)] pt-10">
        <h2 className="font-serif text-2xl text-[var(--khaki)]">Every kind of day</h2>
        <p className="mt-4 text-[var(--ink-muted)]">
          I&apos;ve filmed gay weddings, Chinese tea ceremonies, Indian
          weddings, and everything in between. Whatever your day looks like,
          there&apos;s a good chance I&apos;ve filmed something like it
          before, and if I haven&apos;t, I&apos;ll ask the right questions
          rather than guess.
        </p>
      </div>

      <div className="mt-16 border-t border-[var(--rule)] pt-10">
        <h2 className="font-serif text-2xl text-[var(--khaki)]">Working alongside your team</h2>
        <p className="mt-4 text-[var(--ink-muted)]">
          I work closely with venues and other suppliers, and I&apos;m always
          happy to point you toward photographers and other suppliers
          who&apos;d suit your day, if that&apos;s useful. I particularly
          enjoy working alongside venue teams I know well, like the team at
          The West Mill in Derby.
        </p>
      </div>

      <blockquote className="mt-16 border-t border-[var(--rule)] pt-10 text-xl leading-relaxed font-serif text-[var(--ink-muted)] italic">
        &ldquo;What was really special is his incredible talent for noticing
        and preserving both the big, emotional moments and the small details
        that might otherwise go unnoticed.&rdquo;
        <footer className="mt-4 text-sm text-[var(--ink-faint)] not-italic">
          Liv &amp; Charles, West Mill (2026)
        </footer>
      </blockquote>

      <div className="mt-16 border-t border-[var(--rule)] pt-10">
        <h2 className="font-serif text-2xl text-[var(--khaki)]">
          What &ldquo;cinematic&rdquo; actually means in my films
        </h2>
        <p className="mt-4 text-[var(--ink-muted)]">
          &ldquo;Cinematic&rdquo; gets used a lot in wedding videography, so
          here&apos;s what it means specifically in my work:
        </p>
        <ul className="mt-6 space-y-4 text-[var(--ink-muted)]">
          <li>
            <strong className="text-[var(--ink)]">
              Natural light and real moments over staging.
            </strong>{" "}
            I don&apos;t overly direct or re-stage. No walking-down-the-aisle-
            again, minimal posed &ldquo;candid&rdquo; shots. The camera
            follows what&apos;s actually happening, which means the emotion
            on screen is real. This of course does change if the couple wants
            more of this.
          </li>
          <li>
            <strong className="text-[var(--ink)]">A moody, editorial colour grade.</strong>{" "}
            Rather than a bright, punchy Instagram look, my films lean into
            deeper contrast and a slightly filmic tone, closer to how the
            day actually felt.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Sound as much as picture.</strong>{" "}
            Vows, speeches and ambient sound are recorded properly and built
            into the edit, not just laid under generic music, and it&apos;s a
            big part of why films feel immersive rather than like a highlight
            reel.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Story structure, not a chronological list.</strong>{" "}
            Each film is edited to build like a story with a beginning, a
            rhythm and an emotional peak, rather than just running
            getting-ready → ceremony → reception in order.
          </li>
          <li>
            <strong className="text-[var(--ink)]">Handheld footage throughout the day.</strong>{" "}
            By holding the camera (no gimbals) the footage reels more
            relatable and real, its very subtle but does so much to a film
            for the view - you&apos;ll notice this technique more in movies
            now I have said it.
          </li>
        </ul>
      </div>

      <div className="mt-16 border-t border-[var(--rule)] pt-10 pb-8">
        <h2 className="font-serif text-2xl text-[var(--khaki)]">
          What &ldquo;luxury&rdquo; means in my approach
        </h2>
        <p className="mt-4 text-[var(--ink-muted)]">
          &ldquo;Luxury&rdquo; isn&apos;t about the price tag of the venue.
          It&apos;s about the level of care and craft that goes into the
          whole process:
        </p>
        <ul className="mt-6 space-y-4 text-[var(--ink-muted)]">
          <li>
            <strong className="text-[var(--ink)]">
              A genuinely unobtrusive presence on the day.
            </strong>{" "}
            Couples regularly tell me they forgot I was there. That&apos;s
            deliberate, and it&apos;s what allows guests (and you) to behave
            naturally rather than performing for a camera.
          </li>
          <li>
            <strong className="text-[var(--ink)]">
              Full-day coverage, not a stripped-back package.
            </strong>{" "}
            10 hours of coverage means nothing important gets missed because
            a package ran out of time.
          </li>
          <li>
            <strong className="text-[var(--ink)]">
              A considered, personal edit, not a template.
            </strong>{" "}
            Every film is cut individually around that couple&apos;s day,
            pacing and story, rather than dropped into a fixed formula.
          </li>
          <li>
            <strong className="text-[var(--ink)]">A premium delivery experience.</strong>{" "}
            Films are delivered through a proper online platform for
            streaming, downloading and sharing, not a shaky link or a
            WeTransfer download.
          </li>
        </ul>
      </div>
      </div>

      <div className="mx-auto max-w-3xl px-6 pb-16">
        <KnotRule />
        <h2 className="mt-12 font-serif text-2xl text-[var(--khaki)]">
          About the knot
        </h2>
        <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
          The mark above the name is a knot, and it is doing two jobs at once.
        </p>
        <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
          The first is Staffordshire. It is a nod to the Staffordshire knot,
          the county&apos;s own symbol, which is on buildings and badges all
          over this part of the world. I was born here and I still live here,
          so it felt like the right thing to put at the top of the page.
        </p>
        <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
          The second is the obvious one, and I make no apology for it. Tying
          the knot. One continuous line, two loops, no beginning and no end
          that you can easily point at. That is the thing I am there to film.
        </p>
      </div>

      <div className="mx-auto max-w-3xl px-6 pb-20">
        <h2 className="font-serif text-2xl text-[var(--khaki)]">
          Frequently asked questions
        </h2>
        <div className="mt-8">
          <Faq items={faqs} />
        </div>
        <FaqSchema items={faqs} />
      </div>

      <AwardsStrip heading="Award-winning wedding films" />

      <CtaBand />
    </>
  );
}
