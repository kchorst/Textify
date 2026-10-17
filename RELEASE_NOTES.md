# Textify 4.48.0 — Release Notes

**Release:** v4.48.0  
**Date:** 2026-10-17  
**Previous stable baseline:** v4.47.1

## Added

- **Comic Pop (Lichtenstein-inspired):** a restricted bright print palette, region-aware flat-color plates, strong dark contours, and regular Ben-Day dots that grow in darker printable tones and shrink in lighter tones. Defaults were tested on several portraits, including a difficult low-key portrait.
- **Pop Art (Warhol-inspired):** vivid screenprint palette treatment with Single, 2×2, and 3×3 views.
- **Warhol panel selector:** click a tile for a prominent selection highlight and promote it to Single using **Make panel Single** (or double-click). **Back to Grid** restores the collage. The selected tile palette is preserved, including for exports.
- New-mode controls use the established Textify half-width control layout and shared preview/export conventions.

## Preserved

- Existing BW ASCII, Color ASCII, Color Block, Half-Tone, Glitch, Stipple (four styles), Single-Line/TSP (four styles), and Custom modes.
- Browser-local processing and Chrome Manifest V3 architecture.
- Existing licensing, attribution, privacy documentation, and PNG/HTML export facilities.

## Qualification and limitations

- Automated syntax, deterministic renderer, control-effect, Warhol panel equivalence, and browser rendering checks were reported during RC1 QA.
- User verified that the extension loads, generated/exported Comic Pop PNG and self-contained HTML, Width and Zoom work, and legacy modes render in Chrome. Warhol selection was separately accepted.
- Submitted examples support visual acceptance, but an exhaustive pixel-for-pixel regression of all legacy variants against 4.47.1 was **not** performed. Do not interpret functional evidence as identical output across all existing modes.
- No substantive renderer changes were made when promoting RC1 to 4.48.0.
