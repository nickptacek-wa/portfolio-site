# Nick Ptacek portfolio

Static site in plain HTML, CSS and JS. There's no build step and no dependencies.

## Files
- `index.html`: home page (intro and featured work)
- `about.html`: about page with bio, Download resume button and skills (icons from Jam Icons, MIT license)
- `contact.html`: contact page with links and a form
- `theme.js`: picks the dark or light theme before the page draws, so it never flashes
- `styles.css`: design tokens at the top, with dark values under `:root` and light values under `[data-theme="light"]`
- `main.js`: the `PROJECTS` array at the top holds all case-study content, followed by the generated artwork, the theme toggle, the contact form and every animation

## Type
- **DM Sans**: headlines, subheads and case-study ledes
- **Geist**: body text

## Set up the contact form
1. Create a free form at formspree.io and copy its ID.
2. In `contact.html`, replace `your-form-id` in the form's `action` with that ID.

Until you do, "Send message" opens the visitor's email app with the message filled in, addressed to `CONTACT_EMAIL` in `main.js`.

## Placeholders to replace
- **Email:** `hello@example.com`, in `contact.html` and in `CONTACT_EMAIL` in `main.js`
- **Links:** the LinkedIn, Dribbble and Read.cv URLs in `contact.html`
- **Case-study copy:** the lede, problem and approach text in `PROJECTS` is sample copy, and "What changed" is marked as a placeholder (`OUTCOME_TODO`)
- **Images:** each project's `image` in `PROJECTS` points to a 1600×900 WebP in `images/` (the original PNGs sit alongside them in `images/`). Export new ones at 16:9 and convert to WebP at about quality 82. Projects without an image fall back to the generated SVG art.
- **Portrait:** the grey rounded placeholder on `about.html` (`.about__media`). Swap in `<img src="portrait.jpg" alt="Nick Ptacek">`
- **Resume:** add your PDF as `resume.pdf` in this folder; the About page's Download resume button points to it
- **Social preview:** add `og:image` once you have a share image

## Deploy to Vercel
- **Drag and drop:** on vercel.com/new, drag this `portfolio` folder onto the page.
- **CLI:** run `npx vercel` from this folder, then `npx vercel --prod`.
