import type { CSSProperties } from 'react';
import Image from 'next/image';
import PilotFlame from '@/components/PilotFlame';
import PresentationVideo from '@/components/PresentationVideo';

const capabilities = [
  {
    title: 'Your website',
    accent: 'var(--ember-deep)',
    tint: 'rgba(194, 65, 12, 0.1)',
    body: 'Designed from scratch to look like your business, with your logo, colors and fonts.',
    items: ['Custom websites', 'Website redesigns', 'Branding & logo', 'Custom domains'],
  },
  {
    title: 'Orders & bookings',
    accent: 'var(--forest-green)',
    tint: 'rgba(95, 167, 119, 0.14)',
    body: 'Customers order, pay and book right on your site, set up the way you already sell.',
    items: ['Online payments', 'Ecommerce', 'Booking & scheduling', 'Contact & intake forms'],
  },
  {
    title: 'Software & automation',
    accent: 'var(--honey-gold)',
    tint: 'rgba(240, 185, 73, 0.16)',
    body: 'Custom tools that take over the work you do by hand and connect the ones you already use.',
    items: ['Custom software', 'Web applications', 'Business automation', 'Integrations'],
  },
  {
    title: 'Tech support',
    accent: 'var(--ember-orange)',
    tint: 'rgba(234, 88, 12, 0.12)',
    body: 'Chris keeps it all running, in person if you’re local and remotely if you’re not.',
    items: ['Website updates', 'Troubleshooting', 'Software setup & training', 'Wi-Fi & networking'],
  },
];

const work = [
  {
    name: 'Soady Poppers',
    about: 'Customers build their own soda online, step by step, priced as they go.',
    image: '/soadypopperdesktop.webp',
    width: 1703,
    height: 853,
    shadow: 'rgba(214, 106, 60, 0.85)',
    tilt: '1.5deg',
    href: 'https://www.soadypoppers.com/',
  },
  {
    name: 'Fitness Inspired',
    about: 'Ashley sells her training plans online and runs the business from one dashboard.',
    image: '/fitnessinspireddesktop.webp',
    width: 1675,
    height: 934,
    shadow: 'rgba(240, 185, 73, 0.85)',
    tilt: '-1deg',
    href: 'https://www.fitnessinspiredpersonaltraining.com/',
  },
  {
    name: 'Oscoda County Chamber',
    about: 'Events, a member directory and a county guide, designed around the Chamber’s seal.',
    image: '/oscodachamber-desktop.webp',
    width: 1720,
    height: 892,
    shadow: 'rgba(95, 167, 119, 0.8)',
    tilt: '1.5deg',
    href: 'https://oscodacountychamber.com/',
  },
];

