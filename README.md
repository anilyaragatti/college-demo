# Shri Basaveshwar College website

An Express and EJS website for Shri Basaveshwar Arts & Commerce Degree College, Kalloli.

## Run locally

Install Node.js 22 or newer, then run these commands in the project folder.

```sh
npm install
npm run dev
```

Open the URL printed in the terminal. The default port is 3000. If it is busy, the server tries the next available port within ten attempts. Use `npm start` for a normal run without file watching.

To configure the port or banner, copy `.env.example` to `.env` if you do not already have one. Set `PORT=3000` and `SHOW_PREVIEW_BANNER=true` as needed. Restart the server after changing `.env`.

## Edit content

Shared college details are in `data/site.js` and navigation is in `data/pages.js`. Each page has its own data file in `data/`. Edit these files to update text, tables and captions. Consult `COLLEGE-CHECKLIST.md` and `SAMPLE-DATA.md` before publishing. Templates are in `views/`, with shared components in `views/partials/`.

## Replace photos

Place approved photos in `public/images/` using the base names referenced in the page data, such as `hero.webp`, `about.jpg` or `academics-students.webp`. The site checks WebP, JPG, JPEG and PNG in that order and uses an illustration when no photo is present. Update the corresponding alt text and captions in the data files to describe the actual photo. Restart the server after adding photos so the image selection is refreshed. Faculty silhouettes remain placeholders until approved content is supplied.

## Preview banner

Set `SHOW_PREVIEW_BANNER=false` in `.env` and restart to hide the management preview banner. The `noindex,nofollow` directive remains in place independently of the banner setting.
