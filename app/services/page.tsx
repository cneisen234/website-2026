import type { CSSProperties } from 'react';
import type { Metadata } from 'next';
import { integrations } from '@/lib/integrations';

export const metadata: Metadata = {
  title: 'Services | Kindling Digital',
  description:
    "Custom websites, online ordering, booking, software, integrations, tech help and Pilot Light, all built around your business.",
};

const pieces = [
  {
    id: 'website',
    num: '01',
    eyebrow: 'Websites',
    dark: false,
    accent: 'var(--ember-deep)',
    tint: 'rgba(194, 65, 12, 0.1)',
    heading: "Designed to look like your business.",
    body: "We start with what people already know you by, like your logo, your sign and your colors, and design the site from there. Don't have branding of your own? We'll help you with that as well and build around it. We take care of it all.",
    included: [
      'Custom design that matches your brand',
      'Logo, colors & fonts to match',
      'Fast, and works on any device',
      'Redesigns of an existing site',
      'Built so you can add to it later',
    ],
  },
  {
    id: 'sell-and-book',
    num: '02',
    eyebrow: 'Sell & Book',
    dark: true,
    accent: 'var(--honey-gold)',
    tint: 'rgba(240, 185, 73, 0.16)',
    heading: "Take orders and bookings your way.",
    body: "Your menu, your options and your schedule, right on your site. Customers order, pay and book on their own, day or night.",
    included: [
      'Online payments & checkout',
      'Online stores & ecommerce',
      'Booking & scheduling',
      'Contact & intake forms',
      'Reviews, galleries & newsletter signup',
    ],
  },
  {
    id: 'software',
    num: '03',
    eyebrow: 'Software & Automation',
    dark: false,
    accent: 'var(--ember-deep)',
    tint: 'rgba(194, 65, 12, 0.1)',
    heading: "Software for the way you work.",
    body: "When no app does quite what you need, we build one that does. It takes over the jobs you do by hand and works with the tools you already have.",
    included: [
      'Custom software & web applications',
      'Business automation',
      'Integrations between your tools',
      'Internal tools & dashboards',
    ],
  },
  {
    id: 'support',
    num: '04',
    eyebrow: 'Ongoing Support',
    dark: true,
    accent: 'var(--forest-green)',
    tint: 'rgba(95, 167, 119, 0.14)',
    heading: "A tech guy in your back pocket.",
    body: "We stick around once you're live. Chris keeps your site updated and helps with whatever else comes up, in person if you're local and remotely if you're not. You're calling someone who already knows your business.",
    included: [
      'Ongoing website updates',
      'Computer & tech troubleshooting',
      'Wi-Fi & networking',
      'Software setup & training',
      'Email & account help',
    ],
  },
  {
    id: 'pilot-light',
    num: '05',
    eyebrow: 'Pilot Light',
    dark: false,
    accent: '#c2410c',
    tint: 'rgba(251, 146, 60, 0.16)',
    heading: "Run it all from one place.",
    body: "Pilot Light connects your website, orders, customers and tools. Ask Lena for a change in plain words, tap Allow, and it's live.",
    included: [
      'Lena: ask for anything in plain words',
      'A dashboard & iPhone app',
      'Every change waits for your OK',
      'New orders straight to your phone',
      'Add-ons for orders, bookings, email & more',
      'Connects to tools you already use',
    ],
  },
  {
    id: 'integrations',
    num: '06',
    eyebrow: 'Integrations',
    dark: true,
    accent: 'var(--honey-gold)',
    tint: 'rgba(240, 185, 73, 0.16)',
    heading: "Keep the services you already use.",
    body: "We can connect your register, bookkeeping, newsletter or shipping to your website. If you have Pilot Light, we can connect the tools you already use to it, too.",
    included: integrations,
  },
];

const jumpLinks = [
  { label: 'Websites', href: '#website' },
  { label: 'Sell & Book', href: '#sell-and-book' },
  { label: 'Software', href: '#software' },
  { label: 'Support', href: '#support' },
  { label: 'Pilot Light', href: '#pilot-light' },
  { label: 'Integrations', href: '#integrations' },
];

