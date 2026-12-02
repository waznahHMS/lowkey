
Lowkey is a swipe-first web prototype for discovering affordable, one-on-one listening sessions with freelance counselors, therapists, and peer listeners.

**UVP:** The only listening marketplace that shows a listener's style, topics, and full session cost before you swipe right.

**Tech stack:** HTML, CSS, vanilla JavaScript. No frameworks, no build step, no npm. Persistence via browser localStorage (keys: lowkey-saved, lowkey-sessions). External asset: Google Fonts (Nunito Sans) only. Runs from file:// — no type="module", no imports, no fetch.

**Files:**
- index.html — swipe deck (core app)
- style.css — shared design system (pink/plum palette)
- app.js — swipe logic, filters, saved, sessions
- README.md — this file

**Features that exist:**
- Swipe deck with drag, touch, and button fallbacks
- Topic + hourly-budget filters
- Price preview before confirming a booking
- Saved listeners and demo bookings persist across reload
- prefers-reduced-motion respected

**Explicitly simulated / out of scope:**
- Real payments
- Real video or audio calls
- Authentication
- Listener onboarding
- Any backend or clinical service
- All profiles, availability, and bookings are fictional

**Pricing:** BND 10–50 / hr. Session lengths: 60 or 120 minutes. Total = rate × (duration ÷ 60). Example: BND 25/hr × 2 hrs = BND 50.

**Competitors:** BetterHelp, Talkspace, 7 Cups.

**Safety:** Mental-health-adjacent prototype. Must include a crisis line: Befrienders Brunei — 145.

## Rules for the README

- Tone: honest, confident, low-hype. No marketing fluff. No emoji spam.
- Length: short enough to scan in 60 seconds, complete enough that a judge never has to ask a follow-up question.
- Every claim must be true of the prototype as described above. Do not invent features.
- Use Markdown properly: headings, tables, short bullet lists, one or two code blocks for commands.
- First 5 lines must contain: project name, one-line pitch, and the UVP. A reader who stops after 5 lines should still "get it."
- Include these sections, in this order:
  1. Title + one-liner + UVP
  2. Run it (two ways: double-click index.html, OR python3 -m http.server 8000)
  3. What's real vs. simulated (a 2-column table)
  4. Demo walkthrough (numbered, 5–6 steps, 30-second goal)
  5. Pricing (short, with the worked example)
  6. File map (a small tree code block)
  7. Tech stack (bullets)
  8. Accessibility (bullets)
  9. Safety & scope (must include Befrienders Brunei: 145)
  10. Why it's different (the competitor comparison table, with legend)
  11. Roadmap (post-sprint, bullets)
  12. One sentence to remember (the pitch line)
- Do NOT include a dist/ folder in the run command — the app is served from the repo root.
- Do NOT reference a "Discover" nav link — that's a section heading on the same page, not a page.
- Do NOT wrap the whole output in a code fence. Output raw Markdown only.

## Competitor table (use exactly this)

| Capability | Lowkey | BetterHelp | 7 Cups | Talkspace |
|---|---|---|---|---|
| Swipe-first discovery | ✅ | ❌ | ❌ | ❌ |
| Price shown before booking | ✅ | ⚠️ | ✅ | ⚠️ |
| Peer listeners allowed | ✅ | ❌ | ✅ | ❌ |
| Local currency (BND) | ✅ | ❌ | ❌ | ❌ |
| No signup to browse | ✅ | ❌ | ✅ | ❌ |

Legend: ✅ supported · ❌ not supported · ⚠️ partial or unclear.

## Output

Return the full README.md content, raw Markdown, nothing before or after it.
…
Lowkey
Swipe to find someone to talk to within your budget.

Unique value proposition: Preview each listener’s style, topics and hourly rate before you swipe right. See the full session cost before you book.

Run it
From the repository root, choose either option:

Open directly. Double-click index.html. The app runs from file:// with no installation or build step.
Serve locally. Run the command below, then open http://localhost:8000 in your browser.
python3 -m http.server 8000

What's real vs. simulated
Working in the browser	Simulated or outside scope
Browse, filter, pass and save listener cards	All counselor, therapist and peer listener profiles are fictional
Choose a demo slot and preview the session total	Availability and bookings are fictional. No payment, audio call or video call takes place
Reload to revisit saved profiles and demo bookings	No authentication, listener onboarding, backend or clinical service
Demo walkthrough
30-second goal: Book a two-hour demo session for BND 50.

On the main page, choose Relationships and set the hourly budget to BND 25.
Pass Danial to see Maya’s listening style and BND 25/hr rate.
Swipe right or click Save. In the match overlay, select Pick a time.
Choose a demo slot and switch from 60 to 120 minutes. The total changes from BND 25 to BND 50.
Confirm the demo booking. Reload and open My sessions to find it again or cancel it.
Pricing
Demo rates range from BND 10–50 per hour. Sessions last 60 or 120 minutes, depending on the listener. The app calculates hourly rate × (minutes ÷ 60). For Maya, BND 25/hr × 2 hours = BND 50 total.

