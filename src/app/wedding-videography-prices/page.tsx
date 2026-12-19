import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { BreadcrumbSchema, FaqSchema } from "@/components/schema";
import { PageBanner } from "@/components/page-banner";
import { Faq } from "@/components/faq";
import { CtaButton, CtaBand } from "@/components/cta";
import { Testimonials } from "@/components/testimonials";
import { GuidePrompt } from "@/components/guide-prompt";

export const metadata: Metadata = pageMeta({
  title: "Wedding Videography Prices, Derbyshire & Staffordshire",
  description:
    "What a wedding videographer costs in Derbyshire and Staffordshire. Packages from £2,000, every figure on one page, with no quote needed to see them.",
  path: "/wedding-videography-prices/",
  image: "/images/banner-investment.jpg",
});

type Row = {
  name: string;
  price: string;
  films: string;
  detail: string;
};

const packages: Row[] = [
  {
    name: "Core",
    price: "£2,000",
    films: "Three films",
    detail:
      "A 10+ minute cinematic feature film, your ceremony in full, your speeches in full.",
  },
  {
    name: "The Complete Story",
    price: "£2,800",
    films: "Five films, two videographers",
    detail:
      "A 60 second social media trailer, a 4 to 6 minute highlight film, a 14 to 18 minute feature film, your ceremony in full, your speeches in full, with a second videographer alongside Andy all day.",
  },
  {
    name: "The Complete Story, one videographer",
    price: "£2,550",
    films: "Five films, one videographer",
    detail: "The same five films, filmed by Andy on his own.",
  },
];

const shortStory: Row[] = [
  {
    name: "The Short Story",
    price: "£1,495",
    films: "2027 dates only, limited availability",
    detail:
      "A 4 to 5 minute highlight film and 3 to 5 social media reels, one videographer, coverage from an hour before the ceremony until half an hour after the first dance, around 8 hours. £1,350 if you enquire and pay your £200 deposit by 31 January 2027. Your ceremony and speeches are not included in this one; they are £175 each, or £275 together.",
  },
];

const extras: Row[] = [
  {
    name: "Social media trailer",
    price: "£195",
    films: "60 seconds",
    detail: "Can be added up to one week after the wedding.",
  },
  {
    name: "Highlight film",
    price: "£495",
    films: "4 to 6 minutes",
    detail: "Can be added up to one week after the wedding.",
  },
  {
    name: "Second videographer",
    price: "£450",
    films: "For the day",
    detail:
      "Has to be booked before the wedding, because another filmmaker's date has to be held.",
  },
  {
    name: "Home movie",
    price: "£400",
    films: "Every usable clip",
    detail: "Can be added up to 12 months after the wedding.",
  },
  {
    name: "Vintage camera footage",
    price: "Free",
    films: "On the day",
    detail: "Soft, grainy, handheld footage cut in among the clean 4K.",
  },
];

const included = [
  "A pre-wedding consultation",
  "10 hours of coverage on the day",
  "Professionally recorded vows and speeches",
  "Drone footage, where the venue and the weather allow it",
  "The first 50 miles of travel, which covers all of Staffordshire and Derbyshire",
  "An expected 6 to 9 week turnaround",
  "Delivery on Vidflow, with 10 years of access",
];

const faqs = [
  {
    q: "How much does a wedding videographer cost in Derbyshire and Staffordshire?",
    a: "House of Tattersall's Core package is £2,000 and gives you three films: a 10+ minute cinematic feature film, your ceremony in full and your speeches in full. The Complete Story is £2,800 and gives you five films with a second videographer, or £2,550 with one. Every package includes 10 hours of coverage, professionally recorded vows, drone footage where the venue allows and the first 50 miles of travel.",
  },
  {
    q: "How much does a wedding videographer cost in the UK?",
    a: "Most full-day UK wedding videography sits between £1,500 and £3,500. Below that you are usually looking at someone newer, working alone with limited kit, or offering only a few hours of coverage. Above it you are typically paying for a two-person team, same-day edits, or a name that carries a premium. House of Tattersall starts at £2,000, which sits in the middle of that range.",
  },
  {
    q: "What is the cheapest wedding videography package?",
    a: "Core, at £2,000. It is the cheapest package rather than a cheap package, and it is the right choice more often than you would think: smaller weddings, everything happening in one or two places, and couples who want the essential films done properly rather than every possible angle of them.",
  },
  {
    q: "Is there a deposit, and is it on top of the price?",
    a: "A £200 deposit secures your date, and it comes out of the package price rather than being added to it. The remaining balance is due six weeks before the wedding, with automatic reminders sent alongside your questionnaire.",
  },
  {
    q: "Are there any hidden costs?",
    a: "No. The first 50 miles of travel are included, which covers all of Staffordshire and Derbyshire. Beyond 50 miles there is a small charge per mile, which is quoted before you book rather than after. Your ceremony and speeches in full are included as standard on Core and The Complete Story rather than being paid add-ons, and vintage camera footage is free on request. The one exception is The Short Story, the limited 2027 package, where they are optional extras and the page says so plainly.",
  },
  {
    q: "Can we pay in instalments?",
    a: "The £200 deposit secures the date and the remaining balance is due six weeks before the wedding. If you want to spread the balance across that time, ask when you enquire rather than assuming either way.",
  },
  {
    q: "Why does wedding videography cost what it does?",
    a: "The filming day is the visible part and the smallest part. A wedding film is a pre-wedding consultation, 10 hours on the day, backing up and delivering the footage, an extensive brief written for the editor, the edit itself, revisions, and delivery. House of Tattersall takes a maximum of 15 weddings a year so that each one gets that properly, which is also what keeps turnaround in weeks rather than months.",
  },
];

