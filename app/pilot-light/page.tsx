import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { burn, RisingFlame } from '@/components/Flame';
import PilotFlame from '@/components/PilotFlame';
import StartSection from '@/components/StartSection';
import { pilotColors } from '@/lib/work';

// Pilot Light is Kindling's sibling, the same but opposite, so its page flips the others: the top is night, the cream
// rises into it, and the flame and the pointed corners lean the other way.

export const metadata: Metadata = {
  title: 'Pilot Light — Your whole business, connected. Ask. Approve. Done. | Kindling Digital',
  description:
    'Pilot Light is built into the custom website Kindling makes for you, so your website, orders and customers run from one place. Ask Lena in plain words, tap Allow, and it’s live.',
};

// One conversation in the app, close up. `y` is the part of the screen shown.
const steps = [
  {
    title: 'Ask.',
    body: 'How are sales this month? Which orders are still open? Lena answers in plain words from your own website, orders and customers.',
    image: '/pilot-light/ask-lena.webp',
    alt: 'Lena answering how the month is going in the Pilot Light app',
    y: '0%',
  },
  {
    title: 'Approve.',
    body: 'Tell Lena what to change. She shows you exactly what changes, where it shows up and which customers it affects. Nothing happens until you tap Allow.',
    image: '/pilot-light/allow-card.webp',
    alt: 'A price change waiting for Allow or Deny in the Pilot Light app',
    y: '83.8%',
  },
  {
    title: 'Done.',
    body: 'Pilot Light verifies the change on your site afterward. If anything doesn’t match, it’s put back the way it was and you’re told in plain words.',
    image: '/pilot-light/verified.webp',
    alt: 'A change marked done and verified in the Pilot Light app',
    y: '48.9%',
  },
];

const notifications = [
  { title: 'New order', body: 'Morgan Ellis’s $24.78 order', when: 'now' },
  { title: 'A customer is waiting for you', body: 'Jamie Cole: “Do you have oat milk for the protein shakes?”', when: '2m ago' },
  { title: 'New review', body: '★★★★★ from Taylor Brooks: “Best smoothie in town.”', when: '18m ago' },
];

const included = [
  ['Pilot Light, set up for your business', 'A custom integration with your website and tools, and your invite to sign in'],
  ['Lena', 'Ask for anything in plain words, on your dashboard or the iPhone app'],
  ['Your choice of add‑ons', 'Pick from the add-ons below'],
  ['Your existing tools, connected', 'Keep what you already use and we’ll connect it to Pilot Light'],
  ['Updates & support', 'From Chris, who built it and already knows your business'],
  ['A custom website & full branding', 'Your domain, logo and brand packaging'],
];

const addOns = [
  ['E-commerce', 'Orders, products, discounts and payments, managed from Pilot Light.'],
  ['Google Workspace & email', 'Business email on your domain, set up for you, with Lena reading and answering your customers.'],
  ['Lena on your website', 'Lena answers your customers’ questions on your site, day and night.'],
  ['Reviews & reputation', 'Approve reviews and keep an eye on what customers are saying.'],
  ['Bookings & scheduling', 'Appointments and bookings, with reminders and your calendar kept in step.'],
  ['Events', 'Tickets, capacity, attendee lists and check-in for your events and classes.'],
  ['Google Business Profile', 'Your Google listing kept current with your hours, photos and updates.'],
  ['Smart Scanner', 'Snap a vendor invoice and Lena prices every item by your margins, flags what went up, and prints new shelf tags.'],
];

