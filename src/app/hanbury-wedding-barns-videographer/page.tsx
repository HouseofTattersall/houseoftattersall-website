import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import {
  BreadcrumbSchema,
  FaqSchema,
  VenuePageSchema,
  VideoSchema,
} from "@/components/schema";
import { PageBanner } from "@/components/page-banner";
import { VideoEmbed } from "@/components/video-embed";
import { Prose } from "@/components/prose";
import { Faq } from "@/components/faq";
import { CtaButton, CtaBand } from "@/components/cta";
import { StyleExplainer } from "@/components/style-explainer";
import { Testimonials } from "@/components/testimonials";
import { AwardsStrip } from "@/components/awards-strip";
import { GuidePrompt } from "@/components/guide-prompt";

export const metadata: Metadata = pageMeta({
  title: "Hanbury Wedding Barns Videographer, Staffordshire",
  description:
    "Cinematic wedding videographer at Hanbury Wedding Barns in the National Forest, Staffordshire. Filmed there repeatedly. From \u00a32,000, travel included.",
  path: "/hanbury-wedding-barns-videographer/",
  image: "/images/banner-staffordshire.jpg",
});

const VIDEO_ID = "jqkfthxi";

/**
 * Andy's venue guide, moved here word for word from the blog post at
 * /blog/hanbury-barns/, which now 301s to this page. Do not edit this copy.
 */
const guide = `
## Filming Weddings at Hanbury Wedding Barn | Photography & Videography Guide to This Staffordshire Venue

Hanbury Wedding Barn is another fantastic venue close to home, set in the heart of the National Forest in Staffordshire. As a wedding videographer who's filmed here multiple times, I can tell you this rustic barn wedding venue offers everything photographers and videographers need to capture stunning wedding films and photographs.

## Why Hanbury Barns Works Brilliantly for Wedding Photography & Videography

These bright, beautiful country barns have been lovingly restored specifically for wedding celebrations. The venue layout creates perfect flow for documentary-style wedding videography - no interrupting room changes, open and inclusive spaces, and natural light flooding through every barn. For wedding photographers and videographers, it's a dream location.

### The Ceremony Barn

The elegant red brick ceremony barn features exposed timber frames and vaulted ceilings that create incredible natural acoustics for wedding videography. Natural light pours through the windows, giving wedding photographers that soft, flattering light even on overcast days. The rustic charm combined with bright, airy spaces means minimal artificial lighting is needed.

### The Outdoor Ceremony Pavilion

Hanbury Barns offers a stunning outdoor wedding ceremony option with a pavilion overlooking the lake. This outdoor wedding venue setting provides breathtaking backdrops for both wedding photography and videography, with the National Forest countryside creating picture-perfect scenery.

**Best for wedding videography:** Outdoor ceremonies capture beautifully on film - the natural audio of the countryside, the breeze, the emotional atmosphere. Drone footage of the pavilion and lake is stunning.

### The Spacious Country Courtyard

The courtyard connects all the barns and creates a natural gathering space for drinks receptions. For wedding photographers and videographers, this central space offers brilliant opportunities for candid shots, group photography, and those relaxed, documentary-style moments.

**Best for wedding videography:** The open space allows for natural movement and interaction - perfect for capturing authentic, unposed moments during drinks receptions.

## Seasonal Wedding Photography & Videography at Hanbury Barns

### Spring (March–May)

The National Forest location comes alive with spring blossoms and fresh greenery. The lake and outdoor pavilion are surrounded by vibrant colours, creating stunning backdrops for wedding photography and videography.

**Videography highlights:** Longer daylight hours, soft natural light, outdoor ceremony options, spring colours for cinematic couple portraits

### Summer (June–August)

Long summer days mean extended golden hour opportunities for both wedding photographers and videographers. The outdoor ceremony pavilion overlooking the lake is particularly popular, and the National Forest setting looks spectacular.

**Videography highlights:** Late sunset for romantic couple film sequences, outdoor ceremonies with natural audio, drone footage of the estate in full summer glory, warm atmospheric evening reception footage

### Autumn (September–November)

The National Forest transforms into rich autumn tones, creating that moody, romantic atmosphere perfect for cinematic wedding films and dramatic photography. The contrast between the rustic barns and autumn landscape is stunning.

**Videography highlights:** Moody, cinematic colour palette, dramatic natural light, autumn leaves for romantic couple sequences, warm indoor atmosphere contrasting with autumn landscapes

### Winter (December–February)

Winter weddings at Hanbury Barns have a special magic. The barns are warm and inviting with roaring fires and candlelight, while outside, the National Forest can look stunning with frost or snow.

**Videography highlights:** Romantic candlelit atmosphere, roaring fires creating warmth, potential for snowy outdoor footage, intimate winter wedding films, dramatic winter light

## What Makes Hanbury Wedding Barn Special for Wedding Videographers & Photographers

- **Perfect flow:** The barn layout creates seamless transitions from ceremony to reception - no interrupting room changes that break up the day's narrative.
- **Natural light:** Bright, beautiful spaces throughout mean both photographers and videographers can work with gorgeous natural light all day.
- **Outdoor ceremony options:** The pavilion overlooking the lake provides stunning outdoor wedding ceremony backdrops for photography and videography.
- **The National Forest setting:** Surrounded by beautiful countryside, offering endless opportunities for couple portraits, drone footage, and landscape shots.
- **Rustic charm:** Exposed timber frames, red brick, open beams - the rustic barn aesthetic photographs and films beautifully without heavy decoration.
- **Exclusive use:** The venue is yours for the day, giving photographers and videographers the time and freedom to capture everything properly.
- **Dog-friendly:** Hanbury Barns welcomes dogs, which makes for wonderful photography and videography opportunities with couples' beloved pets.
- **Accommodation on-site:** Guest pods mean you can capture morning preparations and late-night celebrations without guests having to leave.

## Hanbury Barns and the Best Day Ever Venues Family

Hanbury Wedding Barn is part of the prestigious Best Day Ever Venues collection, alongside Foxtail Barns, The Ashes, Pendrell Hall, Mill Barns, and Whistle Barns. These Staffordshire and Midlands wedding venues share a commitment to exceptional service, beautiful barn spaces, and supporting wedding suppliers.

What I love about filming at Best Day Ever venues is the consistency. The teams understand wedding day timings, they coordinate brilliantly with photographers and videographers, and they give us the space and time to capture everything beautifully.

## Hanbury Barns and Staffordshire Wedding Venues

Working as a wedding videographer across Derbyshire, Staffordshire, and Nottinghamshire, I've filmed at countless barn wedding venues. Hanbury stands out because of its National Forest location, the outdoor ceremony pavilion overlooking the lake, and that perfect flow between ceremony, breakfast, and evening reception spaces.

It reminds me of venues like Foxtail Barns (with its iconic bridge and walled garden) and Grangefields in Derbyshire (part of Cripps & Co) - each offers that rustic barn charm combined with contemporary amenities that work brilliantly for wedding photography and videography.

## Why Hanbury Wedding Barn is Perfect for Cinematic Wedding Films

The combination of rustic barn architecture, natural light, outdoor ceremony options, and the National Forest setting creates endless opportunities for cinematic wedding videography. The venue layout tells a natural story - from getting ready in the dressing room, through the ceremony (either in the barn or by the lake), into the courtyard for drinks, the wedding breakfast, and finally the evening celebration.

As a wedding videographer, I can capture that complete narrative without artificial breaks or awkward transitions. The day flows naturally, and the film reflects that seamless progression.

## Capturing Your Hanbury Barns Wedding

Looking for a wedding videographer for your Hanbury Barns celebration, this Staffordshire barn wedding venue offers everything needed for stunning results. The combination of rustic charm, natural light, outdoor ceremony options, and the National Forest setting creates the perfect canvas for both cinematic wedding films.

From the emotional ceremony (whether in the elegant barn or by the lake) through to the evening celebrations in the party barn, every moment at Hanbury Barns is designed to be captured beautifully.
`;

