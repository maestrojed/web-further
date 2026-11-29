# web-further.com

Static site for Web Further. Plain HTML, CSS, and a little JS. No build step.

```
index.html        the whole site
404.html
css/styles.css
js/main.js        contact form (Web3Forms) + footer year
assets/brand/     mark, OG image, touch icon
assets/projects/  project icons (copied from each project's brand folder)
brand/BRAND.md    colors, type, voice
CNAME             web-further.com
```

## Local preview

    python3 -m http.server 8000

Then open http://localhost:8000. Paths are root-relative, so opening the file directly won't load CSS.

## Deploy (GitHub Pages)

1. Push to a GitHub repo, for example `maestrojed/web-further`.
2. Settings → Pages → Deploy from branch → `main` / root.
3. DNS for web-further.com:
   - Apex `A` records: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `www` `CNAME` → `maestrojed.github.io`
4. Once the certificate is issued, turn on "Enforce HTTPS."

## Contact form

Posts to Web3Forms. The access key is meant to be public. In the Web3Forms dashboard, lock it to the web-further.com domain. With JS it submits in place; without JS it falls back to a normal POST.

## Adding a project

Copy a `<li>` in `#projects`, drop a square icon in `assets/projects/`, and pick a status: `status-live`, `status-beta`, `status-soon`.
