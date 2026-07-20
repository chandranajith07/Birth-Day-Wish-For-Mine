# Happy Birthday, Doctor. 💛

A one-page, poetic birthday website — an animated pulse-to-heart intro, a
scroll-revealed love letter, a swipeable polaroid photo stack, and a warm
closing.

## Personalize it

- **The letter** lives in `app/page.js` inside the `LETTER` array.
- **The sign-off** is the last line in `app/page.js` (`<p className="signoff">`).
- **The name shown in the hero** ("Doctor.") is in the `<h1>` tag in `app/page.js`.
- **Colors/fonts** are CSS variables at the top of `app/globals.css`.

## Swap in your real photos

Right now `public/photos/photo1.jpg` through `photo5.jpg` are placeholder
gradient cards so you can see the swipeable stack in action.

To use your real pictures:
1. Rename your photos to `photo1.jpg`, `photo2.jpg`, `photo3.jpg`, `photo4.jpg`,
   `photo5.jpg` (or edit the filenames in the `PHOTOS` array in
   `app/PolaroidGallery.js`).
2. Drop them into `public/photos/`, replacing the placeholders.
3. Optionally edit the `caption` text for each photo in that same `PHOTOS`
   array.
4. Want more or fewer than 5 photos? Add/remove entries in `PHOTOS` — the
   stack adjusts automatically.

No other code changes needed — save, and the browser (or your next deploy)
picks it up.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploy to Vercel

**Easiest (no terminal):**
1. Push this folder to a new GitHub repo (make sure `package.json` and `app/`
   sit at the repo root, not nested in a subfolder).
2. Go to https://vercel.com/new, import that repo.
3. Leave all settings default (Vercel auto-detects Next.js) and click Deploy.

**Or with the CLI:**
```bash
npm i -g vercel
vercel
```