function Table({ rows }: { rows: Row[] }) {
  return (
    <ul className="mt-8 divide-y divide-[var(--rule)] border-t border-b border-[var(--rule)]">
      {rows.map((r) => (
        <li key={r.name} className="py-5">
          <p className="flex items-baseline justify-between gap-6">
            <span className="text-[var(--ink)]">{r.name}</span>
            <span className="shrink-0 font-serif text-xl text-[var(--khaki)]">
              {r.price}
            </span>
          </p>
          <p className="mt-1 text-xs tracking-[0.2em] text-[var(--gold)] uppercase">
            {r.films}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-faint)]">
            {r.detail}
          </p>
        </li>
      ))}
    </ul>
  );
}

export default function PricesPage() {
  return (
    <>
      <BreadcrumbSchema
        trail={[
          {
            name: "Wedding Videography Prices",
            path: "/wedding-videography-prices/",
          },
        ]}
      />
      <PageBanner
        title="Wedding Videography Prices"
        eyebrow="Every figure, on one page"
        image="/images/banner-investment.jpg"
      />

      <div className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-lg leading-relaxed text-[var(--ink-muted)]">
          A wedding videographer in Derbyshire and Staffordshire with House of
          Tattersall costs from £2,000 for a full day. Every figure is below.
          You do not have to send an enquiry to find out what something costs,
          which is the bit that annoys me most about other people&apos;s
          pricing pages.
        </p>

        <div className="mt-14">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            The packages
          </h2>
          <Table rows={packages} />
          <p className="mt-5 text-sm leading-relaxed text-[var(--ink-faint)]">
            A £200 deposit secures your date and comes out of the price rather
            than being added to it. The balance is due six weeks before the
            wedding.
          </p>
        </div>

        <div className="mt-16 border-t border-[var(--rule)] pt-12">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            A shorter option, for 2027 only
          </h2>
          <Table rows={shortStory} />
          <p className="mt-5 text-sm leading-relaxed text-[var(--ink-faint)]">
            A shorter day and a shorter film, on a limited number of 2027
            dates. Core at £2,000 is still the one most couples should book,
            and it is what the rest of this page is about.
          </p>
        </div>

        <div className="mt-16 border-t border-[var(--rule)] pt-12">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            Optional extras
          </h2>
          <Table rows={extras} />
        </div>

        <div className="mt-16 border-t border-[var(--rule)] pt-12">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            What every package includes
          </h2>
          <ul className="mt-6 space-y-3">
            {included.map((item) => (
              <li
                key={item}
                className="flex gap-3 leading-relaxed text-[var(--ink-muted)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--gold)]"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-[var(--rule)] pt-12">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            Where that sits
          </h2>
          <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
            Most full day wedding videography in the UK sits between £1,500 and
            £3,500. Below that you are usually looking at someone newer,
            working alone with limited kit, or offering only a few hours. Above
            it you are typically paying for a two person team as standard,
            same day edits, or a name that carries a premium.
          </p>
          <p className="mt-4 leading-relaxed text-[var(--ink-muted)]">
            House of Tattersall starts at £2,000, which is the middle of that
            range. Not the cheapest, and I would not claim to be. If your
            budget is a few hundred pounds, I am not the right person and I
            would rather say so here than take your enquiry and waste your
            time.
          </p>
          <p className="mt-6 text-sm">
            <Link
              href="/investment/"
              className="text-[var(--khaki)] underline underline-offset-4"
            >
              Which package suits which wedding
            </Link>
            {"  ·  "}
            <Link
              href="/blog/which-wedding-film-package/"
              className="text-[var(--khaki)] underline underline-offset-4"
            >
              The full guide to choosing
            </Link>
          </p>
        </div>

        <div className="mt-16 border-t border-[var(--rule)] pt-12">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            Common questions about cost
          </h2>
          <div className="mt-8">
            <Faq items={faqs} />
          </div>
          <FaqSchema items={faqs} />
        </div>

        <div className="mt-14 text-center">
          <CtaButton>Check your date</CtaButton>
        </div>
      </div>

      <GuidePrompt />

      <Testimonials limit={6} />

      <CtaBand />
    </>
  );
}