const faqs = [
  {
    q: "Who is the best wedding videographer for Hanbury Wedding Barns?",
    a: "House of Tattersall has filmed at Hanbury Wedding Barns repeatedly, which means arriving already knowing how the ceremony barn sounds, where the light falls through the day and how the courtyard flows between the barns. Films start at \u00a32,000, Hanbury sits well inside the included 50 miles of travel from Denstone, and only 15 weddings are taken a year, every one filmed personally by Andy Tattersall.",
  },
  {
    q: "How much does a wedding videographer cost at Hanbury Wedding Barns?",
    a: "The Core package is \u00a32,000 and includes a 10+ minute cinematic feature film, and your ceremony and speeches in full as standalone films. The Complete Story package is \u00a32,800 and adds a second videographer, a 60 second social media trailer, a 4 to 6 minute highlight film and a 14 to 18 minute feature film, or \u00a32,550 with just Andy filming. Hanbury is inside the first 50 miles, so there is no travel charge.",
  },
  {
    q: "Is there a travel charge to Hanbury Wedding Barns?",
    a: "No. The first 50 miles of travel are included in the package price, and Hanbury Wedding Barns in the National Forest sits comfortably inside that from Denstone on the Staffordshire and Derbyshire border.",
  },
  {
    q: "Can you film an outdoor ceremony at Hanbury Wedding Barns?",
    a: "Yes. The outdoor ceremony pavilion overlooks the lake, and it films beautifully: the natural audio of the countryside, the breeze, the atmosphere of being outside. The ceremony barn works just as well when the weather turns, and the plan adapts on the day rather than depending on it.",
  },
  {
    q: "Do you use a drone at Hanbury Wedding Barns?",
    a: "Drone footage is included in both packages wherever venue permissions, the weather and flight regulations allow. The pavilion, the lake and the National Forest setting around Hanbury suit aerial footage particularly well, which is not true of every venue.",
  },
  {
    q: "What makes Hanbury Wedding Barns good for a wedding film?",
    a: "The flow, more than anything. There are no awkward room changes breaking up the story of the day, so a documentary-style film feels continuous rather than stitched together. Add to that the acoustics in the ceremony barn, which are some of the best of any venue filmed at, and natural light through the windows even on an overcast Staffordshire day.",
  },
  {
    q: "How soon will we get our Hanbury Wedding Barns film?",
    a: "Expect your teaser within 6 to 9 weeks of the wedding, with everything else following within a week of that. That is the expected turnaround rather than a guarantee. The editor is booked before the wedding rather than after it, which is what keeps it to weeks rather than months.",
  },
  {
    q: "How far in advance should we book for a Hanbury wedding?",
    a: "12 to 24 months ahead, especially for a peak summer Saturday. With a hard cap of 15 weddings a year, popular Hanbury dates tend to go early.",
  },
];

