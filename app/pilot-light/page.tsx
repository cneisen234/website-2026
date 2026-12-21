import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { burn, RisingFlame } from '@/components/Flame';
import PilotFlame from '@/components/PilotFlame';
import StartSection from '@/components/StartSection';
import { pilotColors } from '@/lib/work';

// Pilot Light is Kindling's sibling, the same but opposite, so its page flips the others: the top is night, the cream
// rises into it, and the flame and the pointed corners lean the other way.
//
// What it is (pilot-light/plan.md): the system a business runs from, set up around its own website and data and worn in
// its own brand. Lena is one part of it. Screens are from Pilot Light itself (2026-12-14): the Fuel & Flex demo, and
// other businesses' looks under made-up names so no client's dashboard is shown.

export const metadata: Metadata = {
  title: 'Pilot Light — Your whole business, run from one place | Kindling Digital',
  description:
    'Orders, customers, bookings, payments and your website, all managed from one dashboard and iPhone app set up for your business. Built by Kindling Digital.',
};

// Lena never writes (plan.md, "AI edits"): she proposes, the owner's Allow runs it, and every change is verified and
// shown on Activity with where it shows up.
const control: [string, string][] = [
  ['Nothing changes without your OK', 'Lena can’t change anything on her own. You press Allow, or it doesn’t happen.'],
  ['See exactly what changes', 'Before and after, and everywhere it shows up: your dashboard, your website, Lena.'],
  ['Checked after it runs', 'Every change is verified and kept in your Activity.'],
];

// The three places an owner spends their day. `y` is the part of the screen shown.
const parts = [
  {
    title: 'Today',
    body: 'What needs you, with the button to handle it.',
    image: '/pilot-light/today.webp',
    alt: 'New orders and reviews waiting on the Today screen in Pilot Light',
    y: '62%',
  },
  {
    title: 'Manage',
    body: 'Every order, product and setting, changed right where you see it.',
    image: '/pilot-light/orders.webp',
    alt: 'A list of orders with their status in Pilot Light',
    y: '22%',
  },
  {
    title: 'Add-ons',
    body: 'Switch on what your business needs, when it needs it.',
    image: '/pilot-light/addons.webp',
    alt: 'Add-ons switched on in Pilot Light',
    y: '100%',
  },
];

// The same Pilot Light in four businesses' looks.
const looks = [
  { kind: 'An electrician', image: '/pilot-light/brand-electric.webp', alt: 'An electrician’s services and prices in Pilot Light, in navy and yellow' },
  { kind: 'A soda shop', image: '/pilot-light/brand-soda.webp', alt: 'A soda shop’s store in Pilot Light, in its pink and cream' },
  { kind: 'A bakery', image: '/pilot-light/brand-bakery.webp', alt: 'A bakery’s orders in Pilot Light, in its sage and cream' },
  { kind: 'A personal trainer', image: '/pilot-light/brand-training.webp', alt: 'A personal trainer’s plans in Pilot Light, in sky blue' },
];

const notifications = [
  { title: 'New order', body: 'Morgan Ellis’s $24.78 order', when: 'now' },
  { title: 'New quote request', body: 'Panel upgrade from Dana Whitfield', when: '4m ago' },
  { title: 'A customer is waiting for you', body: 'Jamie Cole: “Are you open on Sunday?”', when: '9m ago' },
  { title: 'New review', body: '★★★★★ from Taylor Brooks: “Fast, friendly and fair.”', when: '18m ago' },
];

// The five add-ons most businesses ask for (lib/addons/catalog.ts in Pilot Light), then the rest.
const featured = [
  ['E-commerce', 'Online orders, products, discounts, gift cards and plans for sale, with Square or Stripe payments and refunds.'],
  ['Bookings & Scheduling', 'Your services and prices, recurring visits, and every job from scheduled to done, with its checklist, photos and time.'],
  ['Invoicing', 'Invoices for your customers, their payments, and reminders for unpaid balances.'],
  ['Leads & Forms', 'Quote and inquiry requests from your website, each one followed from new to quoted.'],
  ['Customer Email', 'Lena reads your business email and drafts replies to customers for you to approve. Runs on Google Workspace, which we can set up.'],
];

