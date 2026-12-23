'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { Cormorant_Garamond, Nunito_Sans } from 'next/font/google';

// Lena at work for a made-up bakery: the owner asks, presses Allow on her card, and the line runs to everything it updated.
// It only ever shows the finished result, so nothing has to be pressed for it to make sense (Chris, 2026-12-22). All of it
// is what one card really does (pilot-light/lib/pipeline): a product edited, its payment refunded in Square, then the
// customer emailed, in that order; her words and the card's are the iPhone app's (mobile/src/chat).
//
// A price change isn't the example here because it doesn't reach a Square register; a refund is made in Square itself.

const heading = Cormorant_Garamond({ subsets: ['latin'], weight: '700', variable: '--bakery-heading', preload: false });
const body = Nunito_Sans({ subsets: ['latin'], variable: '--bakery-body', preload: false });

const Mini = ({ title, side, children }: { title: string; side?: ReactNode; children: ReactNode }) => (
  <>
    <p className="ask-mini-bar">
      {title}
      {side}
    </p>
    <div className="ask-mini-in">{children}</div>
  </>
);

// Where one Allow lands: an add-on each, and the bakery's own Square account.
const places: { name: string; kind: 'Add-on' | 'Connected'; body: string; look: string; mini: ReactNode }[] = [
  {
    name: 'E-commerce',
    kind: 'Add-on',
    body: 'Cinnamon rolls show as sold out on your website.',
    look: 'ask-shop',
    mini: (
      <Mini title="Wild Rye Sourdough">
        <span>
          <b>Cinnamon rolls</b>
          Half dozen · $18
        </span>
        <span className="ask-sold-out">Sold out</span>
      </Mini>
    ),
  },
  {
    name: 'Square',
    kind: 'Connected',
    body: 'Morgan’s $18.00 goes back to their card.',
    look: 'ask-square',
    mini: (
      <Mini title="Square">
        <span>
          <b>Morgan Ellis</b>
          Visa ending in 4417
        </span>
        <span className="ask-right">
          <b>$18.00</b>
          Refunded
        </span>
      </Mini>
    ),
  },
  {
    name: 'Customer Email',
    kind: 'Add-on',
    body: 'Morgan gets an email from your business.',
    look: 'ask-mail',
    mini: (
      <Mini title="To: Morgan Ellis" side={<b>Sent</b>}>
        <span>
          <b>We’re out of cinnamon rolls</b>
          Hi Morgan, we sold out today, so your $18.00 is on its way back.
        </span>
      </Mini>
    ),
  },
  {
    name: 'Lena on your website',
    kind: 'Add-on',
    body: 'The next customer who asks gets the right answer.',
    look: 'ask-chat',
    mini: (
      <>
        <p className="ask-you">Any cinnamon rolls left?</p>
        <p className="ask-lena">We’re sold out today.</p>
      </>
    ),
  },
];

/** How long the illustration takes to come in, in ms (its timings are in globals.css). */
const PLAYS_FOR = 1950;

/** `children` is what follows the illustration, and comes in once it's done. */
export default function AskLena({ children }: { children: ReactNode }) {
  const map = useRef<HTMLDivElement>(null);
  const after = useRef<HTMLDivElement>(null);

  // The first time it's seen, the question, her answer, the card and each update come in one after another, then what
  // follows them (or whenever that's scrolled to, if later). Without JavaScript, with less motion asked for, or when it's
  // scrolled up to from below, it's simply all there.
  useEffect(() => {
    const picture = map.current;
    const rest = after.current;
    if (!picture || !rest) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || picture.getBoundingClientRect().top < innerHeight) return;

    let done = 0; // when the illustration is all in
    const playWhenSeen = (el: HTMLElement, margin: string, wait: () => number) => {
      el.dataset.play = 'false';
      const seen = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((e) => e.isIntersecting);
          if (!entry) return;
          seen.disconnect();
          if (entry.boundingClientRect.top < 0) {
            delete el.dataset.play;
          } else {
            el.style.setProperty('--wait', `${wait()}ms`);
            el.dataset.play = 'true';
          }
        },
        { rootMargin: `0px 0px ${margin} 0px` },
      );
      seen.observe(el);
      return seen;
    };
    const watching = [
      playWhenSeen(picture, '-35%', () => {
        done = performance.now() + PLAYS_FOR;
        return 0;
      }),
      playWhenSeen(rest, '-8%', () => {
        // Both seen at the same moment: the illustration is only just starting.
        if (picture.dataset.play === 'false' && picture.getBoundingClientRect().top >= 0) return PLAYS_FOR;
        return Math.max(0, done - performance.now());
      }),
    ];
    return () => watching.forEach((seen) => seen.disconnect());
  }, []);

  return (
    <>
      <div ref={map} className={`pl-map pl-ask-map ${heading.variable} ${body.variable}`}>
        <div className="pl-map-from">
          <div className="mat ask-app" role="group" aria-label="Asking Lena">
            <p className="ask-head">
              <span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1.1-4.4A8 8 0 1 1 21 12z" />
                </svg>
              </span>
              <strong>Lena</strong>
              Wild Rye Sourdough
            </p>
            <div className="ask-log">
              <p className="ask-you" style={{ '--i': 0 } as CSSProperties}>
                <span className="sr-only">You: </span>
                We’re out of cinnamon rolls. Mark them sold out, refund Morgan’s order and let them know.
              </p>
              <p className="ask-lena" style={{ '--i': 1 } as CSSProperties}>
                <span className="sr-only">Lena: </span>
                Here’s everything that changes. It’s waiting for your OK below.
              </p>
              <div className="ask-card" style={{ '--i': 2 } as CSSProperties}>
                <p className="ask-card-title">Mark Cinnamon Rolls sold out, refund $18.00 and email Morgan. Allow?</p>
                <dl>
                  <div>
                    <dt>Cinnamon Rolls</dt>
                    <dd>Sold out</dd>
                  </div>
                  <div>
                    <dt>Square refund</dt>
                    <dd>$18.00</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>Morgan Ellis</dd>
                  </div>
                </dl>
                <p className="ask-checks">✓ Passes all 7 checks that apply</p>
                <p className="ask-done">
                  <span className="ask-allow">
                    <span className="sr-only">You pressed </span>
                    Allow
                  </span>
                  ✓ Done and verified
                </p>
              </div>
            </div>
          </div>
        </div>
        <ul>
          {places.map((p, i) => (
            <li key={p.name} style={{ '--i': i } as CSSProperties}>
              <div>
                <h3>{p.name}</h3>
                <p>{p.body}</p>
                <p className="pl-kind">{p.kind}</p>
              </div>
              {/* The words beside it say the same */}
              <div className={`mat ask-mini ${p.look}`} aria-hidden="true">
                {p.mini}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div ref={after} className="ask-after">{children}</div>
    </>
  );
}
