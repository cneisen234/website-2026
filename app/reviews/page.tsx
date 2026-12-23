import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { burn, Flame, RisingFlame } from '@/components/Flame';
import StartSection from '@/components/StartSection';
import { kindlingColors, projects, type Project } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Reviews | Kindling Digital',
  description:
    'See what clients are saying about working with Kindling Digital on custom websites, software and ongoing support.',
};

// Word for word. `project` is the site we built for them (lib/work.ts), if we built one. The first is shown at the top.
type Review = { name: string; company: string; project?: string; rating: number; body: string };

const reviews: Review[] = [
  {
    name: 'Alix Parrish',
    company: 'Oscoda County Chamber of Commerce',
    project: 'oscoda-chamber',
    rating: 5,
    body:
      "We cannot say enough great things about Kindling Digital! The Chamber of Commerce for Oscoda County had been without a functioning website for quite some time, and Kindling Digital helped us take a HUGE step forward! They created a beautiful, modern, user-friendly website that not only represents our community but also helps us better support and promote our local businesses. We especially love that Kindling Digital is a new local business helping other local businesses succeed! We couldn't be happier with the results and would highly recommend them to anyone looking to create or refresh their website. Thank you, Kindling Digital, for bringing our vision to life!",
  },
  {
    name: 'Maelynn Watrous',
    company: 'Owner of Soady Poppers',
    project: 'soady-poppers',
    rating: 5,
    body:
      "We've had a great experience working with Kindling Digital on our business website! He is extremely knowledgeable and clearly knows his stuff when it comes to web design and development. He has taken the time to explain the process, answer our questions, and help bring our ideas for the site to life. We're especially excited about the functionality he's been able to build into it and are very happy with how everything is coming together. We're looking forward to continuing to work with him as our website grows!",
  },
  {
    name: 'Ashley Wojciechowski',
    company: 'Owner of Fitness Inspired Training',
    project: 'fitness-inspired',
    rating: 5,
    body:
      'Chris did an amazing job! He did everything in such a timely manner. The process was easy and smooth. Highly, highly recommend him!!!',
  },
  {
    name: 'Patrick Harder',
    company: 'Owner of Semper Fi Chimney Service',
    project: 'semper-fi',
    rating: 5,
    body: 'Chris did an awesome job.',
  },
  {
    name: 'Barb Bills',
    company: 'Tech Help Client',
    rating: 5,
    body:
      "Chris was professional and kind. He came to my home, which was nice, so I didn't have to release my computer. He was able to understand the issue I was having, dig behind the scenes to assess the situation and explain to me how to resolve it. To the novice it appeared as though my export of Google Photos to my hard drive was corrupted. Chris was able to explain what Google did and how I can now clean up the folders. I'd never have figured that out! I am not a small business, just a PC user who had a problem I couldn't sort out. Non-businesses can also benefit from Chris' skills.",
  },
];

const STAR = 'M12 2l2.9 6.26L21 9.27l-4.5 4.38 1.06 6.19L12 16.9l-5.56 2.94L7.5 13.65 3 9.27l6.1-1.01L12 2z';

/** The whole review, with its first sentence leading. */
function Words({ review }: { review: Review }) {
  // A one-sentence review is all lead.
  const end = review.body.search(/[.!?]\s/) + 1 || review.body.length;
  return (
    <figure>
      <blockquote>
        <strong>{review.body.slice(0, end)}</strong>
        {review.body.slice(end)}
      </blockquote>
      <figcaption>
        <svg viewBox={`0 0 ${review.rating * 24} 24`} role="img" aria-label={`${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }, (_, i) => (
            <path key={i} d={STAR} transform={`translate(${i * 24})`} />
          ))}
        </svg>
        {review.name}
        <span>{review.company}</span>
      </figcaption>
    </figure>
  );
}

const Site = ({ site, eager = false }: { site: Project; eager?: boolean }) => (
  <div className="work-site">
    <div className="mat work-desktop">
      <Image src={site.image} alt={`The ${site.name} website`} fill sizes="(min-width: 900px) 620px, 92vw" quality={90} loading={eager ? 'eager' : 'lazy'} className="object-cover object-top" />
    </div>
    <div className="mat work-phone">
      <Image src={site.feature} alt={site.featureAlt} fill sizes="(min-width: 900px) 290px, 24vw" quality={90} loading={eager ? 'eager' : 'lazy'} className="object-cover object-top" />
    </div>
  </div>
);

const siteOf = (review: Review) => projects.find((p) => p.id === review.project);

export default function Reviews() {
  const [first, ...rest] = reviews;
  const site = siteOf(first)!;
  return (
    <main id="main-content" tabIndex={-1} className="page say">
      <section className="say-hero" style={burn(site.colors)}>
        <div className="wrap say-top">
          <h1 className="display">What clients are saying</h1>
        </div>
        <div className="say-field">
          <div className="wrap say-field-grid">
            <Link href={`/portfolio/${site.id}`} className="say-first">
              <RisingFlame />
              <Site site={site} eager />
            </Link>
            <Words review={first} />
          </div>
        </div>
      </section>

      <section className="wrap say-list">
        {rest.map((r) => {
          const p = siteOf(r);
          return (
            <article key={r.name}>
              {p ? (
                <Link href={`/portfolio/${p.id}`} className="say-pic">
                  <Flame colors={p.colors} className="work-flame" />
                  <Site site={p} />
                </Link>
              ) : (
                <Flame colors={kindlingColors} className="say-flame" />
              )}
              <Words review={r} />
            </article>
          );
        })}
      </section>

      <StartSection title="Ready to be next?" button="Get in touch">
        Tell us about your business and we&apos;ll figure out how to help.
      </StartSection>
    </main>
  );
}
