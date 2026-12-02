# Lowkey

Swipe to find someone to talk to within your budget. Each listener card previews the listening style, topics and total for each available session length before you save it.

## Run it

Extract the project and open `index.html`. For reliable storage across pages and browser restarts, serve the project root with:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. No installation, build step or API key is required. The only external asset is Nunito Sans from Google Fonts. Offline browsers use a fallback font.

## A 30-second walkthrough

1. On the swipe deck choose **Relationships** and set the hourly budget to **BND 25**.
2. Pass Danial. Maya’s card lists **60 min · BND 25** and **120 min · BND 50**.
3. Swipe right or press **Save**. The dedicated match page shows Maya’s introduction and available demo times in Brunei time.
4. Choose 120 minutes, check the total and confirm.
5. **My sessions** opens with the booking. Reload to revisit it, cancel it or open Maya from your shortlist.

## Files

| File | Purpose |
|---|---|
| index.html | Swipe deck, filters, listening-style guide and service comparison |
| match.html | Listener introduction and booking form |
| dashboard.html | My sessions and saved shortlist |
| style.css | Shared pink/plum theme, responsive layout and reduced motion |
| data.js | Listener catalog, demo openings, shared storage and theme |
| app.js | Discovery filters, swipe gestures, keyboard controls and saves |
| dashboard.js | Match-page booking and dashboard management |
| PRODUCT.md | Audience, scope, pricing and product decisions |

## What works

Drag, touch or use buttons. Left arrow passes and right arrow saves while browsing. Dark mode and reduced motion work across the experience. BND 10–50 is the hourly range. Total = hourly rate × minutes ÷ 60.

HTML, CSS and classic JavaScript run entirely in the browser. Saved profiles, bookings and theme use localStorage. Open the same origin and browser profile to revisit them. With local files, keep the demo in one tab when moving between pages.

## Safety and scope

Profiles, availability and bookings are fictional. A match means you saved a profile. No listener is contacted, no payment is collected and no call takes place. Lowkey provides no clinical or emergency service. For emotional or crisis support in Brunei, the Ministry of Health lists **Talian Harapan 145** ([official information](https://moh.gov.bn/services/psychology-services/)).
