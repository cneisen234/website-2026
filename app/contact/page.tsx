import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '@/components/ContactForm';
import { burn, RisingFlame } from '@/components/Flame';
import { kindlingColors } from '@/lib/work';

export const metadata: Metadata = {
  title: 'Contact | Kindling Digital',
  description:
    "Tell Chris about your business and get an estimate made for your project. Email, call or text and hear back within 24 hours.",
};

// No prices appear anywhere on the site: every project gets its own estimate (Chris, 2026-12-04).
const steps = ['Chris replies within 24 hours', 'We talk about your business', 'You get your estimate'];

export default function Contact() {
  return (
    <main id="main-content" tabIndex={-1} className="page">
      {/* The flame is unlit until the form is filled in */}
      <section className="reach" style={burn(kindlingColors)}>
        <div className="wrap reach-grid">
          <div>
            <h1 className="title">Let’s talk</h1>
            <p className="lede">Every project gets its own estimate.</p>
          </div>
          <div className="reach-card">
            <ContactForm />
          </div>
        </div>
        <div className="reach-field">
          <div className="wrap">
            <div className="reach-flame">
              <RisingFlame className="rising-flame-unlit" />
            </div>
            <h2 className="title">What happens next</h2>
            <ol>
              {steps.map((s, i) => (
                <li key={s}>
                  <span aria-hidden="true">{i + 1}</span>
                  <h3>{s}</h3>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="wrap direct">
        <h2 className="title">Or reach us directly</h2>
        <dl>
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:chris@kindlingdigital.org">chris@kindlingdigital.org</a></dd>
          </div>
          <div>
            <dt>Call or text</dt>
            <dd><a href="tel:+17014294837">(701) 429-4837</a></dd>
          </div>
          <div>
            <dt>Meet</dt>
            <dd>In person or by video call</dd>
          </div>
          <div>
            <dt>Questions?</dt>
            <dd><Link href="/faq">See the FAQ</Link></dd>
          </div>
        </dl>
      </section>
    </main>
  );
}
