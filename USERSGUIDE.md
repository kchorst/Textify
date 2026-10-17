# Textify User Guide

**Version 4.48.0 — stable release**

## 1. Select an image

Open a webpage and click the Textify toolbar icon. Textify overlays eligible images with a selectable target. Click the image you want to transform.

Eligible images must be at least 100 × 100 pixels. If the source image is larger than 1000 pixels on its longest side, Textify scales it down before processing. Browser security can prevent capture of some cross-origin images; Textify reports this rather than sending the image elsewhere.

The selected image opens in a new Textify output tab.

## 2. Control layout

The controls are deliberately grouped in the same hierarchy across modes.

### Standard controls

- **Width** — changes the working/output width. In vector modes it changes backing/export size without changing the underlying source-coordinate geometry.
- **Contrast** — changes tonal separation before the transformation algorithm uses luminance.
- **Zoom** — changes preview scale. In Stipple and Single-Line it is display-only and does not regenerate geometry.

### Transformation controls

Each mode's unique controls are grouped together: detail/count/cities first, then style and size, then tone or structure controls.

### Color controls

Foreground, pen/dot, background, palette, and related choices are grouped at the bottom.

### Utility buttons

- **Negative** is the vector-tone reverse used by **Stipple** and **Single-Line/TSP**; it also reverses their selected foreground/background treatment. BW uses its separate **Invert** control. Other non-vector modes retain their own existing tone/color behavior.
- **Transparent PNG** appears in Half-Tone and toggles transparent PNG export.
- **Reset** returns the current mode or selected style to its calibrated release default.

## 3. Modes

### BW

Creates monochrome ASCII art. Font Size, Width, Contrast, and Zoom control the text grid and display. **Invert** flips the BW character-tone mapping. Save as TXT, HTML, or PNG.

### Color ASCII

Uses the same character-density logic as BW but colors each character from the corresponding image sample.

### Color Block

Uses full block characters colored from the source image. This emphasizes image color rather than character shape.

### Half-Tone

Creates circular dots in a regular cell field. Controls include:

- Halftone Size
- Color Improvement
- Improvement Level
- Overall Style
- Halftone Color palette or source-image colors
- Background Color
- Transparent PNG

### Glitch

Builds red/cyan horizontal bar patterns. Spacer Rows adds separation between rows.

### Custom

Builds colored rectangular blocks. Controls include Row Density, Col Density, H Gap, Orientation, Spacer Rows, Block Colors, and Background. Coarse/Medium/Fine presets are available for row and column density.

## 4. Stipple

Choose one of four styles.

| Style | Release reset |
|---|---|
| Classic / Adaptive | 16,000 dots; dot size 0.7; contrast 1.4; width 100%; zoom 100%; Relaxation 50 |
| Blue Noise / Poisson | 23,500 dots; dot size 0.8; contrast 0.7; width 100%; zoom 35%; Spacing 27 |
| Dithered / Bayer | 16,000 dots; dot size 0.7; contrast 1.2; width 100%; zoom 100%; Tone Contrast 50 |
| Structure / Contour | 16,000 dots; dot size 0.7; contrast 1.5; width 100%; zoom 100%; Structure Emphasis 50 |

Blue Noise has an extended count range up to 40,000 so the calibrated 23,500-dot default still leaves useful headroom.

Dot Size changes appearance, not the point placement itself.

## 5. Single-Line / TSP

Each style first creates image-dependent cities, then routes one continuous open path through them.

| Style | Release reset |
|---|---|
| Classic / Marilyn | 22,006 cities; line 0.45; contrast 0.8; zoom 40%; Tone Support 100; Feature Detail 100 |
| Voronoi / Organic | 11,225 cities; line 0.95; contrast 3.0; zoom 40%; Tone Contrast 100; Smoothness 100 |
| Dithered / Maze | 11,000 cities; line 1.0; contrast 1.3; zoom 100%; Tone Contrast 50; Pattern Strength 50 |
| Textured / Directional | 12,000 cities; line 1.20; contrast 1.4; zoom 30%; Direction Strength 65; Texture Scale 50 |