export default function PilotLightPage() {
  return (
    <main className="page pl" style={burn({ ...pilotColors, field: 'var(--warm-cream)' })}>
      <section className="pl-hero">
        <div className="wrap pl-hero-grid">
          <div className="pl-hero-words">
            <div className="home-pilot-name">
              <PilotFlame size={72} />
              <span>
                Pilot Light
                <small>by Kindling Digital</small>
              </span>
            </div>
            <h1 className="title">
              Your whole business, connected. <em>Ask. Approve. Done.</em>
            </h1>
            <p className="lede">
              Pilot Light is built into the custom website we make for you, so your website, orders, customers and tools run
              from one place. Ask Lena for anything in plain words, tap Allow, and it&apos;s live.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-pilot">Get Pilot Light</Link>
              <a href="#included" className="btn pl-btn-line">What&apos;s included</a>
            </div>
          </div>
          <div className="pl-stage">
            <RisingFlame className="rising-flame-pilot" />
            <div className="mat">
              <Image src="/pilot-light/allow-card-soady.webp" alt="Soady Poppers’ chat with Lena in the Pilot Light app" fill sizes="340px" quality={90} loading="eager" className="object-cover object-top" />
            </div>
            <RisingFlame className="rising-flame-pilot pl-edge" />
          </div>
        </div>
      </section>

      <section className="wrap pl-steps">
        {steps.map((s) => (
          <article key={s.title}>
            <div className="mat">
              <Image src={s.image} alt={s.alt} fill sizes="(min-width: 700px) 400px, 92vw" quality={90} className="object-cover" style={{ objectPosition: `50% ${s.y}` }} />
            </div>
            <h2 className="title">{s.title}</h2>
            <p>{s.body}</p>
          </article>
        ))}
      </section>

      <section className="pl-phone">
        <div className="wrap pl-phone-grid">
          <div>
            <h2 className="title">Never miss an order</h2>
            <p className="lede">
              Pilot Light comes with an iPhone app. New orders, waiting customers and fresh reviews arrive the moment they
              happen, and tapping one opens it right in your chat with Lena. Quiet hours keep your phone silent when you need a
              break.
            </p>
            <p className="pl-small">On Android? Pilot Light works in your phone&apos;s browser, with notifications by email.</p>
          </div>
          <ul className="pl-notes">
            {notifications.map((n) => (
              <li key={n.title}>
                <Image src="/pilot-light/app-icon.webp" alt="" width={48} height={48} sizes="48px" />
                <div>
                  <strong>{n.title}</strong>
                  <span>{n.body}</span>
                </div>
                <time>{n.when}</time>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pl-plan">
        <div className="mat">
          <Image src="/pilot-light/plan-ahead.webp" alt="A post scheduled for Monday at 7 AM in the Pilot Light app" fill sizes="(min-width: 700px) 480px, 92vw" quality={90} className="object-cover" style={{ objectPosition: '50% 74.3%' }} />
        </div>
        <div>
          <h2 className="title">Plan ahead</h2>
          <p className="lede">
            Schedule prices, promotions and posts for later. Lena suggests a good time, you adjust it with a tap, and it
            happens right on schedule, even while you&apos;re busy running the shop.
          </p>
        </div>
      </section>

      <section id="included" className="wrap pl-included">
        <div>
          <h2 className="title">What&apos;s included</h2>
          <p className="lede">We set it up from your own website, with what you sell, your prices and your rules. Then we invite you in and keep it running.</p>
        </div>
        <dl>
          {included.map(([name, note]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{note}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="pl-addons">
        <div className="wrap">
          <h2 className="title">Pick the <span className="whitespace-nowrap">add-ons</span> you need</h2>
          <p className="lede">
            Add-ons are what Pilot Light runs for you. Each one is priced separately and can be added at any time. Here are a
            few favorites.
          </p>
          <dl>
            {addOns.map(([name, note]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* A tease for Pilot Light's SaaS layer (lawn-care-app's plan.md): apps other businesses sign up for, each
          member with a Lena that knows only their business. The first app isn't named until it launches. */}
      <section className="wrap pl-soon">
        <div className="pl-soon-card">
          <div>
            <p className="pl-soon-label">Coming soon</p>
            <h2 className="title">Pilot Light for SaaS</h2>
          </div>
          <div>
            <p className="lede">
              Have an idea for an app other businesses would pay for? Pilot Light will soon run it: sign-ups, subscriptions,
              and Lena for every business that joins.
            </p>
            <Link href="/contact" className="link-arrow">Ask Chris about it</Link>
          </div>
        </div>
      </section>

      <StartSection title="Ready to light it up?" pilot>
        Tell Chris how your business runs, and he&apos;ll show you what it looks like run from one place.
      </StartSection>
    </main>
  );
}