export default function Services() {
  return (
    <main className="min-h-screen overflow-hidden" style={{ backgroundColor: 'var(--warm-cream)' }}>
      {/* Hero Section */}
      <section className="relative">
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full opacity-30 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, var(--ember-deep) 0%, transparent 70%)',
            transform: 'translate(20%, -30%)',
          }}
        />
        <div className="dot-texture absolute inset-0 opacity-[0.04] pointer-events-none" />

        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="grid md:grid-cols-12 items-center">
            <div className="md:col-span-7">

            <h1
              className="mb-8 fade-in-up stagger-1"
              style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-heading)' }}
            >
              <span className="block text-4xl md:text-6xl leading-[1.05]">Everything we</span>
              <span
                className="block italic text-6xl md:text-8xl leading-[0.95] mt-1"
                style={{ color: 'var(--ember-deep)' }}
              >
                <span className="relative inline-block">
                 can build
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    height="14"
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <path
                      className="draw-stroke"
                      pathLength={1}
                      d="M2 8 Q 75 2, 150 6 T 298 4"
                      stroke="var(--ember-deep)"
                      strokeWidth="3"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>

            <p
              className="text-lg md:text-xl max-w-lg fade-in-up stagger-2"
              style={{ color: 'var(--ash-gray)', lineHeight: '1.7' }}
            >
              Each of these is built around how your business runs. Start with the one you
              need now, and we&apos;ll be here when you need the next.
            </p>
          </div>
          <div className="md:col-span-5 w-full fade-in-up stagger-3">
          <div className="mt-8 md:mt-0 flex flex-wrap md:mb-10 md:flex-col gap-2 fade-in-up stagger-3">
            {jumpLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="badge md:ml-30 md:w-30 md:items-center justify-center font-rounded text-sm transition-transform hover:-translate-y-0.5"
                  style={{ border: '2px solid var(--charcoal)' }}
                >
                  {item.label}
                </a>
              ))}
                </div>
            </div>
        </div>
        </div>
      </section>

      {/* SERVICES */}
      {pieces.map((piece) => (
        <section
          key={piece.id}
          id={piece.id}
          className="py-20 md:py-32 relative overflow-hidden scroll-mt-20"
          style={{ backgroundColor: piece.dark ? 'var(--midnight)' : 'var(--warm-cream)' }}
        >
          <div
            className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
            style={{ background: `radial-gradient(circle, ${piece.accent} 0%, transparent 70%)` }}
          />

          <div className="container mx-auto px-4 relative">
            <div className="grid md:grid-cols-12 gap-12 items-start">
              <div className="md:col-span-5">
                <div className="md:sticky md:top-8">
                  <span
                    className="text-7xl md:text-8xl leading-none block mb-6"
                    style={{ color: piece.accent, opacity: 0.6, fontFamily: 'var(--font-heading)' }}
                  >
                    {piece.num}
                  </span>
                  <span
                    className={`badge badge-tilt mb-4 ${piece.dark ? 'badge-on-dark' : ''}`}
                    style={{ color: piece.accent, backgroundColor: piece.tint }}
                  >
                    <span className="badge-dot" />
                    {piece.eyebrow}
                  </span>
                  <h2
                    className="text-4xl md:text-5xl mb-6 leading-[1.05]"
                    style={{ color: piece.dark ? 'var(--bone)' : 'var(--charcoal)', fontFamily: 'var(--font-heading)' }}
                  >
                    {piece.heading}
                  </h2>
                  <p
                    className="text-lg"
                    style={{
                      color: piece.dark ? 'var(--bone)' : 'var(--ash-gray)',
                      opacity: piece.dark ? 0.75 : 1,
                      lineHeight: '1.7',
                    }}
                  >
                    {piece.body}
                  </p>
                </div>
              </div>

              <div className="md:col-span-7">
                <div
                  className={`card-fun ${piece.dark ? 'card-fun-dark' : ''} tilt-r p-8 md:p-10`}
                  style={{
                    backgroundColor: piece.dark ? 'rgba(255, 255, 255, 0.05)' : 'white',
                    ['--shadow-color' as string]: piece.accent,
                  } as CSSProperties}
                >
                  <div
                    className="font-rounded text-sm mb-6"
                    style={{ color: piece.accent, fontWeight: 500 }}
                  >
                    What&apos;s included
                  </div>
                  <ul className="space-y-4">
                    {piece.included.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span
                          className="mt-0.5 shrink-0 w-6 h-6 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: piece.tint }}
                        >
                          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                            <path
                              d="M3 8l3 3 7-7"
                              stroke={piece.accent}
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                        <span
                          style={{
                            color: piece.dark ? 'var(--bone)' : 'var(--charcoal)',
                            opacity: piece.dark ? 0.85 : 1,
                            lineHeight: '1.5',
                          }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA — CREAM */}
      <section className="py-20 md:py-32 relative" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full opacity-15 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--ember-deep) 0%, transparent 70%)', transform: 'translate(-50%, -50%)' }}
        />
        <div className="dot-texture absolute inset-0 opacity-[0.04] pointer-events-none" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <span className="badge badge-tilt mb-6">
              <span className="badge-dot" />
              Get Started
            </span>
            <h2 className="text-4xl md:text-6xl mb-8 leading-[1.05]" style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-heading)' }}>
              Not sure what you need? That&apos;s fine.
            </h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: 'var(--ash-gray)', lineHeight: '1.6' }}>
              Tell us how your business runs and what&apos;s slowing it down, and we&apos;ll tell
              you what we&apos;d build.
            </p>
            <a
              href="/contact"
              className="btn-fun group inline-flex items-center gap-2 px-10 py-5 text-lg"
              style={{ backgroundColor: 'var(--ember-deep)', color: 'var(--bone)' }}
            >
              Get in Touch
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform group-hover:translate-x-1">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