File map
.
├── index.html   Main page, swipe deck and booking dialog
├── style.css    Pink/plum design system, layout and motion
├── app.js       Swiping, filters, pricing, saved profiles and bookings
└── README.md    Setup and demo guide
Tech stack
HTML, CSS and vanilla JavaScript. No frameworks, npm, modules, JavaScript imports or fetch.
Browser localStorage keeps saved profiles in lowkey-saved and demo bookings in lowkey-sessions.
Nunito Sans from Google Fonts is the only external asset. The app uses a fallback font offline.
Accessibility
Drag with a mouse, swipe by touch or use the Pass and Save buttons.
While browsing cards, press ← to pass or → to save.
Animations respect prefers-reduced-motion.
Safety & scope
Lowkey demonstrates how to choose a listener and preview a booking. It cannot connect you to a clinician or respond to a crisis. For emotional or crisis support in Brunei, the Ministry of Health lists Talian Harapan at 145. Brunei Ministry of Health

Why it's different
The Lowkey column describes the working demo. The other columns reflect the sprint team's comparison and have not been independently verified.

Capability	Lowkey	BetterHelp	7 Cups	Talkspace
Swipe-first discovery	✅	❌	❌	❌
Price shown before booking	✅	⚠️	✅	⚠️
Peer listeners allowed	✅	❌	✅	❌
Local currency (BND)	✅	❌	❌	❌
No signup to browse	✅	❌	✅	❌
Legend: ✅ supported · ❌ not supported · ⚠️ partial or unclear.

Roadmap
Show totals for each available session length directly on the swipe card.
Test whether first-time users can distinguish peer listeners from practitioners and find a session within budget.
Explore listener onboarding and credential checks before introducing real bookings.
One sentence to remember
Swipe to find someone to talk to within your budget.


Convert to PDF
do in markdown fir me to copy
# Lowkey

Swipe to find someone to talk to within your budget.

**Unique value proposition:** See a listener’s style, topics and hourly rate before you swipe right. See the full session cost before you book.

## Run it

- **Double-click `index.html`** to open the app in your browser. No installation required.
- **Or run a local server** from the repository root, then open `http://localhost:8000`.

```sh
python3 -m http.server 8000
```

## What's real vs. simulated

| Working in the browser | Simulated or outside scope |
|---|---|
| Swipe, filter by topic and budget, and save listeners | All counselor, therapist and peer listener profiles are fictional |
| Choose a time and see the session total | Availability and bookings are fictional. No payments or calls take place |
| Revisit saved profiles and bookings after a reload | No accounts, listener onboarding, backend or clinical service |

## Demo walkthrough

**30-second goal:** Book a two-hour demo session for BND 50.

1. Choose **Relationships** and set the hourly budget to **BND 25**.
2. Pass Danial to see Maya’s listening style and **BND 25/hr** rate.
3. Swipe right or click **Save**. In the match overlay, select **Pick a time**.
4. Choose a demo slot and switch from **60** to **120 minutes**. The total changes from **BND 25** to **BND 50**.
5. Confirm the booking, reload and open **My sessions** to find it again or cancel it.

## Pricing

Demo rates range from **BND 10–50 per hour**. Depending on the listener, sessions last 60 or 120 minutes.

**Total = hourly rate × (minutes ÷ 60).** For Maya, BND 25/hr × 2 hours = **BND 50 total**.

## File map

```text
.
├── index.html   Main page, swipe deck and booking dialog
├── style.css    Pink/plum palette, layout and motion
├── app.js       Swiping, filters, pricing, saved profiles and bookings
└── README.md    Setup and demo guide
```

## Tech stack

- HTML, CSS and vanilla JavaScript. No frameworks, npm or build step.
- Runs from `file://` without JavaScript modules, imports or `fetch`.
- Browser `localStorage` keeps saved listeners in `lowkey-saved` and demo bookings in `lowkey-sessions`.
- Nunito Sans from Google Fonts is the only external asset. A fallback font works offline.

## Accessibility

- Browse with touch, mouse drag or the **Pass** and **Save** buttons.
- Press **←** to pass or **→** to save while browsing cards.
- Animations respect `prefers-reduced-motion`.

## Safety & scope

Lowkey is a hackathon prototype with fictional profiles and simulated bookings. It cannot provide clinical care or respond to a crisis.

For emotional or crisis support in Brunei, call **Talian Harapan at 145**. [Brunei Ministry of Health](https://moh.gov.bn/services/psychology-services/)

## Why it's different

The Lowkey column describes the prototype. Competitor entries reflect the sprint comparison and have not been independently verified.

| Capability | Lowkey | BetterHelp | 7 Cups | Talkspace |
|---|---|---|---|---|
| Swipe-first discovery | ✅ | ❌ | ❌ | ❌ |
| Price shown before booking | ✅ | ⚠️ | ✅ | ⚠️ |
| Peer listeners allowed | ✅ | ❌ | ✅ | ❌ |
| Local currency (BND) | ✅ | ❌ | ❌ | ❌ |
| No signup to browse | ✅ | ❌ | ✅ | ❌ |

Legend: ✅ supported · ❌ not supported · ⚠️ partial or unclear.

## Roadmap

- Show the total for each available session length directly on the swipe card.
- Test whether first-time users can distinguish peer listeners from practitioners and find a session within budget.
- Explore listener onboarding and credential checks before introducing real bookings.

## One sentence to remember

Swipe to find someone to talk to within your budget.