export default function Home() {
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
        <div
          className="absolute bottom-0 left-0 w-[420px] h-[420px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{
            background: 'radial-gradient(circle, var(--honey-gold) 0%, transparent 70%)',
            transform: 'translate(-25%, 30%)',
          }}
        />
        <div className="dot-texture absolute inset-0 opacity-[0.04] pointer-events-none" />

        <svg className="absolute top-24 right-[10%] hidden lg:block pointer-events-none" width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2l2.2 6.2L20 10l-5.8 1.8L12 18l-2.2-6.2L4 10l5.8-1.8L12 2z" fill="var(--honey-gold)" />
        </svg>

        <div className="container mx-auto px-4 py-20 md:py-28 relative">
          <div className="grid md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-7">
              <h1
                className="mb-6 fade-in-up stagger-1"
                style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-heading)', fontWeight: 600 }}
              >
                <span className="block text-[2.4rem] md:text-5xl lg:text-6xl leading-[1.05]">
                  Websites and software built around
                </span>
                <span
                  className="block italic text-[2.4rem] md:text-5xl lg:text-6xl leading-[1.05] mt-1"
                  style={{ color: 'var(--ember-deep)' }}
                >
                  <span className="relative inline-block">
                    your business.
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
                className="text-lg md:text-xl max-w-xl mb-8 fade-in-up stagger-2"
                style={{ color: 'var(--ash-gray)', lineHeight: '1.7' }}
              >
                We get to know your business, design and build the technology around it, and
                stay with you after it&apos;s live.
              </p>

              <div className="flex flex-wrap items-center gap-4 fade-in-up stagger-3">
                <a
                  href="/contact"
                  className="btn-fun group inline-flex items-center justify-center gap-2 px-8 py-4 text-lg"
                  style={{ backgroundColor: 'var(--ember-deep)', color: 'var(--bone)' }}
                >
                  Tell Us What You Need
                  <svg
                    width="20" height="20" viewBox="0 0 20 20" fill="none"
                    className="transition-transform group-hover:translate-x-1"
                  >
                    <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <a
                  href="/portfolio"
                  className="btn-fun inline-flex items-center justify-center px-8 py-4 text-lg"
                  style={{ backgroundColor: 'var(--paper)', color: 'var(--charcoal)' }}
                >
                  See Our Work
                </a>
              </div>

              <p className="mt-5 text-sm fade-in-up stagger-4" style={{ color: 'var(--stone)' }}>
                Built by hand for businesses like <strong style={{ color: 'var(--ember-deep)' }}>Soady Poppers</strong> and{' '}
                <strong style={{ color: 'var(--ember-deep)' }}>Fitness Inspired Training</strong>.
              </p>
            </div>

            {/* Snapshot of a recent build */}
            <div className="md:col-span-5 w-full fade-in-up stagger-3">
              <div className="relative mx-auto max-w-md pb-16 sm:pb-12">
                <div
                  className="rounded-2xl overflow-hidden bg-white"
                  style={{
                    border: '2px solid var(--charcoal)',
                    boxShadow: '10px 12px 0 rgba(214, 106, 60, 0.85)',
                    transform: 'rotate(-1.5deg)',
                  }}
                >
                  <div className="flex items-center gap-2 px-4 py-3" style={{ backgroundColor: '#ece7db' }}>
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#d98b6a' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#e8c069' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#9cb5a3' }} />
                  </div>
                  <Image
                    src="/soadypopperdesktop.webp"
                    alt="A recent custom website built by Kindling Digital"
                    width={1703}
                    height={853}
                    sizes="(min-width: 768px) 448px, 92vw"
                    className="w-full h-auto"
                    priority
                  />
                </div>
                <div
                  className="absolute right-0 bottom-0 w-[28%] rounded-[1.4rem] p-1.5"
                  style={{ backgroundColor: '#1c2128', boxShadow: '0 0 0 2px #2b313a, 8px 10px 0 rgba(240, 185, 73, 0.9)', transform: 'rotate(3deg)' }}
                >
                  <div className="overflow-hidden rounded-[1.25rem]" style={{ backgroundColor: '#f5f6ef' }}>
                    <Image
                      src="/pilot-light/allow-card-soady.webp"
                      alt="Soady Poppers run from the Pilot Light app, with a change waiting for Allow"
                      width={720}
                      height={1468}
                      sizes="(min-width: 768px) 126px, 26vw"
                      quality={90}
                      className="block h-auto w-full"
                      priority
                    />
                  </div>
                </div>
                <span
                  className="absolute bottom-6 -left-3 badge badge-tilt"
                  style={{ backgroundColor: 'white', border: '2px solid var(--charcoal)', color: 'var(--ember-deep)' }}
                >
                  <span className="badge-dot" />
                  Featured build
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pilot Light — DARK, ORANGE GLOW */}
      <section className="py-20 md:py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--midnight)' }}>
        <div
          className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full opacity-35 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, #fb923c 0%, transparent 65%)', transform: 'translate(25%, -30%)' }}
        />
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-12 gap-12 items-center max-w-6xl">
            <div className="md:col-span-7">
              <div className="flex items-center gap-3 mb-8">
                <PilotFlame size={40} />
                <div>
                  <div className="text-2xl leading-none" style={{ color: 'var(--bone)', fontFamily: 'var(--font-heading)' }}>
                    Pilot Light
                  </div>
                  <div className="mt-1.5 text-[11px] font-medium uppercase" style={{ color: 'var(--bone)', opacity: 0.6, letterSpacing: '0.3em' }}>
                    by Kindling Digital
                  </div>
                </div>
              </div>
              <h2 className="text-4xl md:text-6xl mb-6 leading-[1.05]" style={{ color: 'var(--bone)', fontFamily: 'var(--font-heading)' }}>
                Your whole business, connected.{' '}
                <em className="italic" style={{ color: '#fb923c' }}>
                  Ask. Approve. Done.
                </em>
              </h2>
              <p className="text-lg mb-8 max-w-xl" style={{ color: 'var(--bone)', opacity: 0.78, lineHeight: '1.7' }}>
                Pilot Light is the software we build into your website, so your orders, customers and tools run from one
                place. Ask Lena for anything in plain words, tap Allow, and it&apos;s live.
              </p>
              <ul className="grid sm:grid-cols-2 gap-3 mb-10 max-w-xl">
                {['Everything connected, nothing entered twice', 'Routine work handled automatically', 'Nothing changes until you tap Allow', 'Updates & support'].map((item) => (
                  <li key={item} className="flex items-start gap-2.5" style={{ color: 'var(--bone)' }}>
                    <svg width="18" height="18" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0">
                      <path d="M3 8l3 3 7-7" stroke="#fb923c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span style={{ opacity: 0.85 }}>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                href="/pilot-light"
                className="btn-fun btn-fun-dark group inline-flex items-center gap-2 px-8 py-4 text-lg"
                style={{ backgroundColor: '#fb923c', color: 'var(--midnight)' }}
              >
                Discover Pilot Light
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform group-hover:translate-x-1">
                  <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div className="md:col-span-5">
              <div className="mx-auto w-[72%] max-w-[300px]">
                <PresentationVideo
                  src="/pilot-light/promo.mp4"
                  poster="/pilot-light/promo-poster.webp"
                  title="Pilot Light promo"
                  aspectRatio="1080 / 1620"
                  labelAt="top"
                  sizes="(min-width: 768px) 300px, 72vw"
                  label={
                    <>
                      <PilotFlame size={14} />
                      Pilot Light · 2 min
                    </>
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we can build — CREAM */}
      <section className="py-20 md:py-32 relative" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div
          className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--ember-deep) 0%, transparent 70%)' }}
        />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mb-16">
            <h2 className="text-4xl md:text-6xl leading-[1.05] mb-6" style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-heading)' }}>
              What we do for you
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-x-8 gap-y-10 max-w-6xl tilt-alt">
            {capabilities.map((cap) => (
              <div
                key={cap.title}
                className="card-fun group p-8 md:p-10"
                style={{ backgroundColor: 'white', ['--shadow-color' as string]: cap.accent } as CSSProperties}
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 group-hover:-rotate-12"
                    style={{ backgroundColor: cap.tint }}
                  >
                    <span className="w-4 h-4 rounded-full" style={{ backgroundColor: cap.accent }} />
                  </div>
                  <h3 className="text-2xl md:text-3xl" style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-heading)' }}>
                    {cap.title}
                  </h3>
                </div>
                <p className="mb-6" style={{ color: 'var(--ash-gray)', lineHeight: '1.7' }}>{cap.body}</p>
                <div className="flex flex-wrap gap-2">
                  {cap.items.map((item) => (
                    <span
                      key={item}
                      className="text-sm px-3 py-1.5 rounded-full"
                      style={{ backgroundColor: cap.tint, color: 'var(--ash-gray)' }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <a href="/services" className="group inline-flex items-center gap-2 font-medium text-lg transition-all" style={{ color: 'var(--ember-deep)' }}>
              See everything we can do
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform group-hover:translate-x-1">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

        </div>
      </section>

      {/* The work — DARK */}
      <section className="py-20 md:py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--midnight)' }}>
        <div
          className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full opacity-25 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--ember-orange) 0%, transparent 70%)', transform: 'translate(-30%, -30%)' }}
        />

        <div className="container mx-auto px-4 relative">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
            <div className="max-w-2xl">
              <h2
                className="text-4xl md:text-6xl mb-6 leading-[1.05]"
                style={{ color: 'var(--bone)', fontFamily: 'var(--font-heading)' }}
              >
                No two businesses run the same way.
              </h2>
              <p className="text-lg" style={{ color: 'var(--bone)', opacity: 0.75, lineHeight: '1.7' }}>
                We got to know each of these, then designed and built their site from scratch.
              </p>
            </div>

            <a
              href="/portfolio"
              className="btn-fun btn-fun-dark group inline-flex items-center gap-2 px-8 py-4 text-lg shrink-0 self-start md:self-auto"
              style={{ backgroundColor: 'var(--ember-orange)', color: 'var(--midnight)' }}
            >
              See the full portfolio
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="transition-transform group-hover:translate-x-1">
                <path d="M4 10h12m0 0l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-10 lg:gap-12">
            {work.map((project) => (
              <a
                key={project.name}
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div
                  className="rounded-2xl overflow-hidden bg-white transition-transform duration-300 group-hover:-translate-y-1"
                  style={{
                    border: '2px solid var(--charcoal)',
                    boxShadow: `10px 12px 0 ${project.shadow}`,
                    transform: `rotate(${project.tilt})`,
                  }}
                >
                  <div className="flex items-center gap-2 px-4 py-3" style={{ backgroundColor: '#ece7db' }}>
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#d98b6a' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#e8c069' }} />
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: '#9cb5a3' }} />
                  </div>
                  <Image
                    src={project.image}
                    alt={`The ${project.name} website built by Kindling Digital`}
                    width={project.width}
                    height={project.height}
                    sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="w-full h-auto"
                  />
                </div>
                <div className="mt-6">
                  <div className="flex items-center gap-2">
                    <h3 className="text-2xl" style={{ color: 'var(--bone)', fontFamily: 'var(--font-heading)' }}>
                      {project.name}
                    </h3>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: 'var(--ember-orange)' }}>
                      <path d="M7 17L17 7M17 7H8M17 7V16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-sm mt-1" style={{ color: 'var(--bone)', opacity: 0.55 }}>
                    {project.about}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Ongoing partner — CREAM */}
      <section className="py-20 md:py-32 relative" style={{ backgroundColor: 'var(--warm-cream)' }}>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl">
            <h2 className="text-4xl md:text-6xl mb-6 leading-[1.05] text-balance" style={{ color: 'var(--charcoal)', fontFamily: 'var(--font-heading)' }}>
              The tech guy in your back pocket.
            </h2>
            <p className="text-lg md:text-xl" style={{ color: 'var(--ash-gray)', lineHeight: '1.7' }}>
              A lot of clients start with a website and come back when they need something more: online payments, a
              booking system, a tool to save them time, a hand with the computer at the shop. We already know your
              business, and we&apos;re here for whatever comes next.
            </p>
          </div>
        </div>
      </section>

      {/* Estimate — DARK */}
      <section className="py-20 md:py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--midnight)' }}>
        <div
          className="absolute top-1/2 left-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
          style={{ background: 'radial-gradient(circle, var(--ember-orange) 0%, transparent 70%)', transform: 'translate(-50%, -50%)' }}
        />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-5xl md:text-7xl mb-8 leading-[1.05] text-balance" style={{ color: 'var(--bone)', fontFamily: 'var(--font-heading)' }}>
              Tell us how your business runs.
            </h2>
            <p className="text-xl mb-12 max-w-2xl mx-auto" style={{ color: 'var(--bone)', opacity: 0.75, lineHeight: '1.6' }}>
              We&apos;ll work out what to build and give you an estimate before any work starts.
            </p>
            <a
              href="/contact"
              className="btn-fun btn-fun-dark group inline-flex items-center gap-2 px-10 py-5 text-lg"
              style={{ backgroundColor: 'var(--ember-orange)', color: 'var(--midnight)' }}
            >
              Get an Estimate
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
