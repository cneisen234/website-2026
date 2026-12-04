import type { ReactNode } from 'react';
import Link from 'next/link';
import { burn, RisingFlame } from './Flame';
import { kindlingColors, pilotColors } from '@/lib/work';

/** How a page ends, joined to the footer: an unlit flame, theirs, that the button lights. `pilot` makes it Pilot Light's. */
export default function StartSection({ title, children, button = 'Get an estimate', pilot = false }: { title: string; children: ReactNode; button?: string; pilot?: boolean }) {
  return (
    <section className="start" style={burn(pilot ? pilotColors : kindlingColors)}>
      <div className="wrap start-grid">
        <div>
          <h2 className="title">{title}</h2>
          <p className="lede">{children}</p>
          <Link href="/contact" className={`btn ${pilot ? 'btn-pilot' : 'btn-ember'}`}>{button}</Link>
        </div>
        <div className="start-flame">
          <RisingFlame className={`rising-flame-unlit ${pilot ? 'rising-flame-pilot' : ''}`} />
        </div>
      </div>
    </section>
  );
}
