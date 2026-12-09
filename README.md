# Sharanya Prasad Meruga — Portfolio

Personal portfolio website for **Sharanya Prasad Meruga**, Talent Acquisition Lead (Hyderabad, India).

**Live site:** https://sharanya.sumanthkarlapudi.in

A fast, mobile-friendly static site — plain HTML, CSS and JavaScript, no build step — hosted on Vercel. Every commit to `main` deploys automatically. Includes light/dark mode.

## ✏️ How to update the content

**All the text on the site lives in one file: [`js/content.js`](js/content.js).**

1. Open `js/content.js` on GitHub and click the ✏️ (pencil) icon.
2. Change the text between the quotes — e.g. add a new job at the top of `experience`, add a skill, or fill in `email`.
3. Click **Commit changes**. The live site updates within a minute or two.

Tips:
- Dates are written as `"YYYY-MM"` (e.g. `"2024-05"`), or `"present"` for the current job. Durations and "years of experience" are calculated automatically.
- Leave `email` / `phone` as `""` to hide them.
- Mark a skill with `verified: true` to show the ✓ "LinkedIn Skill Assessment" badge.

## 🖼️ Profile photo

The site shows the photo at **`assets/photo.jpg`**. If the file isn't there, her initials are shown instead.

To add or change it:
1. Rename the photo on your computer to exactly `photo.jpg`.
2. On GitHub, open the `assets` folder → **Add file** → **Upload files** → drop the photo in → **Commit changes**.

A square photo with her face centred works best; it's shown in a circle.

## 📄 Résumé download (optional)

Upload a PDF to `assets/` (e.g. `assets/resume.pdf`) and set `resume: "assets/resume.pdf"` in `js/content.js`. A "Résumé" download button appears automatically.

## Project structure

```
index.html        Page skeleton, SEO meta tags
css/style.css     All styles (colour tokens at the top, light + dark)
js/content.js     ← all the text / data — edit this
js/main.js        Builds the page from content.js
assets/           Photo, favicon, résumé
```

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
