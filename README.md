# Jujitsu Master · Professor Daniel Torres

DanTor Ryu JuJitsu / MMA — Founded by Professor Daniel Torres, 10th Degree Judan Red Belt.

This site introduces Professor Torres, his 50+ years in martial arts, and the system he teaches. The published site uses a scroll-driven training sequence. A separate dojo and photo-mosaic prototype is in review for iPhone and desktop.

[Visit www.jujitsumaster.com](https://www.jujitsumaster.com/)

## Local preview

From the repository root, serve the static files with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/). On Windows, use `py` in place of `python3`. No build step is required. The page loads Google Fonts, Lenis, GSAP, and ScrollTrigger from external services.

## Published site

Scrolling advances a canvas through 121 WebP frames of a training demonstration. GitHub Pages serves the site over HTTPS at the custom domain.

| Path | Purpose |
| --- | --- |
| [index.html](index.html) | Production entry point, page copy, navigation, and external dependencies |
| [css/style.css](css/style.css) | Typography, layout, and responsive styles |
| [js/app.js](js/app.js) | Frame loading, canvas sizing, and scroll animation |
| [frames/](frames/) | Numbered WebP sequence. Keep the numbering and `FRAME_COUNT` in sync when changing it. |
| [CNAME](CNAME) | Custom domain for GitHub Pages |

## Dojo and photo-mosaic prototype

**Review checkpoint · November 30, 2026.** Open the standalone review file `Jujitsumaster-Mosaic-Mockup.html` to try the proposed landing experience. Its companion `Dojo-Composite-Plates.zip` contains the clean dojo, transparent standing figure, and composite reference still. The review files are maintained separately from this repository.

- **Approach.** Scrolling carries the visitor across the mat as text passes on alternating sides. The dojo and standing figure use separate layers.
- **Portrait handoff.** The camera settles before the approved headshot fades in. The faces align in size and position, and the portrait edges blend into the room.
- **Photo discovery.** Wheel or pinch toward a point on the portrait, pan across the mosaic, and select a photograph. Closing a photo restores the previous view. Zooming out from an off-center tile eases the mosaic back into alignment with the underlying portrait.
- **Navigation and motion.** About, Programs, and Train With Us provide direct destinations. Visitors can pause the entrance loop or use the reduced-motion layout to access the photos.

## Photo intake and next review

The prototype uses demonstration imagery. The intended workflow lets Professor Torres bulk-upload originals privately from his iPhone or computer. Keep originals and intake access details private. Publish approved, re-encoded copies with embedded metadata removed, including GPS coordinates. Use approved captions for names, places, dates, and stories.

The next review is a physical iPhone walkthrough, especially the pinch midpoint, off-center zoom-out, and photo close behavior. Before production integration, confirm the Professor’s upload access and replace the demonstration tiles with approved photographs.

**Topics** · `jujitsu` · `martial-arts` · `photo-mosaic` · `scroll-animation` · `html5-canvas` · `gsap` · `github-pages`
