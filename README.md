# Lowkey

Lowkey is a swipe-style prototype for discovering people to talk to. Browse fictional therapists, counselors and peer listeners by conversation topic and hourly budget. Swipe left to pass or right to save with touch or a mouse, or use the buttons. Animations respect the browser’s reduced-motion setting. Open Saved to revisit profiles and My sessions to manage simulated bookings.

## Run locally

Requires Python 3 and a web browser.

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/ in your browser. No build, environment variables or account is required.

## Tech stack

HTML, CSS and vanilla JavaScript. Favorites and demo bookings use browser local storage.

## Demo walkthrough

1. Open Discover. Filter for Relationships and set the hourly budget to BND 25.
2. Pass one listener, save Maya and open Saved.
3. Select a time and the 120-minute option. The total is BND 50.
4. Confirm and reload. The demo booking remains visible in My sessions, where you can cancel it.

## Pricing and scope

Demo hourly rates range from BND 10 to BND 50. A two-hour session with the BND 25/hr profile totals BND 50. Profiles, availability and reservations are fictional. The app has no payments, live calls, provider verification, accounts or clinical services. The booking demo asks for no contact details or health information.
