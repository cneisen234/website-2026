import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { burn, RisingFlame } from '@/components/Flame';
import PilotFlame from '@/components/PilotFlame';
import StartSection from '@/components/StartSection';
import { integrations } from '@/lib/integrations';
import { kindlingColors, pilotColors, projects } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Services | Kindling Digital',
  description:
    'Custom websites, online ordering, booking, software, integrations, tech help and Pilot Light, all built around your business.',
};

const services = [
  { id: 'websites', name: 'Websites' },
  { id: 'sell-and-book', name: 'Sell & book' },
  { id: 'software', name: 'Software' },
  { id: 'integrations', name: 'Integrations' },
  { id: 'support', name: 'Support' },
  { id: 'pilot-light', name: 'Pilot Light' },
];

const client = (id: string) => projects.find((p) => p.id === id)!;
const soady = client('soady-poppers');
const chamber = client('oscoda-chamber');
const fitness = client('fitness-inspired');
const mio = client('mio-social');
const megans = client('megans-sourdough');
const semperFi = client('semper-fi');

const List = ({ items }: { items: string[] }) => (
  <ul className="serve-list">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default function Services() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="serve-hero" style={burn(kindlingColors)}>
        <div className="wrap serve-hero-top">
          <h1 className="display">Everything we can build</h1>
          <p className="lede">
            Each of these is built around how your business runs. Start with the one you need now, and we&apos;ll be here
            when you need the next.
          </p>
        </div>
        <div className="serve-names">
          <div className="wrap serve-names-grid">
            <div className="serve-built">
              <RisingFlame />
              {[chamber, soady, fitness].map((p) => (
                <div key={p.id} className="mat">
                  <Image src={p.feature} alt={p.featureAlt} fill sizes="(min-width: 1024px) 230px, 34vw" quality={90} loading="eager" className="object-cover object-top" />
                </div>
              ))}
            </div>
            <nav aria-label="Services">
              <ul>
                {services.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.name}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <section id="websites" className="serve serve-sites">
        <div className="wrap serve-grid">
          <div>
            <h2 className="title">Websites</h2>
            <p className="lede">
              Designed to look like your business. We start with what people already know you by, like your logo, your sign
              and your colors, and design the site from there. Don&apos;t have branding of your own? We&apos;ll help you with
              that as well and build around it.
            </p>
            <List
              items={[
                'Custom design that matches your brand',
                'Logo, colors & fonts to match',
                'Fast, and works on any device',
                'Redesigns of an existing site',
                'Built so you can add to it later',
              ]}
            />
            <Link href="/portfolio" className="link-arrow">See our work</Link>
          </div>
          <div className="serve-phones">
            {/* Semper Fi had no branding of its own, so its site shows the branding we make */}
            {[soady, chamber, mio, semperFi].map((p) => (
              <div key={p.id} className="mat">
                <Image src={p.phone} alt={`The ${p.name} website on a phone`} fill sizes="(min-width: 1024px) 300px, 45vw" quality={90} className="object-cover object-top" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="sell-and-book" className="serve serve-sell" style={burn(megans.colors)}>
        <div className="wrap serve-grid">
          <div>
            <h2 className="title">Sell &amp; book</h2>
            <p className="lede">
              Take orders and bookings your way. Your menu, your options and your schedule, right on your site. Customers
              order, pay and book on their own, day or night.
            </p>
            <List
              items={[
                'Online payments & checkout',
                'Online stores & ecommerce',
                'Booking & scheduling',
                'Contact & intake forms',
                'Reviews, galleries & newsletter signup',
              ]}
            />
          </div>
          <div className="serve-order">
            <RisingFlame />
            <div className="mat">
              <Image src="/work/megans-bread.webp" alt="Choosing bread on the Megan’s Sourdough website" fill sizes="(min-width: 1024px) 560px, 92vw" quality={90} className="object-cover object-top" />
            </div>
            <div className="mat serve-order-phone">
              <Image src={megans.feature} alt={megans.featureAlt} fill sizes="(min-width: 1024px) 170px, 28vw" quality={90} className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <section className="serve">
        <div className="wrap serve-grid">
          <div id="software">
            <h2 className="title">Software</h2>
            <p className="lede">
              When no app does quite what you need, we build one that does. It takes over the jobs you do by hand and works
              with the tools you already have.
            </p>
            <List
              items={[
                'Custom software & web applications',
                'Business automation',
                'Integrations between your tools',
                'Internal tools & dashboards',
              ]}
            />
          </div>
          <div id="integrations">
            <h2 className="title">Integrations</h2>
            <p className="lede">
              Keep the services you already use. We can connect your register, bookkeeping, newsletter or shipping to your
              website, and to Pilot Light if you have it.
            </p>
            <List items={integrations} />
          </div>
        </div>
      </section>

      <section id="support" className="serve serve-support">
        <div className="wrap serve-grid">
          <div>
            <h2 className="title">Support</h2>
            <p className="lede">
              Chris keeps your site updated and helps with whatever else comes up, in person if you&apos;re local and
              remotely if you&apos;re not. You&apos;re calling someone who already knows your business.
            </p>
            <List
              items={[
                'Ongoing website updates',
                'Computer & tech troubleshooting',
                'Wi-Fi & networking',
                'Software setup & training',
                'Email & account help',
              ]}
            />
          </div>
          <div className="mat serve-chris">
            <Image src="/chris.webp" alt="Chris, who designs and builds at Kindling Digital" fill sizes="(min-width: 1024px) 520px, 92vw" quality={90} className="object-cover" />
          </div>
        </div>
      </section>

      <section id="pilot-light" className="serve serve-pilot" style={burn(pilotColors)}>
        <div className="wrap serve-grid">
          <div>
            <div className="home-pilot-name">
              <PilotFlame size={72} />
              <h2>
                Pilot Light
                <small>by Kindling Digital</small>
              </h2>
            </div>
            <p className="lede">
              Your whole business, run from one place: orders, customers, bookings, payments and your website, set up for
              your business.
            </p>
            <List
              items={[
                'A dashboard & iPhone app in your brand',
                'Orders, bookings, invoices & customers',
                'Add-ons switched on as you grow',
                'Notifications the moment something happens',
                'Connects to tools you already use',
                'Lena, who answers and prepares changes for your OK',
              ]}
            />
            <Link href="/pilot-light" className="btn btn-pilot">Discover Pilot Light</Link>
          </div>
          <div className="serve-pilot-phone">
            <RisingFlame className="rising-flame-pilot" />
            <div className="mat">
              <Image src="/pilot-light/today.webp" alt="The Today screen in the Pilot Light app, with new orders waiting" fill sizes="320px" quality={90} className="object-cover object-top" />
            </div>
          </div>
        </div>
      </section>

      <StartSection title="Not sure what you need? That’s fine.">
        Tell us how your business runs and what&apos;s slowing it down, and we&apos;ll tell you what we&apos;d build.
      </StartSection>
    </main>
  );
}
