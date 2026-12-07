# Maximus Wedam — Personal Website

A responsive static portfolio built with HTML, CSS and vanilla JavaScript. It is intentionally dependency-light and can be hosted free on GitHub Pages, Cloudflare Pages or Netlify.

## Before publishing

1. Replace `https://your future domain/` in `index.html`, `robots.txt` and `sitemap.xml` with your real domain. If you do not own a domain yet, use the final GitHub Pages / Cloudflare Pages URL.
2. Replace `wedammaximus3@gmail.com` in `index.html` with a public contact email, or remove the contact button.
3. Add verified LinkedIn, GitHub and other profile links when ready. No social links have been invented.
4. Review every project description and status. Project Signal is labelled `In design`; ManhwaVisionAI is `Experimental`; NexLink is `Concept`.
5. Add a professional photograph only if you want one. The current hero uses an abstract graphic, not a stock portrait.

## Run locally

Open `index.html` in a browser. For a local server, run `python -m http.server 8000` in this folder and visit `http://localhost:8000`.

## Deploy free with GitHub Pages

1. Create a GitHub repository, for example `maximus-wedam-site`.
2. Upload all files in this folder to the repository root.
3. In GitHub, open **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
5. GitHub will provide a public URL. Update the canonical URL and sitemap to that exact URL, then commit the changes.

## Search visibility

`robots.txt` permits OAI-SearchBot. OpenAI says this crawler is used to surface websites in ChatGPT Search; allowing it makes the site eligible for crawling but does not guarantee indexing, citations or ranking. Keep the site publicly accessible and ensure your hosting/CDN does not block OpenAI's published crawler IP ranges.
