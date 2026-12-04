import Image from 'next/image';
import Link from 'next/link';
import { burn, Flame, RisingFlame } from '@/components/Flame';
import HomeHero from '@/components/HomeHero';
import PilotFlame from '@/components/PilotFlame';
import PresentationVideo from '@/components/PresentationVideo';
import StartSection from '@/components/StartSection';
import { kindlingColors, pilotColors, projects } from '@/lib/work';

// Word for word from each client's review (app/reviews/page.tsx).
const quotes = [
  {
    project: 'oscoda-chamber',
    words: 'They created a beautiful, modern, user-friendly website that not only represents our community but also helps us better support and promote our local businesses.',
    name: 'Alix Parrish',
    company: 'Oscoda County Chamber of Commerce',
  },
  {
    project: 'soady-poppers',
    words: 'He has taken the time to explain the process, answer our questions, and help bring our ideas for the site to life.',
    name: 'Maelynn Watrous',
    company: 'Soady Poppers',
  },
  {
    project: 'fitness-inspired',
    words: 'The process was easy and smooth. Highly, highly recommend him!!!',
    name: 'Ashley Wojciechowski',
    company: 'Fitness Inspired Training',
  },
];

const colorsOf = (id: string) => projects.find((p) => p.id === id)?.colors ?? kindlingColors;

export default function Home() {
  return (
    <main className="page">
      <HomeHero />

      <section className="home-do">
        <div className="wrap home-do-grid">
          <h2 className="title">What we do for you</h2>
          <article className="home-do-site">
            <div className="mat">
              <Image src="/work/megans-fox.webp" alt="The Megan’s Sourdough logo, with a fox curled around its name" fill sizes="(min-width: 768px) 480px, 92vw" quality={90} className="object-cover" />
            </div>
            <h3>Your website</h3>
            <p>Designed from scratch to look like your business, with your logo, colors and fonts.</p>
          </article>
          <article className="home-do-orders">
            <div className="mat">
              <Image src="/work/megans-bread.webp" alt="Ordering bread on the Megan’s Sourdough website" fill sizes="(min-width: 768px) 680px, 92vw" quality={90} className="object-cover object-top" />
            </div>
            <h3>Orders &amp; bookings</h3>
            <p>Customers order, pay and book right on your site, set up the way you already sell.</p>
          </article>
          <article className="home-do-software">
            <div className="mat home-do-app" style={burn(colorsOf('soady-poppers'))}>
              <Image src="/pilot-light/allow-card-soady.webp" alt="A change to Soady Poppers waiting for the owner’s OK in the Pilot Light app" width={720} height={1468} sizes="300px" quality={90} />
            </div>
            <h3>Software &amp; automation</h3>
            <p>Custom tools that take over the work you do by hand and connect the ones you already use.</p>
            <Link href="/services" className="link-arrow">See everything we can do</Link>
          </article>
        </div>
      </section>

      <section className="home-pilot" style={burn(pilotColors)}>
        <div className="wrap home-pilot-grid">
          <div>
            <div className="home-pilot-name">
              <PilotFlame size={72} />
              <span>
                Pilot Light
                <small>by Kindling Digital</small>
              </span>
            </div>
            <h2 className="title">
              Your whole business, connected. <em>Ask. Approve. Done.</em>
            </h2>
            <p className="lede">
              Pilot Light is the software we build into your website, so your orders, customers and tools run from one
              place. Ask Lena for anything in plain words, tap Allow, and it&apos;s live.
            </p>
            <Link href="/pilot-light" className="btn btn-pilot">Discover Pilot Light</Link>
          </div>
          <div className="home-pilot-video">
            <RisingFlame className="rising-flame-pilot" />
            <PresentationVideo
              src="/pilot-light/promo.mp4"
              poster="/pilot-light/promo-poster.webp"
              title="Pilot Light promo"
              aspectRatio="1080 / 1620"
              labelAt="top"
              sizes="(min-width: 768px) 340px, 80vw"
              label={
                <>
                  <PilotFlame size={14} />
                  Pilot Light · 2 min
                </>
              }
            />
          </div>
        </div>
      </section>

      <section className="about-hero home-chris" style={burn(kindlingColors)}>
        <div className="wrap about-hero-top">
          <h2 className="title">Here to help with anything tech.</h2>
        </div>
        <div className="about-field">
          <div className="wrap about-field-grid">
            <div className="about-photo">
              <RisingFlame />
              <Image src="/chris-cutout.webp" alt="Chris, who designs and builds at Kindling Digital" width={1200} height={1037} sizes="(min-width: 1024px) 540px, 340px" quality={90} />
            </div>
            <div className="about-more">
              <p className="lede">
                A lot of clients start with a website and come back when they need something more: online payments, a
                booking system, a tool to save them time, a hand with the computer at the shop.
              </p>
              <Link href="/about" className="link-arrow">Meet Chris</Link>
            </div>
          </div>
        </div>
        <div className="wrap home-quotes">
          {quotes.map((q) => (
            <figure key={q.name}>
              <Flame colors={colorsOf(q.project)} />
              <blockquote>{q.words}</blockquote>
              <figcaption>
                {q.name}
                <span>{q.company}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <StartSection title="Tell us how your business runs.">
        We&apos;ll work out what to build and give you an estimate before any work starts.
      </StartSection>
    </main>
  );
}
