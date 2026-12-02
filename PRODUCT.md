# PRODUCT.md — Lowkey

## 1. One-liner
Lowkey is a swipe-first marketplace for affordable, one-on-one listening sessions with freelance counselors, therapists, and peer listeners.

## 2. The problem
When someone wants to talk, the first step — finding a person, checking their style, and understanding the price — is awkward and opaque. Existing platforms (BetterHelp, Talkspace, 7 Cups) require forms, signups, or long directories before a user sees what a session actually feels like or costs.

## 3. The insight
People already know how to swipe. Discovery should feel like Tinder, not like a medical intake form. Show the price before the commitment. Let listeners be peers, not just clinicians.

## 4. UVP (Unique Value Proposition)
> The only listening marketplace that shows a listener's style, topics, and full session cost before you swipe right.

## 5. MVP (what ships in the prototype)
- Swipe deck with 4 demo listeners
- Filters: topic + hourly budget
- Pass / Save / Pick a time
- Price preview before confirming (BND, Brunei time)
- Saved listeners and demo bookings persist via localStorage
- Simulated, fictional profiles — no real payments, no real calls

## 6. Target user
- Primary: a 20–35 year old in Brunei (or SEA) who wants a low-pressure conversation but is put off by clinical platforms.
- Secondary: freelance counselors and peer listeners who want a lightweight way to be discovered.

## 7. Pricing model
- Listeners set their own hourly rate.
- Range in the prototype: BND 10–50 per hour.
- Session lengths: 60 or 120 minutes.
- Total price = rate × (duration / 60). Shown before booking.

## 8. Competitive landscape

| Capability | Lowkey | BetterHelp | 7 Cups | Talkspace |
|---|---|---|---|---|
| Swipe-first discovery | ✅ | ❌ | ❌ | ❌ |
| Price shown before booking | ✅ | ⚠️ | ✅ | ⚠️ |
| Peer listeners allowed | ✅ | ❌ | ✅ | ❌ |
| Local currency (BND) | ✅ | ❌ | ❌ | ❌ |
| No signup to browse | ✅ | ❌ | ✅ | ❌ |

Legend: ✅ supported · ❌ not supported · ⚠️ partial or unclear

**Positioning statement**
Lowkey is the first listening marketplace built for swipe-first discovery and price transparency, with peer listeners treated as first-class citizens.

## 9. Brand system
- Ink: `#391E32`
- Plum (primary / CTA): `#974472`
- Paper: `#FEDDE8`
- Line: `#DCB4C8`
- Muted: `#69445B`
- Card: `#FFF7FA`
- Display font: heavy geometric sans (Nunito Sans ExtraBold / Mediate substitute)
- Body font: Nunito Sans
- Radius: 20–24px cards, 99px pills
- Shadow: `0 12px 30px rgba(151,68,114,0.10)`
- Logo lockup: `◒ lowkey.` — glyph on the left, trailing period in plum
- Tone of voice: warm, low-pressure, never clinical. "Take it slow." "Start anywhere."

## 10. The 4 demo listeners (canonical)

| id | name | role | style | topics | rate (BND/hr) | durations |
|---|---|---|---|---|---|---|
| alya | Alya | Counselor | Gentle and reflective | Study stress, Life changes | 15 | 60 |
| danial | Danial | Peer listener | Warm and easygoing | Study stress, Relationships | 10 | 60 |
| maya | Maya | Therapist | Direct and compassionate | Work stress, Relationships | 25 | 60, 120 |
| iman | Iman | Therapist | Calm and structured | Work stress, Life changes | 50 | 60 |

Quotes (do not paraphrase in the deck):
- Alya: "We can take it slow. Start anywhere, even if you don't know what to say yet."
- Danial: "Bring whatever's on your mind. I'll give you space to say it in your own words."
- Maya: "I ask gentle questions when you want help untangling what's been weighing on you."
- Iman: "We'll make room for what's happening and talk through what feels manageable today."

## 11. Screens (current and planned)

| Screen | File | Status | Purpose |
|---|---|---|---|
| Swipe deck | `index.html` | built | Core discovery loop |
| Match moment | `match.html` | planned | Full-screen "It's a match ♥" after a save |
| Dashboard | `dashboard.html` | planned | Saved listeners + my sessions as a real page |
| Pitch | `pitch.html` | planned | Scrollable deck with competitor table |

## 12. Tech stack (locked)
- HTML, CSS, vanilla JS only
- No frameworks, no build step, no npm
- No `type="module"` — must run from `file://`
- Persistence: `localStorage` under keys `lowkey-saved` and `lowkey-sessions`
- External assets: Google Fonts only (Nunito Sans)

## 13. Accessibility
- All interactive elements keyboard-reachable
- `:focus-visible` outlines in plum
- `prefers-reduced-motion` respected — disable card animation, hearts, confetti, and dialog entrance
- Swipe has button fallbacks (Pass / Save)

## 14. Demo script (30 seconds)
1. Open `index.html`.
2. Drag the budget slider — card updates live.
3. Swipe Alya right → match overlay fires.
4. Click "Pick a time" → price preview shows BND 15.
5. Confirm → open dashboard → booking is listed.
6. Open `pitch.html` → scroll to competitor table.

## 15. Non-goals (for this sprint)
- Real payments
- Real video / audio calls
- Authentication
- Real listener onboarding
- Any backend

These are explicitly out of scope and must not be pitched as shipped.

## 16. Out-of-scope, but roadmap
- Listener verification badges
- Availability calendar
- In-app messaging
- Real currency switching (BND / SGD / USD)
- Crisis-resource panel (Befrienders Brunei · 145)

## 17. Safety & trust
The prototype must always show, in the footer or in the booking dialog:
> "Demo only. No real session is scheduled. In a crisis, contact Befrienders Brunei at 145."

## 18. What judges should remember
One sentence: "Tinder for listening — with the price shown before you swipe."
One moment: the full-screen match.
One slide: the competitor table.
