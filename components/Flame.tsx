import type { CSSProperties } from 'react';
import type { FlameColors } from '@/lib/work';

/** Kindling's flame: Pilot Light's, mirrored, so the two lean opposite ways. Drawn in a 24-unit box. */
export const FLAME = 'M12 2C11 5.5 7 8 7 13a5 5 0 0 0 10 0c0-2.3-1-4-2.5-5.5C14.2 9.5 13.5 11 12 11.5 12.8 8 12 4.5 12 2Z';

/** The colors a flame burns in, as the CSS variables its parts read. */
export const burn = (c: FlameColors) =>
  ({ '--field': c.field, '--flame': c.flame, '--heart': c.heart, '--ink': c.ink }) as CSSProperties;

/** Places the flame's inner part. */
export const HEART = 'translate(12.1 18) scale(.64) translate(-12 -18)';

/** The flame on its own: in a business's colors, or plain in the current text color. */
export function Flame({ className = '', colors }: { className?: string; colors?: FlameColors }) {
  return (
    <svg viewBox="7 2 10 16" aria-hidden="true" className={className}>
      <path fill={colors?.flame ?? 'currentColor'} d={FLAME} />
      {colors ? <path fill={colors.heart} transform={HEART} d={FLAME} /> : null}
    </svg>
  );
}

/**
 * The site's signature: a section's color sweeps up out of its top edge and burns. Goes inside a `relative` box in that
 * section, centered on the box, with the section's top edge at the box's top. Colors come from `burn()`.
 */
export function RisingFlame({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="7 2 10 16" aria-hidden="true" className={`rising-flame ${className}`}>
      <path className="rf-flame" d={FLAME} />
      <path className="rf-heart" transform={HEART} d={FLAME} />
      {/* The section's edge, sweeping up in front of the flame, and the part of the flame below it covered */}
      <path className="rf-field" d="M-60 14.62C-24 14.62-3 14.5 5 13.9 9.6 13.55 14.4 13.55 19 13.9 27 14.5 48 14.62 84 14.62V14.7H19V18.2H5V14.7H-60Z" />
    </svg>
  );
}
