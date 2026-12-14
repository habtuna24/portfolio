# Habtamu Teklehaymanot — Portfolio

Personal site of a third-year Computer Engineering student at Bahir Dar University.
Plain HTML, CSS and JavaScript. No build step.

**Live:** https://habtuna24.github.io/portfolio/

## Structure

    index.html            page content and SEO tags
    css/style.css         design tokens (both themes) and layout
    js/data.js            EDIT THIS: skills, learning, projects, contact
    js/script.js          behaviour
    images/               photo, favicon, social preview
    images/projects/      project screenshots (WebP)
    documents/            CV

## Updating

- **Project links:** fill `repo` and `demo` in `js/data.js`. Empty values hide the button.
- **Skills / learning:** edit the lists in `js/data.js`.
- **New screenshot:** save as `.webp` in `images/projects/` and add it to the project's `shots`.
- **CV:** replace `documents/Habtamu-CV.pdf` (same file name).
- **Real form sending:** put a form service URL in `contact.formEndpoint`.
  Without it, the form opens the visitor's email app.

## Run locally

    python3 -m http.server 8000

Then open http://localhost:8000

## Publish

    git add -A
    git commit -m "Redesign portfolio"
    git push origin main

On GitHub: **Settings → Pages → Deploy from a branch → main / (root)**.
