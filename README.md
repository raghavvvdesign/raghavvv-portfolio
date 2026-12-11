# Raghav Goyal | Portfolio

My portfolio, rebuilt from my Framer site as a plain static site so it runs free on GitHub Pages with no watermark.

## Change content
Everything (text, projects, images, links) lives in `assets/js/data.js`.
- Edit a project's text or swap an image link, then push.
- Home layout is the `grid` list in `SITE`: `pair` (two side by side), `wide` (full width), plus the `about`, `index` and `experience` blocks.
- Adding a new project: add it to `PROJECTS`, then copy any folder in `projects/` to `projects/<new-slug>/` and change `data-slug` in its `index.html`.

## What's moving
- Smooth scroll: Lenis
- Scroll animations: GSAP + ScrollTrigger (both in `assets/vendor`, no CDN)
- Loader with counter (first visit per session), pink page wipe between pages
- Hero shrinks into a rounded card while the headline scatters
- Tiles reveal from a clipped inset, images parallax and skew with scroll speed
- Word-by-word scrub reveal on the about, bio and case study text
- Services marquee that speeds up and flips with your scroll
- Pinned horizontal "All work" strip (stacks vertically on phones)
- Custom cursor, "View" bubble on projects, magnetic buttons
- Respects reduced motion settings

Images are served from Framer's CDN (framerusercontent.com).
