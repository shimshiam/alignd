# Changelog

This is what changed in Align’d, newest first, written for people rather than for git. The showcase and the demo get refreshed from the app with one command (see [UPDATE.md](UPDATE.md)).

## Showcase 1.0.2 · 2026-12-05
- New **Align’d A** app icon: two overlapping calendar bars (purple and teal) with a white shared-time lens, on the today-blue tile. Favicon, Apple touch icon, and a logo in this README.
- The live app also gets a softer, slower hover on desktop section cards (280ms lift, 340ms shadow).

## Showcase 1.0.1 · 2026-12-05
- The sample 12-week tracker now has a realistic mix of **Moved**, **Kept + moved** and **Missed + moved** tiles, spread across the weeks. This week's said-vs-did and the 6-day streak are unchanged.
- Screenshots and the demo rebuilt from the latest app polish (card patterns, stat tiles, empty states).

## Showcase 1.0.0 · 2026-12-05
- First public showcase: this README, feature [breakdowns](docs/BREAKDOWNS.md), screenshots in both themes, and three short walkthroughs.
- **Live demo** on GitHub Pages and a **downloadable offline demo** (`Alignd-Demo.zip`). Both run on an invented sample week, and everything you change stays in your own browser.

## App · Dec 5 2026
- **Isometric 12-week tracker.** Each day is a tile with a glyph etched into its face for kept, missed and moved. It comes with a tidy legend (same-size swatches, each centred on its label) and a raised "today" tile.
- **"Moved" is no longer "missed."** Carrying a promise to another day gets its own amber chevron everywhere: evening check, hero, profile. A later move can't rebuild a streak that was already broken.
- A collapsible coach activity list, slim overlay scrollbars, and a time picker that reads correctly.
- **Account email that tells the truth:** mail failures show up on screen, your address only changes once the confirmation is out, and sends are rate-limited. Logs never contain addresses, codes or passwords.

## App · Dec 4 2026
- **Optional AI coach, off by default.** It reads only through permission-filtered tools, it can only *draft* changes (you tap to confirm), it has defences against prompt injection in imported text, a monthly spending cap with a warning at 80% and a pause at the cap, and an activity log. Both partners must opt in before one partner's data is read for the other.
- The coach can draft closing a commitment (done / missed / move) and completing a goal.
- Coach chats can be archived, restored and deleted.
- **Profile and Sharing & access redesign:** a profile hero with a status chip, a weekday availability strip, people cards with level boxes, and a day-grouped access log.
- **Goals:** goal editing, a *Mark goal complete* button, and delete-with-confirm for goals and key results.
- **Multiple partners**, each with their own calendar colour that you can change, in light and dark.
- The Optimizer moved behind a Settings toggle (off by default).
- Several rounds of security and privacy review. Every finding was fixed and covered by tests.

## App · Dec 3 2026
- **Calendar import (read-only):** from any ICS/webcal link, or by signing in to Google. Repeating events are expanded correctly across daylight-saving changes. Sync is off until you turn it on, and each fetch is listed on your Integrations page.

## App · late Nov 2026
- Two-step sign-in: authenticator app, emailed codes and recovery codes.
- Calendar: overlapping events packed into readable columns, labels that never break mid-word, and a 3-day phone grid.
- The first complete build: shared calendar, presence, the Connect flow, work tracker, two-key decisions, goals, accountability and the built-in coach.