const moreAddOns = [
  'Reviews & Reputation',
  'Customers & Loyalty',
  'Estimates',
  'Blog & site edits',
  'Lena on your website',
  'Back Office',
  'Smart Scanner',
  'Route',
  'Weather',
  'Team Accounts',
  'Insights & Reporting',
  'Shipping',
  'Events',
  'Rentals',
  'Client Portal',
  'Live Delivery Tracking',
  'Multi-Location',
  'Directory & Listings',
  'Text Notifications',
  'Lena Texting',
  'Lena Voice',
  'Multilingual Lena',
  'Social Media',
  'Marketing',
  'Accounting',
  'Documents & E-signatures',
];

const included = [
  ['Pilot Light, set up for your business', 'Built from your own website, with what you sell, your prices and your rules'],
  ['A custom website & full branding', 'Your domain, logo and brand packaging'],
  ['Your existing tools, connected', 'Keep what you already use and we’ll connect it to Pilot Light'],
  ['Lena', 'Ask for anything, on your dashboard or the iPhone app'],
  ['Updates & support', 'From Chris, who built it and already knows your business'],
];

export default function PilotLightPage() {
  return (
    <main id="main-content" tabIndex={-1} className="page pl" style={burn({ ...pilotColors, field: 'var(--warm-cream)' })}>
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
              Your whole business, <em>run from one place.</em>
            </h1>
            <p className="lede">
              Orders, customers, bookings, payments and your website, all managed from one dashboard and iPhone app set
              up for your business.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-pilot">Get Pilot Light</Link>
              <a href="#add-ons" className="btn pl-btn-line">See the add-ons</a>
            </div>
          </div>
          <div className="pl-stage">
            <RisingFlame className="rising-flame-pilot" />
            <div className="mat">
              <Image src="/pilot-light/today.webp" alt="The Today screen in Pilot Light, with new orders waiting" fill sizes="(min-width: 1024px) 300px, 210px" quality={90} loading="eager" className="object-cover object-top" />
            </div>
            <RisingFlame className="rising-flame-pilot pl-edge" />
          </div>
        </div>
      </section>

      <section className="wrap pl-steps">
        {parts.map((p) => (
          <article key={p.title}>
            <div className="mat">
              <Image src={p.image} alt={p.alt} fill sizes="(min-width: 700px) 400px, 92vw" quality={90} className="object-cover" style={{ objectPosition: `50% ${p.y}` }} />
            </div>
            <h2 className="title">{p.title}</h2>
            <p>{p.body}</p>
          </article>
        ))}
      </section>

      <section className="pl-looks">
        <div className="wrap">
          <div className="pl-looks-words">
            <h2 className="title">Built around your business</h2>
            <p className="lede">Your colors, your fonts, your products. We set it up from your own website.</p>
          </div>
          <ul>
            {looks.map((l) => (
              <li key={l.kind}>
                <div className="mat">
                  <Image src={l.image} alt={l.alt} fill sizes="(min-width: 900px) 280px, 45vw" quality={90} className="object-cover object-top" />
                </div>
                <p>{l.kind}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pl-phone">
        <div className="wrap pl-phone-grid">
          <div>
            <h2 className="title">Know the moment it happens</h2>
            <p className="lede">Orders, bookings, quote requests, reviews and customers waiting on you, sent straight to your iPhone.</p>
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
          <Image src="/pilot-light/lena-allow.webp" alt="Lena’s chat in the Pilot Light app, with a post she drafted waiting for Allow or Deny" fill sizes="(min-width: 700px) 380px, 92vw" quality={90} className="object-cover object-top" />
        </div>
        <div>
          <h2 className="title">Ask. Approve. Done.</h2>
          <p className="lede">Ask Lena anything about your business. She prepares the change. You decide.</p>
          <dl>
            {control.map(([name, note]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="add-ons" className="pl-addons">
        <div className="wrap">
          <h2 className="title">Pick the <span className="whitespace-nowrap">add-ons</span> you need</h2>
          <p className="lede">Each one is priced separately and can be added at any time.</p>
          <dl>
            {featured.map(([name, note]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{note}</dd>
              </div>
            ))}
          </dl>
          <h3 className="pl-more-title">And more</h3>
          <ul className="pl-more">
            {moreAddOns.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="included" className="wrap pl-included">
        <div>
          <h2 className="title">What&apos;s included</h2>
          <p className="lede">We set it up, invite you in and keep it running.</p>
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
