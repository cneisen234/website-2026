import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Flame } from '@/components/Flame';
import StartSection from '@/components/StartSection';
import { projects } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Portfolio | Kindling Digital',
  description:
    'Custom websites Kindling Digital has designed and built from scratch, from online ordering and checkout to event calendars and member directories.',
};

export default function Portfolio() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="wrap work">
        <h1 className="display">Our work</h1>
        <p className="lede">Every site is designed and built around how that business works.</p>
        <ul className="work-grid">
          {projects.map((p) => (
            <li key={p.id}>
              <Link href={`/portfolio/${p.id}`}>
                <Flame colors={p.colors} className="work-flame" />
                <div className="work-site">
                  <div className="mat work-desktop">
                    <Image src={p.image} alt="" fill sizes="(min-width: 768px) 600px, 92vw" quality={90} className="object-cover object-top" />
                  </div>
                  <div className="mat work-phone">
                    <Image src={p.feature} alt={p.featureAlt} fill sizes="(min-width: 768px) 290px, 24vw" quality={90} className="object-cover object-top" />
                  </div>
                </div>
                <h2>{p.name}</h2>
                <p>{p.about}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <StartSection title="Want something like this?">
        Tell us how your business runs. We&apos;ll work out what to build and give you an estimate before any work starts.
      </StartSection>
    </main>
  );
}
