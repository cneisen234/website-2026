import Link from 'next/link';
import { burn, RisingFlame } from './Flame';
import StartSection from './StartSection';
import { kindlingColors } from '@/lib/work';

// The legal pages: their name above links to all three, then numbered sections (the text refers to them by number).

const pages = [
  { href: '/privacy', name: 'Privacy Policy' },
  { href: '/terms', name: 'Terms of Service' },
  { href: '/client-data-agreement', name: 'Client Data Agreement' },
];

export type LegalSection = {
  heading: string;
  /** Paragraphs; a list is an array of items. */
  body: (string | string[])[];
};

export default function LegalPage({ title, updated, intro, sections }: { title: string; updated: string; intro: string; sections: LegalSection[] }) {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      <section className="serve-hero faq-hero legal-hero" style={burn(kindlingColors)}>
        <div className="wrap serve-hero-top">
          <h1 className="display">{title}</h1>
        </div>
        <div className="serve-names">
          <div className="wrap serve-names-grid">
            <div className="serve-built">
              <RisingFlame />
            </div>
            <nav aria-label="Legal pages">
              <ul>
                {pages.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} aria-current={p.name === title ? 'page' : undefined}>{p.name}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      <div className="wrap legal">
        <div className="legal-intro">
          <p>Last updated {updated}</p>
          <p className="lede">{intro}</p>
        </div>
        {sections.map((s, i) => (
          <section key={s.heading}>
            <h2>{i + 1}. {s.heading}</h2>
            <div>
              {s.body.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j}>
                    {b.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : (
                  <p key={j}>{b}</p>
                ),
              )}
            </div>
          </section>
        ))}
      </div>

      <StartSection title="Questions about this page?" button="Get in touch">
        Email <a href="mailto:chris@kindlingdigital.org" className="link-arrow">chris@kindlingdigital.org</a>
      </StartSection>
    </main>
  );
}
