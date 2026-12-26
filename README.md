# PTERO-QUIZ | KSCSTE-MBGIPS

A tablet-friendly, bilingual (English/Malayalam) pteridophyte quiz website for the Kerala Science Congress exhibition hall.

## Included
- White botanical-poster style home page with green fern illustrations (no photographic background image).
- Institutional logo placeholders for KSCSTE, KSCSTE-MBGIPS and Kerala Science Congress.
- 10 questions per round, one question at a time.
- Four image-based answer options for each question.
- Immediate answer feedback, score and answer review.
- English/Malayalam language toggle.
- Restart button for the next exhibition visitor.
- Optional Firebase leaderboard support; the quiz itself works without Firebase configuration.

## Run locally
Open `index.html` in a modern browser. Question and answer photographs currently use Wikimedia Commons image URLs, so an internet connection is needed to load those photographs.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `ptero-quiz`).
2. Upload the contents of this folder to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save.
5. Open the published GitHub Pages URL on the exhibition tablet and use full-screen mode.

## Replace the institutional logo placeholders
The home page currently uses clearly marked typographic placeholders, not official institutional logo artwork. To use the approved logos:
1. Put the logo files in `assets/`, preferably transparent PNG or SVG files.
2. In `index.html`, find the `.institution-logos` block inside `#homeScreen`.
3. Replace each `.logo-symbol` and its text with an image, for example:
   `<img class="institution-logo-image" src="assets/kscste-logo.png" alt="KSCSTE logo">`
4. Add/adjust image sizing in `styles.css` as required.

Please use only official logo files supplied or approved by the respective institutions.

## Edit the quiz questions
Edit `questions.js`. Each question contains:
- `id`, `category`, `en`, `ml`
- `image`, `credit`
- `answer` (zero-based correct option index: 0–3)
- `exEn`, `exMl` (explanations)
- `options`: four `[label, imageURL]` pairs

Keep `answer` aligned with the correct option in the `options` array. The website selects 10 questions randomly from the question bank.

## Optional Firebase leaderboard
The quiz works without Firebase. If you want scores shared across devices, configure `firebase-config.js` with your Firebase web app details and deploy the matching Firestore security rules from `firestore.rules`. Do not publish service-account credentials.
