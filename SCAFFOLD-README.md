# Jujitsumaster.com · private scaffold

**Baseline:** Ross-confirmed dojo/mosaic v12. The existing GitHub Pages source was fetched read-only at `385fa2bfdce7213cc60151633c0b3113b18b0a75` from `main`; the production site and repo were not changed. The clone’s CNAME identifies `https://www.jujitsumaster.com/` as the canonical public address. Publish nothing from this bundle without review.

## Open the preview

The repo root is a static, dependency-free website. Run the following from the repo root, then open http://127.0.0.1:8000/preview.html (index.html is the temporary "Under construction" page):

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory .
```

On Windows use `py` instead of `python3`. A physical iPhone test needs a reachable private preview, not the PC’s loopback address. Use an approved private device preview with only the staged demo assets; never put original photo uploads into the preview folder. Test while scrolling and rotating the device, then repeat with iOS **Reduce Motion** enabled.

## What this scaffold covers

- The dojo approach, fixed-size portrait fade, and off-center mosaic return keep the v12 geometry. Cover the iPhone pinch midpoint, one-finger pan, photo open/close and return alignment before launch.
- The unchanged v12 WebP bytes are separate local assets. Demo tile requests start shortly before the photo transition; idle motion redraws the dojo, but no longer clears the invisible canvas every frame. Smaller initial HTML does not equal an equally large reduction in total bytes.
- Founder, Programs, and Train With Us information is in the HTML, not solely in the canvas. Core copy displays without JavaScript. Location and training schedule are carried over from the live page and should be reconfirmed. The directions link opens Google Maps only on click.
- Canonical, Open Graph and X card fields reference the verified www domain. Social preview: `assets/social/dantor-ryu-og-v1.jpg` (JPEG, 1200×630). WebSite, WebPage, Organization and Person JSON-LD tie visible copy to meaningful entities. No fabricated reviews, phone, identity profiles or extra location claims.
- The page is `noindex, nofollow`. The included sitemap already names the intended public canonical URL, for use **after launch**. The staging `robots.txt` intentionally lets a crawler see noindex; it does not secure the preview. Keep review files behind access control and unpublished.
- Search and AI discovery start with clear, verifiable visible copy, static links, and consistent metadata. No special AI-discovery schema or ranking guarantee. [Google guidance](https://developers.google.com/search/docs/appearance/ai-features) · [Open Graph protocol](https://ogp.me/) · [Schema.org](https://schema.org/).
- GTM is off. `assets/js/analytics.js` is an optional, **unloaded** adapter. It needs the approved GTM container ID and a real consent implementation before importing it in the homepage. With Basic Consent Mode, the adapter starts the audited container only after an analytics grant; ads remain denied. Verify decline, later grant, withdrawal, tag-level checks, cookies, and disclosures with the approved container and consent tool. No tags, cookies, analytics, remote scripts, or form posts are triggered by the preview. [Google tag and consent setup](https://developers.google.com/tag-platform/security/guides/consent).

## Before pushing or publishing

1. Make the requested graphic changes with Ross. Replace demo tiles with separately approved public derivatives and captions. Strip EXIF/GPS/XMP from new derivatives and verify the visual orientation. Keep originals, uploads, and private review data out of public Git history.
2. Confirm location, training schedule, and preferred contact/CTA with Professor Torres (via Ross). Remove the draft note from the Contact block after confirmation.
3. Walk through iPhone Safari and desktop. Check pinch/pan/close, zoom-out alignment, rotation, normal scrolling, keyboard, reduced motion, and low-bandwidth first entry.
4. Use a fresh release branch and review an exact diff from GitHub `main`; preserve the current Pages CNAME, production source and rollback commit. This local scaffold is not yet a PR or a deployment.
5. When the production copy is approved, remove the **production copy’s** noindex directive and add the canonical sitemap URL in the public `robots.txt`, then confirm the public root, image URL, metadata and schema. Inspect actual search and social previews only after launch; standalone/private builds cannot prove crawler visibility.
6. Do not enable analytics until Ross approves the container, tracking purposes, tag review, and consent behavior. Do not add a form unless its owner and data handling are settled.
