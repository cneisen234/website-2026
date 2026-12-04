import Link from 'next/link';
import { footerColumns } from '@/lib/nav';
import Wordmark from './Wordmark';

const legal = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Client Data Agreement', href: '/client-data-agreement' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="site-footer-grid">
          <div>
            <Link href="/" className="inline-block"><Wordmark className="text-[2.2rem] lg:text-[2.6rem]" /></Link>
            <p className="site-footer-contact">
              <a href="mailto:chris@kindlingdigital.org">chris@kindlingdigital.org</a>
              <a href="tel:+17014294837">(701) 429-4837</a>
            </p>
          </div>

          {/* The header's links, by category (Pilot Light's navigation convention) */}
          {[...footerColumns, { title: 'Get in touch', links: [{ label: 'Contact', href: '/contact' }] }].map((column) => (
            <div key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="site-footer-end">
          <p>© {new Date().getFullYear()} Kindling Digital. All rights reserved.</p>
          <p>Based in Fairview, Michigan. Working with businesses anywhere.</p>
          <ul>
            {legal.map((link) => (
              <li key={link.href}><Link href={link.href}>{link.label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
