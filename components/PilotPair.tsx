import Image from 'next/image';

/** An electrician's website and Pilot Light on a phone, built as one: the same brand, services and prices. A made-up
 *  business, placed like the portfolio's sites but leaning the other way, as Pilot Light does. */
export default function PilotPair({ eager = false }: { eager?: boolean }) {
  const loading = eager ? 'eager' : 'lazy';
  return (
    <div className="work-site pilot-pair">
      <div className="mat work-desktop">
        <Image src="/pilot-light/electric-site.webp" alt="An electrician’s website, with their services and prices" fill sizes="(min-width: 1024px) 560px, 92vw" quality={90} loading={loading} className="object-cover object-top" />
      </div>
      <div className="mat work-phone">
        <Image src="/pilot-light/brand-electric.webp" alt="The same services and prices in the electrician’s Pilot Light app" fill sizes="(min-width: 1024px) 240px, 42vw" quality={90} loading={loading} className="object-cover object-top" />
      </div>
    </div>
  );
}
