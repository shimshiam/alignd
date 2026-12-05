# Align’d, feature by feature

Each section explains what a feature does, the rule behind its numbers, and what it deliberately doesn't do. Everything below describes the real app. You can try every screen in the [live demo](https://shimshiam.github.io/alignd/), which runs on an invented sample week.

**Contents**
[Today](#1-today) · [Calendar](#2-calendar) · [Connect and Find a time](#3-connect-and-find-a-time) · [People and sharing levels](#4-people-and-sharing-levels) · [Work tracker](#5-work-tracker) · [Goals and key results](#6-goals-and-key-results) · [Accountability and the iso tracker](#7-accountability-and-the-iso-tracker) · [Coach](#8-coach) · [Optimizer](#9-optimizer) · [Shared decisions](#10-shared-decisions) · [Calendar import](#11-calendar-import) · [Security](#12-security) · [Under the hood](#13-under-the-hood)

---

## 1. Today
**The question it answers:** *what am I doing now, what's next, and who's waiting on me?*

- **Now / Next cards** with a live countdown, plus one-tap **End now** and **+30 min** for the block you're in.
- **Presence** (Free, Busy, Focus, Away) is worked out from your calendar automatically. You can override it with a note and a time limit ("Away · back at 1 PM").
- **Waiting on you** gathers time requests, access requests, hand-offs and decisions into one list. Each item shows whether its proposed slot fits your day.
- **Said vs did** shows what you promised this morning against what you've closed so far.
- **Partner strip:** what your partner is doing right now, filtered by the level they share with you.

## 2. Calendar
- **Day, Week and Month** views, with your partner's events (or busy blocks) layered in their own colour.
- **Overlapping events** are packed into readable columns, so titles don't get chopped in the middle of a word.
- **Overbooked days** (more than 8 hours scheduled) are flagged, and the next **key date** is pinned.
- Pending time requests show up as dashed "pending" blocks until somebody accepts.
- Phone layout: a 3-day grid with shortened titles that keep whole words.

## 3. Connect and Find a time
Booking time with someone takes three steps: **ask → pick → confirmed.**

1. Ask for a block of time (30, 60, 90 minutes…). The request carries suggested slots.
2. The other person accepts one, or proposes other options.
3. The confirmed event lands on both calendars at once.

**How Find a time scores slots** (lower is better):

| Factor | Effect |
|---|---|
| Each day further out | +6 (sooner wins) |
| Leaves a sliver under 30 min on anyone's day | +5 |
| Leaves a 30–60 min piece | +2 |
| Butts up against an existing block | −2 per edge |
| Splits a 2 h+ deep-work stretch in the middle | +8 |
| Ends after 5 PM | +4 per person |
| Starts within the hour | +6 |

Candidates sit on :00 or :30, inside both people's working hours and outside quiet hours. The server reads both full calendars, but the browser only ever receives the resulting slots, which is free/busy-level information.

## 4. People and sharing levels
Sharing is set **per person and per direction**. You might see your partner's free/busy while they see your full work week. Levels stack:

| Level | What the other person gets |
|---|---|
| 0 | Nothing except your booking link |
| 1 · Free/busy | Busy blocks only: no titles, no project |
| 2 · + Status | Free / Busy / Focus / Away, plus a note and "free at" |
| 3 · + Titles & times | Event titles, times and project |
| 4 · + Work & goals | Hours, goals, key results, streak, said vs did |

Extras for each connection: **quiet hours**, **focus shows as busy**, **hide titles by default**, and an optional **expiry date**. Access requests show *level now → level asked*, and you choose **Grant**, **Custom** or **Decline**. Every change lands in an access log. **"Preview as"** shows you your own week exactly as one particular person sees it.

## 5. Work tracker
- **Projects** with members, colour, an optional weekly hour target and a progress metric ("7 of 12 tasks").
- A **task board** (to do / doing / done) with estimates and assignees. Drag cards between columns.
- **Hand-offs:** "I finished sections 1–2, can you take section 3?" They arrive in the other person's *Waiting on you*.
- A **lead funnel** for sales-style projects, with stages you can move leads through.
- **Hours** follow one rule: *work logs + calendar blocks tagged with the project that have fully ended*. Logs are for time that never made it onto the calendar, so nothing is counted twice. Export the week as CSV.

## 6. Goals and key results
Key results can update themselves from real data:

- `hours_week` uses the hours rule above, across everyone on the goal
- `tasks_done` counts cards finished on the board
- `leads` counts leads that reached a funnel stage
- Anything else is a manual ±1

A goal's % is the average of its key results, with each one capped at 100%.

## 7. Accountability and the iso tracker
- **Morning check-in:** set your energy, look back at yesterday, and choose what you'll do today. These become *commitments*, optionally with a time.
- **Evening check:** go through each commitment and mark it **done**, **missed** or **moved**.
- **Moved isn't missed.** Carrying something to tomorrow gets its own amber chevron. It doesn't count as a failure, and it can't rescue a streak that was already broken.
- **Streak:** consecutive days with the check-in done *and* at least one commitment kept.
- **The iso tracker:** 12 weeks of days drawn as an isometric grid of tiles, one per day. Each tile carries a glyph etched into its face (kept, missed, moved, kept + moved, missed + moved, today), so it doesn't rely on colour alone. Darker green means more kept. A legend explains each tile.
- **Nudges:** a timed commitment that's still open 15 minutes after its time, a check-in reminder, and an evening said-vs-did prompt. During quiet hours they're held and delivered afterwards. The wording follows the coach tone you pick: gentle, direct or strict.

## 8. Coach
- **Built-in coach (default):** plain rules over your own data. It answers *when am I free tomorrow*, *find two hours with Sam this week*, *what did I promise for Agency*, *how many hours on Beacon this week*, *what's my streak* and *what's next*. Answers can carry action buttons ("Send to Sam").
- **Optional AI coach:** it's off unless the server owner turns it on. It can only call a fixed set of permission-filtered read tools and draft *proposals*. It never changes anything itself: you tap to confirm. Text from calendars and notes is treated as untrusted input, and there's a monthly spending cap and an activity log that shows each lookup and what it cost.
- Both partners have to opt in before one person's data is read for the other person's AI coach.
- *The demo uses the built-in coach only.*

## 9. Optimizer
The Optimizer is off by default; turn it on in **Settings**. It has four rules, and you **Apply** or **Skip** each suggestion:

1. For a day over 8 hours, move the smallest **solo** block that fixes it to the lightest later weekday. Blocks involving other people are never moved silently; those become a proposal the other person has to accept.
2. Protect the longest stretch of 2 hours or more on weekdays that have no focus block.
3. Add a block when a project's weekly target isn't covered by logged plus planned hours.
4. Block time for today's timed commitments.

## 10. Shared decisions
These are two-key decisions: a decision passes only when every member of the project votes yes, and "Not yet" keeps it open. Each one has a thread for comments, and a decision still waiting on your vote shows up in *Waiting on you*.

## 11. Calendar import
- Import is **read-only**, from a calendar link (Google secret iCal address, iCloud public calendar, Outlook published calendar, any ICS or webcal link) or by signing in to Google.
- Repeating events, time-zone names, exceptions and moved instances are all expanded correctly across daylight-saving changes.
- **Off by default.** Fetching only starts after you turn on *Allow calendar sync*. Every fetch is listed for you, showing the site, time and size but never the link itself. Fetches are https-only and refuse private and loopback addresses.
- *The demo doesn't fetch anything. Those buttons only show the flow.*

## 12. Security
- scrypt password hashing, session tokens, and rate limiting on sign-in and email.
- Two-step sign-in: authenticator app (TOTP), emailed codes, and recovery codes.
- The browser only talks to its own server. The server makes only three kinds of outbound call: account email, opt-in calendar import and opt-in Google sign-in.
- *The demo turns all account and security actions off, because there's no account behind it.*

## 13. Under the hood
- **Server:** Node 24 with the built-in `node:sqlite`. Exactly **one** runtime dependency (`ws`, for realtime).
- **Frontend:** plain ES modules with no framework and no build step in the real app. Screens are template-string renderers.
- **Realtime:** every change sends a tiny "something changed" signal to everyone affected. Each client then refetches its screen, and the server builds that screen *for that viewer* through the permission filter. A browser never receives data it isn't allowed to see.
- **Tests:** 366 automated tests across 89 suites (364 pass and 2 are skipped on purpose; 0 fail as of the latest build), plus headless browser checks that drive the real UI.
- **How the demo works:** see [the FAQ in the README](../README.md#faq).
