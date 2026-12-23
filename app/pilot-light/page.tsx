import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import AskLena from '@/components/AskLena';
import { burn, RisingFlame } from '@/components/Flame';
import PilotFlame from '@/components/PilotFlame';
import PilotPair from '@/components/PilotPair';
import StartSection from '@/components/StartSection';
import { pilotColors } from '@/lib/work';

// Pilot Light is Kindling's sibling, the same but opposite, so its page flips the others: the top is night, the cream
// rises into it, and the flame and the pointed corners lean the other way.
//
// The story (Chris, 2026-12-22): a business's website, orders, schedule and payments don't know about each other, and
// Pilot Light ties them together, because Kindling builds it and the website as one, around that business. Lena and the
// dashboard are how it's used, never the headline. How far it reaches depends on the add-ons a business has on, so the
// examples name them.
//
// Pictures: Pilot Light's own screens (2026-12-14) under made-up names, so no client's dashboard is shown, and others
// reworked from them (2026-12-22): the electrician's website, jobs, quote and chat.

export const metadata: Metadata = {
  title: 'Pilot Light — Your whole business, working together | Kindling Digital',
  description:
    'Pilot Light connects your website, orders, bookings, customers and payments, and it’s built specifically around your business, just like your website. By Kindling Digital.',
};

// Where one price change lands (pilot-light/plan.md, Checkpoint 7): the website and Lena read the same price, a new
// quote starts from it (lib/addons/estimates), and one already sent keeps its own.
const lands = [
  {
    title: 'Your website',
    body: 'The new price is up right away.',
    kind: 'Included',
    image: '/pilot-light/price-site.webp',
    alt: 'The electrician’s website, with a service call at $99',
  },
  {
    title: 'Your quotes',
    body: 'New ones start at $99. The ones you’ve sent keep their price.',
    kind: 'Estimates add-on',
    image: '/pilot-light/price-quote.webp',
    alt: 'A new quote for a customer, with the service call at $99',
  },
  {
    title: 'Lena',
    body: 'Your AI assistant tells the next customer who asks.',
    kind: 'Lena on your website add-on',
    image: '/pilot-light/price-lena.webp',
    alt: 'A customer asks how much a service call is, and Lena answers that it’s $99',
  },
];

// Lena never writes (plan.md, "AI edits"): she proposes, the owner's Allow runs it, and every change is verified and
// shown on Activity with where it shows up.
const control: [string, string][] = [
  ['Nothing changes without your OK', 'Lena can’t change anything on her own. You press Allow, or it doesn’t happen.'],
  ['See exactly what changes', 'Before and after, and everywhere it shows up: your dashboard, your website, Lena.'],
  ['Checked after it runs', 'Every change is verified and kept in your Activity.'],
];

// One job from quote to paid, then a question. Each is a rule Pilot Light runs, in its own notification's words where it
// sends one: bookings/rules.ts (quote approved), invoicing/rules.ts (finished work; paid once its payments cover it),
// lena/customer-tools.ts (hours). `uses` is what works together on it.
const handles = [
  { when: 'A customer approves your quote', uses: 'Estimates + Bookings & Scheduling', title: 'Quote approved', body: 'Dana Whitfield approved and signed the quote. Ready to schedule.' },
  { when: 'You finish the job', uses: 'Bookings & Scheduling + Invoicing', title: 'An invoice is ready', body: 'Invoice 1042 is ready for you to review and send.' },
  { when: 'They pay the invoice', uses: 'Invoicing + Square', title: 'Invoice paid', body: 'Dana paid with Square, and invoice 1042 is marked paid.' },
  { when: '“Are you open Sunday?”', uses: 'Lena on your website', title: 'Lena answers from your hours', body: '“We’re closed Sunday, and open Monday at 8 AM.”' },
];