export default function HanburyPage() {
  return (
    <>
      <BreadcrumbSchema
        trail={[
          {
            name: "Staffordshire Wedding Films",
            path: "/staffordshire-wedding-videographer/",
          },
          {
            name: "Hanbury Wedding Barns",
            path: "/hanbury-wedding-barns-videographer/",
          },
        ]}
      />
      <VenuePageSchema
        venue="Hanbury Wedding Barns"
        locality="Hanbury"
        region="Staffordshire"
        url="https://www.houseoftattersall.com/hanbury-wedding-barns-videographer/"
        description="Cinematic, documentary-shot wedding videography at Hanbury Wedding Barns in the National Forest, Staffordshire, by House of Tattersall. Filmed at the venue repeatedly. Packages from \u00a32,000, with travel included."
      />
      <VideoSchema
        name="A wedding film at Hanbury Wedding Barns, Staffordshire"
        description="A cinematic wedding film by House of Tattersall, filmed at Hanbury Wedding Barns in the National Forest, Staffordshire."
        videoId={VIDEO_ID}
        thumbnail="/images/banner-staffordshire.jpg"
      />

      <PageBanner
        title="Hanbury Wedding Barns"
        eyebrow="Wedding Videographer, Staffordshire"
        image="/images/banner-staffordshire.jpg"
      />

      <div className="mx-auto max-w-3xl px-6 py-24">
        <p className="text-lg leading-relaxed text-[var(--ink-muted)]">
          House of Tattersall is a wedding videographer at Hanbury Wedding
          Barns in Staffordshire, having filmed at the venue repeatedly. Films
          are documentary-shot and cinematically edited, start at \u00a32,000, and
          include travel, as Hanbury sits well inside the first 50 miles. A
          maximum of 15 weddings are taken each year, every one filmed
          personally by Andy Tattersall from Denstone on the Staffordshire and
          Derbyshire border.
        </p>

        <p className="mt-10 rounded-lg border border-[var(--rule)] bg-[var(--khaki-wash)] px-6 py-4 text-[var(--ink-muted)]">
          Cinematic wedding films at Hanbury Wedding Barns from \u00a32,000, with
          your ceremony and speeches in full. The Complete Story package, which
          adds a second videographer and five films, is \u00a32,800, or \u00a32,550 with
          one videographer. The full breakdown is on the{" "}
          <Link
            href="/investment/"
            className="text-[var(--khaki)] underline underline-offset-4"
          >
            Investment page
          </Link>
          .
        </p>

        <div className="mt-10 text-center">
          <CtaButton>Enquire about your Hanbury date</CtaButton>
        </div>

        <div className="mt-20 border-t border-[var(--rule)] pt-14">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            A wedding film made at Hanbury Wedding Barns
          </h2>
          <div className="mt-10">
            <VideoEmbed
              id={VIDEO_ID}
              title="A wedding film at Hanbury Wedding Barns, Staffordshire"
            />
          </div>
        </div>

        <div className="mt-20 border-t border-[var(--rule)] pt-14">
          <Prose body={guide} />
        </div>

        <StyleExplainer county="Staffordshire" />

        <div className="mt-20 border-t border-[var(--rule)] pt-14">
          <h2 className="font-serif text-2xl text-[var(--khaki)]">
            Frequently asked questions, Hanbury Wedding Barns
          </h2>
          <div className="mt-8">
            <Faq items={faqs} />
          </div>
          <FaqSchema items={faqs} />
        </div>

        <p className="mt-16 text-sm leading-relaxed text-[var(--ink-faint)]">
          Marrying elsewhere in the county? There is more on{" "}
          <Link
            href="/staffordshire-wedding-videographer/"
            className="text-[var(--khaki)] underline underline-offset-4"
          >
            Staffordshire wedding films
          </Link>
          , including Foxtail Barns and The Ashes Barns.
        </p>
      </div>

      <AwardsStrip heading="Award-winning wedding films" />

      <GuidePrompt />

      <Testimonials
        heading="What couples married in Staffordshire said"
        venue="Staffordshire"
      />

      <CtaBand />
    </>
  );
}
