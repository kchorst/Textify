# Textify

Problem: Persisting raw image pixel arrays inside Chrome extensions quickly hits local storage quotas on media-heavy pages.

Architecture: Offscreen HTML5 Canvas downsampling and JPEG data-URL compression prior to chrome.storage.local persistence.

Metric: 40–80× smaller storage footprint per image with smooth in-place ASCII rendering.

**Version 4.48.0 — stable release**

Textify is a Manifest V3 browser extension that converts images found on webpages into stylized text and graphic renditions. It runs locally in the browser and includes ten transformation modes:

- **BW** — monochrome ASCII text
- **Color ASCII** — ASCII characters colored from the source image
- **Color Block** — full block characters colored from the source image
- **Half-Tone** — circular halftone dots with palette and color-improvement controls
- **Glitch** — red/cyan bar treatment
- **Stipple** — four dot-distribution styles
- **Single-Line** — four TSP/continuous-line styles
- **Custom** — configurable block density, orientation, spacing, and colors
- **Comic Pop** — classic comic-ink illustration with limited plate colors, region-aware Ben-Day dots whose size responds to tone, and strong contours
- **Pop Art** — color-screenprint treatment with Single, 2 × 2, and 3 × 3 views and a selectable panel-to-Single workflow

## Release status

**4.48.0 is a release candidate awaiting final Chrome extension acceptance.** It branches from the accepted **4.47.1** baseline and adds Comic Pop and Pop Art without changing established Stipple, Single-Line/TSP, Half-Tone, or legacy processing. The earlier 4.47.1 release is the stable fallback until the final gate is signed off. Warhol panel selection and portrait defaults received user visual approval; testing evidence and open gates are in `QA_REPORT.md`.

## Install from source

1. Download or clone this repository.
2. Open your Chromium-based browser's Extensions page.
3. Enable **Developer mode**.
4. Choose **Load unpacked**.
5. Select the repository folder containing `manifest.json`.
6. Open a normal webpage containing images.
7. Click the Textify toolbar icon, then click a highlighted image.

Textify ignores images smaller than 100 × 100 pixels. Images larger than 1000 pixels on their longest side are downscaled for processing.

## Shared controls

The release UI keeps **Width**, **Contrast**, and **Zoom** together in a fixed standard-control group. Transformation-specific controls are grouped separately, and color controls are grouped at the bottom. **Negative** and **Transparent PNG** are toggle buttons rather than standalone checkbox rows.

Zoom is presentation-only for Stipple and Single-Line: changing Zoom does not recompute vector geometry.

## Stipple styles

1. Classic / Adaptive
2. Blue Noise / Poisson
3. Dithered / Bayer
4. Structure / Contour

The browser-qualified Blue Noise reset is 23,500 dots, dot size 0.8, contrast 0.7, zoom 35%, width 100%, spacing 27.

## Single-Line / TSP styles

1. Classic / Marilyn
2. Voronoi / Organic
3. Dithered / Maze
4. Textured / Directional

Browser-qualified release resets include:

- Classic / Marilyn: 22,006 cities, 0.45 line width, contrast 0.8, zoom 40%, Tone Support 100, Feature Detail 100.
- Voronoi / Organic: 11,225 cities, 0.95 line width, contrast 3.0, zoom 40%, Tone Contrast 100, Smoothness 100.
- Dithered / Maze: 11,000 cities, 1.0 line width, contrast 1.3, zoom 100%.
- Textured / Directional: 12,000 cities, 1.20 line width, contrast 1.4, zoom 30%, Direction Strength 65, Texture Scale 50.

## Exports

- **Copy** copies text or rendered HTML markup. For Stipple and Single-Line artwork, use PNG or HTML export.
- **Save .txt** is available for BW ASCII.
- **Save .html** creates a self-contained HTML rendition; vector modes embed a PNG image.
- **Save .png** exports a raster image of the current transformation.
- Half-Tone can export PNG with a transparent background.

## Permissions

Textify requests only:

- `activeTab` — access the page after the user clicks the toolbar icon
- `scripting` — inject the image-selection overlay
- `storage` — transfer the selected image to the output tab and remember settings

There are no analytics, trackers, remote APIs, or network requests in the runtime code. See `PRIVACY.md`.

## Documentation

- `USERSGUIDE.md` — user operation and controls
- `PROCESS.md` — complete image-to-output transformation pipeline
- `QA_REPORT.md` — final technical qualification results
- `RELEASE_ACCEPTANCE.md` — release gate decision
- `RELEASE_NOTES.md` — final release changes
- `REFERENCES_AND_INFLUENCES.md` — research lineage, visual references, algorithmic influences, and development process
- `ACKNOWLEDGMENTS.md` and `THIRD_PARTY_NOTICES.md` — attribution and bundled-dependency status
- `LICENSE.md` — license notice
- `SHA256SUMS.txt` — integrity hashes for the release source files

## Research and artistic lineage

The Stipple and Single-Line/TSP features were developed in conversation with established work on weighted Voronoi stippling, ordered dithering, and TSP art, plus development-only portrait references used for visual qualification. `REFERENCES_AND_INFLUENCES.md` explains what influenced Textify, what was implemented independently, how the Marilyn/Audrey/Rai reference images were used, and where the release intentionally diverges from classical closed-tour TSP art.

## License

Textify is distributed under the **PolyForm Noncommercial License 1.0.0**. See `LICENSE.md`.


## 4.48.0 release-candidate features — Comic Pop and Pop Art

Two independent, browser-native renderers were added without rewriting existing transformation algorithms. Comic Pop uses simplified color regions, luminance-sensitive Ben-Day-style dots, and gradient-informed outlines. Pop Art uses screenprint-inspired posterization, vivid color palettes, texture, and optional single, 2×2, or 3×3 panels. Both inherit the common Width, Contrast, Zoom, HTML and PNG export paths and have dedicated half-width controls.

**Status: release candidate, pending final Chrome QA.** Default rendering quality across varied photographs and complete browser extension regression testing are not yet certified. Keep 4.47.1 as the accepted release until visual review and sign-off.

## Version 4.48.0 new modes

**Comic Pop** uses a limited comic-print palette with flat regions, dark ink outlines, selectively placed red or blue Ben-Day dots, and dot sizes that increase as the printable region darkens. Controls: Dot Size, Dot Spacing, Outline Strength, Color Simplification, and Detail Preservation. Existing Width, Contrast, Zoom and PNG/HTML export behaviors apply. No portrait detector or server processing is involved.

**Pop Art** uses bold posterized screenprint color treatments. Controls: Color Levels, Color Intensity, Graphic Contrast, Print Texture, Detail Preservation and Panels (Single, 2 × 2, 3 × 3). For a grid, click a panel for a prominent selection marker, choose **Make panel N Single** above the image (or double-click the panel). **Back to Grid** returns to the same grid. Selected panel colors are deterministic; PNG/HTML exports use the selected Single output. The selection is per image session, not a new global default.

## GitHub publishing checklist

Before marking 4.48.0 stable, confirm the Chrome UI, all existing mode defaults, PNG/HTML exports, load-unpacked installation, no unexpected console errors, and release-candidate QA sign-off. Tag `v4.48.0` only after acceptance. See `QA_REPORT.md` and `RELEASE_NOTES_4.48.0.md`. The archive excludes caches, generated test images, repository history, and old RC distributions.
