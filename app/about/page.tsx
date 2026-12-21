import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { burn, RisingFlame } from '@/components/Flame';
import StartSection from '@/components/StartSection';
import { kindlingColors, projects } from '@/lib/work';

export const metadata: Metadata = {
  title: 'About | Kindling Digital',
  description:
    'Meet Chris, the software engineer behind Kindling Digital in Fairview, Michigan, building custom websites and software from scratch.',
};

const steps = [
  {
    title: 'We talk it through',
    body: "We start with a straightforward conversation about your business, what's getting in the way, and what you're trying to do.",
  },
  {
    title: 'We build a first draft',
    body: "For a website, you'll have a first version within a few days. For a bigger custom build, we scope it and map out the approach first. Either way, you get something real to react to early.",
  },
  {
    title: 'We make it yours',
    body: 'We go back and forth as often as you need, until it works and looks exactly the way you want.',
  },
];

const mio = projects.find((p) => p.id === 'mio-social')!;

export default function About() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="about-hero" style={burn(kindlingColors)}>
        <div className="wrap about-hero-top">
          <h1 className="display">Hi, I&apos;m Chris.</h1>
          <p className="lede">
            I&apos;ve spent over seven years as a software engineer, building websites, apps, and all kinds of custom tools. I
            design and build every site from scratch, along with the software behind it.
          </p>
        </div>
        <div className="about-field">
          <div className="wrap about-field-grid">
            <div className="about-photo">
              <RisingFlame />
              <Image src="/chris-cutout.webp" alt="Chris, who designs and builds at Kindling Digital" width={1200} height={1037} sizes="(min-width: 1024px) 540px, 340px" quality={90} loading="eager" />
            </div>
            <div className="about-more">
              <p className="lede">
                I&apos;m based in Fairview, Michigan, and I work with businesses wherever they are. Whatever the digital or tech
                problem, reach out. I&apos;m here to help.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap about-built">
        <div>
          <h2 className="title">Built around your business</h2>
          <p className="lede">
            Every business I work with is treated like a partner. We help define your brand and configure everything around
            it. If you have a brand already, we use it and build around your identity. We then build the tools that keep your
            business running.
          </p>
          <Link href="/portfolio" className="link-arrow">See our work</Link>
        </div>
        <div className="work-site">
          <div className="mat work-desktop">
            <Image src={mio.image} alt="The Mio Social website" fill sizes="(min-width: 900px) 660px, 92vw" quality={90} className="object-cover object-top" />
          </div>
          <div className="mat work-phone">
            <Image src={mio.feature} alt={mio.featureAlt} fill sizes="(min-width: 900px) 290px, 24vw" quality={90} className="object-cover object-top" />
          </div>
        </div>
      </section>

      <section className="wrap about-steps">
        <h2 className="title">What working with us is like</h2>
        <ol>
          {steps.map((s, i) => (
            <li key={s.title}>
              <span aria-hidden="true">{i + 1}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <StartSection title="Come say hi." button="Get in touch">
        If any of this sounds like your kind of thing, reach out. We&apos;re here to help.
      </StartSection>
    </main>
  );
}
