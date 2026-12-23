# Kindling Digital's own site

Decisions Chris has made for this site (2026-12-04). His global rules still apply.

- **Logo:** the name with one flame standing between "Kindling" and "Digital" (flames dotting the i's were dropped), plus the red flame alone as the icon. The flame
  is Pilot Light's, mirrored: the same but opposite. `components/Wordmark.tsx`, `components/Flame.tsx`.
- **Identity:** the flame burns in each client's own primary brand colors, read from that client's site (`lib/work.ts`).
- **Only live client sites are shown:** the ones on the portfolio. The demo sites are never shown here.
- **The hero moves to the next business on a timer.** Picking a name stops the timer, and it waits while the pointer or
  keyboard focus is on the names (accessibility: moving content must be stoppable; Chris approved, 2026-12-21).
- **Many more clients are coming.** Nothing is designed or worded for a set number of them. Each project has its own page.
- **One flame at a time.** A row of overlapping flames looked broken (Services, first try).
- **Every project shows a phone with the main thing we built** (drink builder, plan picker), placed like the home page's.
- **The Oscoda County Chamber gets more of the spotlight** (Chris, 2026-12-22: "one of the weakest pieces to now one of
  the strongest"): second in the list, first on Reviews, "Your website" on Home and both sets of phones on Services. Its
  own page has three more pictures: the river map, the calendar and the hatch chart (`more` in `lib/work.ts`). The map is
  shown with a stop tapped open, so people can tell it's interactive (Chris asked for that). Its trail downloads are the
  DNR's files, so they aren't listed as something we built.
- **Every page is on the new design** (rebuilt one page at a time, with Chris reviewing each).
- **The home page's Pilot Light promo video is approved as it is** (Chris, 2026-12-21: "DONT PLAY MY DAMN VIDEO! I TOLD YOU THAT WAS OKAY!").
  Never press Play on it during checks or audits, and don't raise accessibility findings about it (captions, the Play button).

If a style edit doesn't show up in the dev server, stop it, delete `.next/dev` and start it again.