Classic city count extends to 40,000. Classic Tone Support/Feature Detail and Voronoi Tone Contrast/Smoothness extend to 160; the calibrated value 100 remains the release default.

Line Width changes the stroke appearance and does not participate in city placement or TSP routing.

## 6. Reset behavior

Reset keeps the currently selected Stipple or Single-Line style and restores that style's calibrated values, including style-specific Contrast and Zoom. Vector geometry caches are cleared so Reset gives a reproducible baseline.

For the non-vector modes, Reset restores that mode's standard settings.

## 7. Saving

- **Copy**: copies BW text or the current HTML markup. Use PNG/HTML for Stipple and Single-Line artwork.
- **Save .txt**: BW only.
- **Save .html**: saves a self-contained output page. Stipple and Single-Line are embedded as PNG data.
- **Save .png**: saves the current visual output as an image.

## 8. Performance

Stipple and especially TSP modes can be computationally heavier than text modes because they generate thousands of points and optimize geometry. High city/dot counts can take longer. The release defaults are calibrated for the accepted output; raise counts deliberately.
## 9. Further reading: algorithms and influences

Users interested in how the artwork is generated can read `PROCESS.md` for the exact release pipeline and `REFERENCES_AND_INFLUENCES.md` for the research lineage, public implementation references, artistic influences, development reference images, and the design decisions behind the four Stipple and four Single-Line styles.



## 4.48.0 release-candidate features — Comic Pop and Pop Art

Two independent, browser-native renderers were added without rewriting existing transformation algorithms. Comic Pop uses simplified color regions, luminance-sensitive Ben-Day-style dots, and gradient-informed outlines. Pop Art uses screenprint-inspired posterization, vivid color palettes, texture, and optional single, 2×2, or 3×3 panels. Both inherit the common Width, Contrast, Zoom, HTML and PNG export paths and have dedicated half-width controls.

**Status: release candidate, pending final Chrome QA.** Default rendering quality across varied photographs and complete browser extension regression testing are not yet certified. Keep 4.47.1 as the accepted release until visual review and sign-off.

## 6. Comic Pop / Lichtenstein-inspired

Click **Comic Pop** to transform the chosen image into a comic-print illustration. The default uses a deliberately limited set of flat colors (black, cream, red, yellow, blue, pale pink and restrained auburn) with graphic contours. Red or blue Ben-Day dots are selectively printed over eligible regions: smaller for lighter tones, larger for darker printable midtones. Flat highlights and dense ink regions can remain undotted. Dots use a regular grid, not stipple/random placement. Defaults are calibrated; controls refine artistic preferences rather than repairing the output.

- **Dot Size** adjusts printed dot diameter; **Dot Spacing** adjusts the screen lattice.
- **Outline Strength** changes the emphasis of graphic contours.
- **Color Simplification** reduces available color groups.
- **Detail Preservation** adjusts the contour/structure emphasis.
- Shared **Width**, **Contrast**, and **Zoom** are available in the standard group. PNG and HTML exports work through the existing export actions.

## 7. Pop Art / Warhol-inspired

Click **Pop Art** to use bright graphic screenprint-like color combinations. Adjust **Color Levels**, **Color Intensity**, **Graphic Contrast**, **Print Texture**, and **Detail Preservation**. Choose **Panels**: Single, 2 × 2, or 3 × 3.

**Promote your favorite grid panel to Single:**

1. Choose a 2 × 2 or 3 × 3 grid and render.
2. Click a panel: a prominent yellow outline and panel number mark your choice.
3. Click **Make panel N Single** in the toolbar above the image, or double-click the panel.
4. The selected panel fills the Single view with its exact palette rather than getting a newly randomized palette.
5. Use **Back to Grid** to return to the original multiple-panel arrangement. Export PNG or HTML to save the currently displayed view.

The chosen panel affects the current image session only; it does not permanently overwrite the factory Single default. **Reset** restores calibrated controls.

## 8. 4.48.0 release candidate notes

No cloud account, external art API, or server rendering is required. If no output appears after switching modes, reload the extension and confirm the originating webpage permits image capture. The file `QA_REPORT.md` distinguishes automated checks from Chrome manual-acceptance gates.
