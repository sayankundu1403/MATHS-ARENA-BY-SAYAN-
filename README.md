# Sayan Kundu's JEE Maths Arena

Premium static website for JEE Maths practice, paper resources, mentor branding, quiz flow, and Vercel hosting.

## Features

- Full-screen JEE Maths hero and live quiz arena
- Sayan Kundu mentor profile and credentials
- Paper Resource Hub and practice routes
- Local SVG assets, no required image CDN
- Vercel-ready static deployment

## Credentials Shown

- 99.1 percentile in JEE Main
- 99.4 percentile in JEE Main Mathematics
- IOQM Qualified
- SOF IMO Medalist
- Maths Wizard

## Run Locally

```bash
npx serve .
```

Open the local URL shown in the terminal, usually:

```text
http://127.0.0.1:3000
```

## Deploy On Vercel

1. Create a new GitHub repository.
2. Upload all files from this folder, including `index.html`, `styles.css`, `script.js`, `assets`, `pages`, and `vercel.json`.
3. Go to Vercel and choose **Add New Project**.
4. Import the GitHub repository.
5. Keep framework preset as **Other** or **Static Site**.
6. Leave build command empty.
7. Leave output directory empty or set it to `.`.
8. Click **Deploy**.

## Important Files

- `index.html` - main website
- `styles.css` - complete design system and animations
- `script.js` - quiz, tabs, paper cards, and interactions
- `assets/` - profile, logo, and math visuals
- `pages/` - extra paper/practice/upload pages
- `vercel.json` - static hosting routing

## Updating The Real Photo

Replace `assets/sayan-profile.svg` with your actual photo file, or add a file like:

```text
assets/sayan-photo.jpg
```

Then update image paths in `index.html` from:

```html
assets/sayan-profile.svg
```

to:

```html
assets/sayan-photo.jpg
```
