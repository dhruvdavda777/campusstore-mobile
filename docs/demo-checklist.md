# CampusStore manual checks and submission evidence

Run these after `npm install`. Automated data tests do not replace checking the rendered app.

## Check on a phone or emulator

- Open Home: CampusStore, campus location, tagline and search are visible inside the safe area.
- Test at a small phone width (320–390 points), scroll to the last category, and check the bottom tabs do not cover content.
- Type `notebook`: the controlled input and “Searching for: notebook” preview update. All five categories remain visible.
- Tap Clear: input, preview and clear action disappear as appropriate. Whitespace-only text has no preview.
- Open Lecture Kit, Study Snacks, Desk Buddies and Hydration Club. Each route has its correct title and two matching products.
- Check two product cards per row, readable quantities and ₹ prices; names use at most two lines.
- Tap ADD on both cards: each alert names the selected product and says cart is coming soon. Dismiss it; no quantity or cart state appears.
- Open Room Refresh: “Fresh finds are on their way” appears beneath the zero-item header.
- Open `/category/999` using a web preview URL or a development deep link: “Category not found” appears, with no crash.
- Use Browse categories from both recovery states. Test the header Back button after normal category navigation.
- Switch Home ↔ Explore and open categories from both screens.
- With VoiceOver/TalkBack, confirm category and ADD controls have descriptive labels.
- Increase system text size and check controls remain usable.

## Screenshots to capture

Save actual captures under `docs/screenshots/` after running the app:

1. Home with header, search and category cards visible (`home.png`).
2. A stocked category showing its title and two products (`catalog.png`).

For each earlier milestone, check out its tag in a separate folder, run it and capture that milestone's UI. Add screenshots to the README once captured. A5 empty/invalid screens are useful extra evidence.

## 45–60 second final demo

- 0–10 seconds: Home identity, campus theme, scroll through categories.
- 10–20: Type a query, show the preview, clear it.
- 20–35: Open Lecture Kit, show the two product cards, tap ADD and dismiss the product-specific alert.
- 35–45: Back, switch to Explore, open a different stocked category.
- 45–60: Show Room Refresh's empty state, then the invalid category route and recovery.

## Submission checklist

- Own GitHub repository URL.
- `assignment-1` through `assignment-5` tag links as applicable.
- Two real screenshots per milestone.
- 30–60 second screen recording per submission.
- README change summary, working run instructions and committed lockfile.
- Full typecheck and Expo build pass after dependency installation.