// The same Pilot Light, built around four businesses.
const looks = [
  { kind: 'An electrician', does: 'Services, quotes and jobs', image: '/pilot-light/electric-jobs.webp', alt: 'An electrician’s jobs in Pilot Light, from quote sent to invoiced, in navy and yellow' },
  { kind: 'A soda shop', does: 'A build-your-own drink menu', image: '/pilot-light/brand-soda.webp', alt: 'A soda shop’s store in Pilot Light, in its pink and cream' },
  { kind: 'A bakery', does: 'Orders for pickup and delivery', image: '/pilot-light/brand-bakery.webp', alt: 'A bakery’s orders in Pilot Light, in its sage and cream' },
  { kind: 'A personal trainer', does: 'Training plans for sale', image: '/pilot-light/brand-training.webp', alt: 'A personal trainer’s plans in Pilot Light, in sky blue' },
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
  ['Pilot Light, built around your business', 'Made with your website, from what you sell, your prices and your rules'],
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
              Your whole business, <em>working together.</em>
            </h1>
            <p className="lede">
              Pilot Light connects your website, orders, bookings, customers and payments. And just like your website, it&apos;s
              built specifically around your business.
            </p>
            <div className="btn-row">
              <Link href="/contact" className="btn btn-pilot">Get Pilot Light</Link>
              <a href="#add-ons" className="btn pl-btn-line">See the add-ons</a>
            </div>
          </div>
          <div className="pl-stage">
            <RisingFlame className="rising-flame-pilot" />
            <PilotPair eager />
            <RisingFlame className="rising-flame-pilot pl-edge" />
          </div>
        </div>
      </section>

      <section className="wrap pl-once">
        <h2 className="title">Change it once</h2>
        <p className="lede">
          Raise your service call to $99 in Pilot Light, and these change with it. Your hours, products and services work the
          same way.
        </p>
        <div className="pl-map">
          <div className="pl-map-from">
            <div className="mat">
              <Image src="/pilot-light/price-app.webp" alt="An electrician’s services in Pilot Light, with a service call now $99" fill sizes="(min-width: 900px) 440px, 92vw" quality={90} className="object-cover object-top" />
            </div>
          </div>
          <ul>
            {lands.map((l) => (
              <li key={l.title}>
                <div>
                  <h3>{l.title}</h3>
                  <p>{l.body}</p>
                  <p className="pl-kind">{l.kind}</p>
                </div>
                <div className="mat">
                  <Image src={l.image} alt={l.alt} fill sizes="(min-width: 900px) 320px, 80vw" quality={90} className="object-cover object-top" />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap pl-ask">
        <h2 className="title">Ask. Approve. Done.</h2>
        <p className="lede">
          Or just tell Lena, your AI assistant, what happened. She lines up every change, and you press Allow.
        </p>
        <AskLena>
          <dl>
            {control.map(([name, note]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{note}</dd>
              </div>
            ))}
          </dl>
          <p className="lede">
            The more add-ons you switch on, the more one request takes care of.{' '}
            <a href="#add-ons" className="link-arrow">See the add-ons</a>
          </p>
        </AskLena>
      </section>

      <section className="pl-handles">
        <div className="wrap">
          <h2 className="title">What it takes care of</h2>
          <p className="lede">When one thing happens, the next one&apos;s already handled.</p>
          <dl>
            {handles.map((h) => (
              <div key={h.when}>
                <dt>
                  <span>
                    {h.when}
                    <small>{h.uses}</small>
                  </span>
                </dt>
                <dd>
                  <Image src="/pilot-light/app-icon.webp" alt="" width={48} height={48} sizes="48px" />
                  <span>
                    <strong>{h.title}</strong>
                    {h.body}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="pl-small">
            When something needs you, it comes straight to your iPhone. Android isn&apos;t supported right now, but it could be
            in the future.
          </p>
        </div>
      </section>

      <section className="pl-looks">
        <div className="wrap">
          <div className="pl-looks-words">
            <h2 className="title">Built around your business, just like your website</h2>
            <p className="lede">
              We build the two together, so they run on the same prices, products, hours and customers. Already use Square,
              Stripe or Google Workspace? We connect those too.
            </p>
          </div>
          <ul>
            {looks.map((l) => (
              <li key={l.kind}>
                <div className="mat">
                  <Image src={l.image} alt={l.alt} fill sizes="(min-width: 900px) 280px, 45vw" quality={90} className="object-cover object-top" />
                </div>
                <p>
                  <strong>{l.kind}</strong>
                  {l.does}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="add-ons" className="pl-addons">
        <div className="wrap">
          <h2 className="title">Pick the <span className="whitespace-nowrap">add-ons</span> you need</h2>
          <p className="lede">They all work together. Each one is priced separately and can be added at any time.</p>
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
          <p className="lede">We build it, invite you in and keep it running.</p>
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
        Tell Chris how your business runs, and he&apos;ll show you how it would all work together.
      </StartSection>
    </main>
  );
}
