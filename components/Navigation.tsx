'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import { navItems, isGroup } from '@/lib/nav';
import { Flame, RisingFlame, burn } from './Flame';
import { kindlingColors } from '@/lib/work';
import Wordmark from './Wordmark';

/** The phone menu's category steps, in milliseconds: the others fade, it slides, then its links appear. */
const FADE_MS = 300;
const SLIDE_MS = 380;
const LINKS_MS = 240;


export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  // The phone menu's category runs in steps, each after the last has finished (navigation convention,
  // docs/site-conventions.md §4): 1 the other items fade away, 2 it slides to the top, 3 its links appear.
  // Closing runs 3, 2, 1 backward.
  const [step, setStep] = useState(0);
  // How far the chosen category slides up to reach the top of the phone menu.
  const [shift, setShift] = useState(0);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const menuRef = useRef<HTMLUListElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);   // phone menu button — focus returns here on close
  const panelRef = useRef<HTMLDivElement>(null);       // phone menu panel — focus moves in here on open
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const run = (steps: [number, () => void][]) => {
    timers.current.forEach(clearTimeout);
    timers.current = steps.map(([at, fn]) => setTimeout(fn, at));
  };

  const openMobileGroup = (label: string | null) => {
    if (label) {
      setShift(itemRefs.current[label]?.offsetTop ?? 0);
      setMobileGroup(label);
      setStep(1);
      run([
        [FADE_MS, () => setStep(2)],
        [FADE_MS + SLIDE_MS, () => setStep(3)],
      ]);
    } else {
      setStep(2);
      run([
        [LINKS_MS, () => setStep(1)],
        [LINKS_MS + SLIDE_MS, () => setStep(0)],
        [LINKS_MS + SLIDE_MS + FADE_MS, () => setMobileGroup(null)],
      ]);
    }
  };
  const resetMobileGroup = () => {
    timers.current.forEach(clearTimeout);
    setStep(0);
    setMobileGroup(null);
  };
  const pathname = usePathname();

  // A category's links close on a click elsewhere or Escape.
  useEffect(() => {
    if (!openGroup) return;
    const onClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setOpenGroup(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenGroup(null);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [openGroup]);

  // Detect scroll to add a subtle backdrop blur when scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // The open phone menu locks the page, moves focus into itself, closes on Escape, and returns focus to the button
  useEffect(() => {
    if (!isOpen) return;
    const toggle = toggleRef.current;
    document.body.style.overflow = 'hidden';
    panelRef.current?.querySelector<HTMLElement>('.phone-menu-item')?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false);
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [isOpen]);

  return (
    <>
      <nav
        className="sticky top-0 z-50 transition-all"
        style={{
          backgroundColor: scrolled
            ? 'rgba(245, 241, 235, 0.92)'
            : 'var(--warm-cream)',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(28, 25, 23, 0.1)'
            : '1px solid transparent',
        }}
      >
        <div className="wrap">
          <div className="flex items-center justify-between h-[72px]">
            {/* Logo / wordmark */}
            <Link
              href="/"
              className="flex items-center"
              onClick={() => setIsOpen(false)}
            >
              <Wordmark className="text-[1.6rem] lg:text-[1.75rem]" />
            </Link>

            {/* Desktop nav links */}
            <ul ref={menuRef} className="hidden md:flex items-center gap-1">
              {navItems.map((item) => {
                if (isGroup(item)) {
                  const isActive = item.children.some((c) => pathname.startsWith(c.href));
                  const isOpenGroup = openGroup === item.label;
                  return (
                    <li key={item.label} className="relative">
                      <button
                        type="button"
                        aria-expanded={isOpenGroup}
                        onClick={() => setOpenGroup(isOpenGroup ? null : item.label)}
                        className="relative inline-flex items-center gap-1 px-4 py-2 font-medium transition-colors hover:text-[var(--ember-deep)]"
                      >
                        {item.label}
                        {isActive ? <Flame className="absolute left-1/2 -translate-x-1/2 -bottom-2 h-3 text-[var(--ember-deep)]" /> : null}
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="transition-transform" style={{ transform: isOpenGroup ? 'rotate(180deg)' : 'none' }}>
                          <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      {isOpenGroup ? (
                        <ul
                          className="absolute right-0 top-full mt-2 min-w-[190px] rounded-[18px_4px_18px_18px] bg-white py-2 shadow-[0_20px_44px_-16px_rgba(28,25,23,0.35)]"
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={() => setOpenGroup(null)}
                                aria-current={pathname === child.href ? 'page' : undefined}
                                className="block px-5 py-2.5 font-medium transition-colors hover:bg-[var(--warm-cream)] aria-[current]:text-[var(--ember-deep)] aria-[current]:underline aria-[current]:underline-offset-4"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                }
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="relative px-4 py-2 font-medium transition-colors hover:text-[var(--ember-deep)]"
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                      {isActive ? <Flame className="absolute left-1/2 -translate-x-1/2 -bottom-2 h-3 text-[var(--ember-deep)]" /> : null}
                    </Link>
                  </li>
                );
              })}
            </ul>

            {/* Desktop CTA */}
            <Link
              href="/contact"
              className="btn btn-small site-nav-talk"
            >
              Let&apos;s talk
            </Link>

            {/* Menu button — phones only. Its lines turn into an X. */}
            <button
              ref={toggleRef}
              className="phone-menu-button md:hidden"
              data-open={isOpen || undefined}
              onClick={() => {
                setIsOpen(!isOpen);
                resetMobileGroup();
              }}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </nav>

      {/* Phone menu: the page's cream, the links ruled like a list, and the flame rising from the dark field below */}
      <div ref={panelRef} className="phone-menu md:hidden" data-open={isOpen || undefined} inert={!isOpen}>
        <nav className="wrap phone-menu-links" aria-label="Menu">
          {/*
            A category (navigation convention, docs/site-conventions.md §4): opening it fades the other items, slides
            it to the top, then shows its links under it; closing runs the same steps backward. Nothing below moves.
          */}
          <ul className="relative">
            {navItems.map((item, idx) => {
              const chosen = isGroup(item) && mobileGroup === item.label;
              const shown = chosen && step >= 3;
              // The others fade away with a slight drift down, so it reads as a fade, not a cut.
              const faded = mobileGroup !== null && !chosen && step >= 1;
              const fade = {
                opacity: faded ? 0 : 1,
                transform: faded ? 'translateY(10px)' : 'none',
                pointerEvents: faded ? ('none' as const) : undefined,
                transition: `opacity ${FADE_MS}ms ease, transform ${FADE_MS}ms ease`,
              };
              if (isGroup(item)) {
                const isActive = item.children.some((c) => pathname.startsWith(c.href));
                return (
                  <li
                    key={item.label}
                    ref={(el) => {
                      itemRefs.current[item.label] = el;
                    }}
                    className="relative"
                    style={{
                      ...fade,
                      transform: chosen && step >= 2 ? `translateY(-${shift}px)` : fade.transform,
                      transition: chosen ? `transform ${SLIDE_MS}ms cubic-bezier(.2,.8,.2,1)` : fade.transition,
                    }}
                  >
                    {/* The menu's entrance animation sits on a wrapper: an animation would override this item's own fade and slide. */}
                    <div className={isOpen ? 'fade-in-up' : ''} style={{ animationDelay: `${idx * 60}ms` }}>
                      <button
                        type="button"
                        aria-expanded={chosen}
                        onClick={() => openMobileGroup(chosen ? null : item.label)}
                        className="phone-menu-item"
                        data-current={isActive || undefined}
                      >
                        {item.label}
                        <svg viewBox="0 0 12 12" fill="none" aria-hidden="true" style={{ transform: chosen ? 'rotate(180deg)' : 'none' }}>
                          <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                    <ul
                      aria-hidden={!shown}
                      className="phone-menu-sub"
                      style={{
                        opacity: shown ? 1 : 0,
                        transform: shown ? 'translateY(0)' : 'translateY(-8px)',
                        visibility: shown ? 'visible' : 'hidden',
                        pointerEvents: shown ? 'auto' : 'none',
                        transition: `opacity ${LINKS_MS}ms ease, transform ${LINKS_MS}ms ease, visibility 0ms linear ${shown ? 0 : LINKS_MS}ms`,
                      }}
                    >
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            tabIndex={shown ? 0 : -1}
                            aria-current={pathname === child.href ? 'page' : undefined}
                            onClick={() => {
                              setIsOpen(false);
                              resetMobileGroup();
                            }}
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              }
              const isActive = pathname === item.href;
              return (
                <li key={item.href} style={fade}>
                  <div className={isOpen ? 'fade-in-up' : ''} style={{ animationDelay: `${idx * 60}ms` }}>
                    <Link
                      href={item.href}
                      tabIndex={faded ? -1 : 0}
                      onClick={() => setIsOpen(false)}
                      className="phone-menu-item"
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* The main button, on the dark field; the flame above it lights when it's pressed */}
        <div className="phone-menu-end" style={burn(kindlingColors)}>
          <RisingFlame className="rising-flame-unlit" />
          <div className="wrap">
            <Link href="/contact" onClick={() => setIsOpen(false)} className="btn btn-ember w-full">
              Let&apos;s talk
            </Link>
            <p className="site-footer-contact">
              <a href="mailto:chris@kindlingdigital.org">chris@kindlingdigital.org</a>
              <a href="tel:+17014294837">(701) 429-4837</a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}