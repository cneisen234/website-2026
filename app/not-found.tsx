import type { Metadata } from 'next';
import Link from 'next/link';
import { burn, RisingFlame } from '@/components/Flame';
import { kindlingColors } from '@/lib/work';

export const metadata: Metadata = { title: 'Page not found | Kindling Digital' };

/** Any address that doesn't exist. The flame is the 0 in 404, rising out of the footer. */
export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="page lost" style={burn(kindlingColors)}>
      <div className="wrap lost-grid">
        <div>
          <h1 className="title">Page not found</h1>
          <div className="btn-row">
            <Link href="/" className="btn btn-ember">Go to the home page</Link>
            <Link href="/contact" className="btn btn-line">Contact us</Link>
          </div>
        </div>
        <div className="lost-404" aria-hidden="true">
          <span>4</span>
          <span>4</span>
          <RisingFlame />
        </div>
      </div>
    </main>
  );
}
