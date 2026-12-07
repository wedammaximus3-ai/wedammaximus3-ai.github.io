# Maximus Wedam — Personal Technology & Research Website

A responsive personal website for Maximus Wedam, built with semantic HTML, CSS and vanilla JavaScript. Designed for desktop, tablet and Android/mobile browsers, and suitable for GitHub Pages.

## What's included
- **Interactive homepage:** animated orbital illustration, Ghana-time display and responsive navigation.
- **Research desk:** searchable and filterable research directions. These are explicitly labelled as open questions/exploration prompts, not published findings.
- **Interactive idea map:** select AGI, robotics, autonomy, artificial life or intelligence to read a short explanation of the connection.
- **Motion and accessibility:** scroll reveals, reduced-motion support, keyboard-operable controls and mobile layouts.
- **Projects and profile:** preserves the existing project descriptions and their exploratory statuses.
- **SEO:** canonical URL, Person structured data, robots rules and sitemap.

## Files
- `index.html` — page content, metadata and structured data
- `styles.css` — visual design, responsive layouts and animations
- `script.js` — mobile navigation, Ghana clock, reveal effects, research filtering and idea-map interaction
- `favicon.svg` — custom site icon
- `robots.txt` — crawler access rules, including OAI-SearchBot
- `sitemap.xml` — sitemap for the GitHub Pages URL

## Publish / update on GitHub Pages
The site is configured for `https://wedammaximus3-ai.github.io/` and the repository `wedammaximus3-ai.github.io`.

1. Open the existing GitHub repository `wedammaximus3-ai.github.io`.
2. Upload/replace the site files in the repository root. Keep the repository name and Pages settings unchanged.
3. Commit the changes to the `main` branch.
4. Open **Settings → Pages** and confirm it deploys from `main` and `/(root)`.
5. Wait for deployment, then test the site on a computer and an Android phone.

## Important content notes
- The research cards are starting questions, not claims of original research or completed publications. Add articles only when researched and ready, with references and clear attribution.
- Project Signal is described as design/specification work; ManhwaVisionAI as an experimental project; NexLink as a concept. Update labels only when their real status changes.
- The site uses an abstract graphic rather than a portrait. A profile photograph can be added later if desired.
- The public email is `wedammaximus3@gmail.com`.
- The canonical URL and sitemap currently use the GitHub Pages address. Update both if a custom domain is connected.

## Local preview
Open `index.html` directly, or run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.
