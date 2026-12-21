'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { burn, Flame, RisingFlame } from './Flame';
import { kindlingColors, projects as all } from '@/lib/work';

const projects = all.slice(0, 6);

const CATCH_MS = 1500; // Kindling's own flame burns alone first
const NEXT_MS = 5500;

/**
 * The flame burns Kindling red, then in each client's colors as their site comes up, moving to the next on a timer.
 * Picking a name shows that one and stops the timer (WCAG 2.2.2: moving content can be stopped). The timer also
 * waits while the pointer or keyboard focus is on the names, so nothing changes under someone reading it.
 */
export default function HomeHero() {
  // -1 is Kindling's own flame, before a client's site comes up.
  const [shown, setShown] = useState(-1);
  const [picked, setPicked] = useState(false);
  const [holding, setHolding] = useState(false);

  useEffect(() => {
    if (picked || holding) return;
    // Visitors who ask for less motion get the first site, and choose the rest themselves.
    if (shown >= 0 && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setTimeout(() => setShown((shown + 1) % projects.length), shown < 0 ? CATCH_MS : NEXT_MS);
    return () => clearTimeout(timer);
  }, [shown, picked, holding]);

  const current = projects[Math.max(shown, 0)];

  return (
    <section className="home-hero" style={burn(shown < 0 ? kindlingColors : current.colors)}>
      <div className="wrap home-hero-top">
        <h1 className="display">
          Custom digital solutions for <span className="home-hero-yours">your business.</span>
        </h1>
        <p className="lede">We get to know your business, design and build the technology around it, and stay with you after it&apos;s live.</p>
        <div className="btn-row">
          <Link href="/contact" className="btn home-hero-btn">Tell us what you need</Link>
          <Link href="/portfolio" className="btn btn-line">See our work</Link>
        </div>
      </div>

      <div className="home-hero-field">
        <div className="wrap home-hero-grid">
          <div
            className="home-hero-names"
            onMouseEnter={() => setHolding(true)}
            onMouseLeave={() => setHolding(false)}
            onFocus={() => setHolding(true)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHolding(false); }}
          >
            <ul>
              {projects.map((p, i) => (
                <li key={p.id}>
                  <button type="button" aria-pressed={i === shown} onClick={() => { setShown(i); setPicked(true); }}>
                    <span><Flame colors={p.colors} /></span>
                    {p.name}
                  </button>
                </li>
              ))}
            </ul>
            <p>{current.about}</p>
            <a href={current.href} target="_blank" rel="noopener noreferrer" className="link-arrow">
              Visit {current.name}
            </a>
          </div>

          <div className="home-hero-stage">
            <RisingFlame />
            <div className="home-hero-site" data-up={shown >= 0}>
              <div className="mat home-hero-desktop">
                {projects.map((p, i) => (
                  <Image
                    key={p.id}
                    src={p.image}
                    alt={i === shown ? `The ${p.name} website` : ''}
                    aria-hidden={i !== shown}
                    fill
                    sizes="(min-width: 1024px) 720px, 92vw"
                    quality={90}
                    loading="eager"
                    className="object-cover object-top"
                    style={{ opacity: i === Math.max(shown, 0) ? 1 : 0 }}
                  />
                ))}
              </div>
              <div className="mat home-hero-phone">
                {projects.map((p, i) => (
                  <Image
                    key={p.id}
                    src={p.phone}
                    alt=""
                    fill
                    sizes="170px"
                    quality={90}
                    loading="eager"
                    className="object-cover object-top"
                    style={{ opacity: i === Math.max(shown, 0) ? 1 : 0 }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
