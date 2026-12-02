# Uday Somani — Portfolio site

A static website generated from the Figma file. It needs no build step and no framework: the `site/` folder is the whole website.

```
site/
  index.html                      Home
  tohands-design-system/index.html
  zo-astro/index.html
  maidan/index.html
  instijunta/index.html
  assets/site.css                 Global styles, fonts, mobile rules
  assets/fonts/                   Nacelle (OFL) + Geist, Figtree, DM Sans… (self-hosted)
  img/<page>/*.webp               All visuals, 2x resolution
  favicon.png, og.png, 404.html
tools/                            The Figma → HTML converter (for regenerating pages)
```

## 1. Before going live: two placeholders

Search and replace across `site/**/*.html`:

| Placeholder | Replace with |
|---|---|
| `REPLACE_WITH_YOUR_EMAIL@example.com` | Your email (used by "Get in Touch!") |
| `REPLACE_WITH_RESUME_LINK` | Link to your résumé PDF (e.g. a Google Drive link, or put `resume.pdf` in `site/` and use `/resume.pdf`) |

The "About me" and "Archive" icons in the Home nav bar point to `#about` and `#work` until those pages exist.

## 2. Deploy (free)

**Netlify, easiest:** go to app.netlify.com/drop and drag the `site` folder onto the page. It goes live straight away on a `*.netlify.app` address.

**Better long-term setup: GitHub + Netlify, Vercel or Cloudflare Pages.**
1. Create a GitHub repo and push this folder.
2. In Netlify, Vercel or Cloudflare Pages, choose "Import from GitHub" and pick the repo.
3. Set the **publish/output directory** to `site` and leave the build command empty.
4. From then on, every push to GitHub redeploys the site automatically.

**Custom domain:** buy one (Namecheap, Porkbun, Cloudflare, GoDaddy and so on), then add it in your host's *Domains* settings and follow the DNS instructions. HTTPS is set up automatically.

## 3. Editing

- **Text tweaks:** open the page's `index.html`, find the sentence and edit it. Text is plain HTML, so save and redeploy.
- **Swap an image:** replace the file in `site/img/<page>/` with one of the same name and aspect ratio. Export it at 2x for crisp retina screens.
- **Bigger changes (new sections, new case studies):** design them in Figma and regenerate the pages with the converter (see below). Hand-editing is fine for small things, but the layout styles are generated inline, so regenerating is faster for anything structural.

## 4. Regenerating from Figma (what the tools do)

The pipeline used to build this site:

1. `get_design_context` (Figma MCP) on each page frame produces React + Tailwind reference code with node ids.
2. `tools/convert.js` classifies every node:
   - **auto-layout frames** become flexbox `div`s with responsive spacing (`clamp()`)
   - **text** becomes real HTML text, with fonts mapped to self-hosted web fonts
   - **free-positioned frames** are split into rows and columns (XY-cut); cards that clip overflowing content keep their exact layout and scale down on narrow screens
   - **everything else** (mockups, photos, illustrations) becomes an image ("leaf")
3. Leaves are copied in Figma onto a temporary page, scaled 2x (`tools/atlas_tpl.js`), captured on white and on black, and `tools/matte.py` recovers true transparency and writes WebP files.
4. `tools/build.js` assembles the pages: images, links, fonts, SEO tags and mobile rules.

Note: the Figma MCP needs a Full or Dev seat on a paid plan. The free Starter plan allows only a handful of reads per month, which isn't enough for this pipeline.
