# Textify 4.48.0 — Release QA

**Tested:** 2026-10-17. **Baseline:** 4.47.1. **Status:** Release packaging approved on available automated and user-supplied functional/visual evidence; exhaustive legacy pixel-regression not performed.

## Automated checks

- PASS — unchanged_content.js
- PASS — unchanged_content.css
- PASS — unchanged_background.js
- PASS — syntax_output.js
- PASS — syntax_pop-renderers.js
- PASS — syntax_background.js
- PASS — syntax_content.js
- PASS — manifest_v3_version
- PASS — scripts_in_html
- PASS — mode_controls_in_html
- PASS — exports_routes_present
- PASS — warhol_selector_present
- PASS — no_server_dependencies
- PASS — comic-pop_dimensions
- PASS — comic-pop_deterministic
- PASS — comic-pop_png
- PASS — pop-art_dimensions
- PASS — pop-art_deterministic
- PASS — pop-art_png
- PASS — grid_dimensions
- PASS — panel_matches
- PASS — dot_control_changes_output
- PASS — spacing_control_changes_output
- PASS — outline_control_changes_output
- PASS — detail_control_changes_output
- PASS — color_control_changes_output
- PASS — pop_intensity_changes_output

## Headless Chromium processing benchmarks (illustrative milliseconds; machine-dependent)

- comic-pop_320: 154 ms
- pop-art_320: 37 ms
- comic-pop_640: 163 ms
- pop-art_640: 135 ms
- comic-pop_1000: 353 ms
- pop-art_1000: 434 ms

## Limits and remaining manual release gates

- Browser renderer tests used a local image fixture in headless Chromium, not the entire installed extension workflow.
- Confirm `chrome://extensions` Load unpacked and service worker activation on normal webpages, then image capture and tab opening.
- Confirm all four Stipple and all four Single-Line styles plus BW/ASCII, Color ASCII, Color Block, Half-Tone, Glitch and Custom with unchanged default appearance versus 4.47.1 screenshots. Core capture/background scripts were hash-identical to the baseline, but the complete output script has additive changes and requires visual regression.
- Confirm Warhol Single/2×2/3×3: click selection outline, Make Single, double-click, Back to Grid, and PNG/HTML export of the selected panel in Chrome. Exact 3×3 grid-to-Single pixel equality passed unit test.
- Confirm Comic Pop defaults with Jenna, earlier portraits, a dark nonportrait and a low-contrast image; verify variable Ben-Day sizes and facial/detail preservation.
- Verify zoom/width, reset, all mode sliders, save/export on actual extension UI, no uncaught console exceptions, and no excessive memory spikes after repeated mode switching.
- Do not tag/release `v4.48.0` until these manual checks are complete and owner accepts.

## Source integrity

The candidate source retains 4.47.1 content.js, content.css and background.js byte-for-byte. No runtime package manager or server is added. All new processing lives in pop-renderers.js, with additive UI/dispatch code in output.js, output.html, and output.css.


## Manual user-side acceptance update (2026-10-17)

- PASS (user-confirmed): Chrome extension loaded and output modes rendered.
- PASS (user-confirmed): Width and Zoom work.
- PASS (user-provided exports): Comic Pop PNG image and a self-contained HTML export were submitted.
- PASS (visual review): multiple portraits including difficult dark image; Comic Pop default accepted.
- PASS (user-accepted): Warhol panel selection and color-preserving promotion to Single.
- PASS (functional rendering evidence): Stipple, Single-Line/TSP, Half-Tone, ASCII, and other prior modes represented in submitted rendered images.
- LIMITATION: exhaustive output identity vs 4.47.1, every legacy sub-style, memory/stress tests and browser console sweeps are not evidenced and are not claimed as passed.

## Packaging audit

- Source files are identical to RC1; only release documentation wording and records updated.
- Manifest version set to 4.48.0.
- No test images or generated working artifacts included.
