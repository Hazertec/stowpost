# STOWPOST Brand Identity & Visual Design System

**Generated & Verified via OriginSpark-MCP (`brand-studio` & `quality-studio`)**

---

## 1. Visual Philosophy & Source-of-Truth Anchors

STOWPOST's visual system derives directly from two approved brand source masters stored in [`brand-source/original/`](../../brand-source/original/):

1. **Primary Segmented `S` Monogram** (`stowpost-mark-source.jpg`, `1254×1254`, `1.0:1`): Dual interlocking C-hooks separated by a clean 45° diagonal channel in **Vermilion Ember (`#FF480E`)** paired with heavy uppercase geometric display **`STOWPOST`** ink (`#111011`).
2. **Modular Hardware Node Banner** (`stowpost-banner-source.jpg`, `1734×907`, `1.912:1`): Stacked anodized aluminum plate, translucent amber acrylic core (`#D0A276`), and vented matte obsidian chassis (`#12100F`) on warm alabaster (`#FEF6EB`).

### Anti-Generic Styling Rules

- **No AI clichés**: Zero purple-to-cyan gradients, zero neon outer glows, zero glassmorphism blurs, zero floating decorative blobs or generic robot illustrations.
- **Physical industrial materials**: Light mode mimics warm anodized paper (`#F7F3EC` / `#FAF6F0`); dark mode mimics matte vented anodized aluminum (`#12100F` / `#191716`) with amber/ember LED status accents (`#FF6B3D`).
- **Functional Restraint**: Crisp `4–5px` control radii, `1px` warm hairline borders (`#DDD4C8` / `#2D2824`), tabular monospace numbers (`IBM Plex Mono`) for byte sizes, hashes, latencies, and ports.

---

## 2. Color System & WCAG 2.2 AA Contrast Verification

| Role | Light Mode Token | Dark Mode Token | Measured Contrast | Usage Rule |
| --- | --- | --- | --- | --- |
| **Workspace Canvas** | `#F7F3EC` | `#12100F` | Baseline surface | App shell viewport, rail, split gutters |
| **Primary Card Surface** | `#FAF6F0` | `#191716` | **17.64:1** (Light text) / **16.6:1** (Dark text) | Panels, Explorer table, Editor frame, Inspector |
| **Recessed Tray Surface** | `#EFE9DF` | `#221F1D` | Structural hierarchy | Nav rail, status bar, table headers, tabs |
| **Primary Ink** | `#111011` | `#F5EFE6` | `>= 16.6:1` | Headings, wordmarks, file names, data values |
| **Secondary / Muted Ink** | `#574D46` | `#B3A79C` | `>= 6.8:1` | Timestamps, secondary metadata, inactive labels |
| **Structural Border** | `#DDD4C8` | `#2D2824` | Crisp separation | `1px solid` grid lines, resize handles, inputs |
| **Brand Mark Accent** | `#FF480E` | `#FF480E` | Graphical mark | Pure-vector `S` symbol, status LEDs, focus graphics (never small body text on light!) |
| **WCAG-AA Action Accent** | `#B5330A` (links) / `#C43B10` (buttons + `#FFF`) | `#FF6B3D` (links) / `#C43B10` (buttons) | **5.67:1** (`#B5330A` on `#FAF6F0`) · **5.28:1** (`#FFF` on `#C43B10`) · **6.31:1** (`#FF6B3D` on `#191716`) | Links, active nav highlights, primary CTAs, focus rings |
| **Selection Tint** | `#FDE6DC` | `#3D1D14` | Distinct active row | Selected files, active tabs, command palette focus |

> **Why `#FF480E` is separated from link/text `#B5330A`:** OriginSpark-MCP's luminance analyzer measured `#FF480E` at `3.40:1` on `#FFFFFF`. Reserving `#FF480E` for large graphical marks/plates while anchoring small UI text/links to `#B5330A` (`5.67:1`) and button fills to `#C43B10` (`5.28:1` with white text) achieves 100% WCAG 2.2 AA compliance without muddying the signature vermilion emblem.

---

## 3. Pure-Vector Mark & Typography Rules

- **Mark Clear Space:** Minimum margin equal to **20% of total mark width** around the `S` icon; never stretch non-uniformly or alter the 45° diagonal spine gap.
- **Pure-Vector Compliance:** Every SVG under `public/brand/logos/` and `apps/console/public/favicon.svg` uses clean `<path>` primitives (`<= 900` bytes), sanitized with `defusedxml` with zero `<script>`, `<foreignObject>`, event handlers, or embedded bitmaps.
- **Typography Scale (OFL-1.1 / Open Fonts):**
  - Display / Brand Lockups: `Space Grotesk`, `IBM Plex Sans`, `Inter`, sans-serif
  - Console UI & Body: `IBM Plex Sans`, `Inter`, system-ui (`13px` base)
  - Operational & Data Mono: `IBM Plex Mono`, `Geist Mono`, monospace (`font-variant-numeric: tabular-nums`)

---

## 4. Generated Deliverables & QA Evidence

| Asset Group | Output Path | Verified Details |
| --- | --- | --- |
| **15 Pure-Vector Logo SVGs** | `public/brand/logos/*.svg` | `logo-primary.svg` (`776 B`), `logo-symbol.svg` (`432 B`), dark/light/white/black/outline/watermark/stacked/compact/admin |
| **Icons (Web, PWA, Android, iOS, Desktop)** | `public/brand/icons/`, `public/brand/app/` | `favicon.svg` (`487 B`), `favicon.ico`, `app-icon.icns`, `apple-touch-icon.png`, `icon-{72..512}.png`, maskable, Android adaptive |
| **Hardware Banners & Social Previews** | `public/brand/banners/`, `public/brand/social/` | Desktop (`73 KB`), Tablet (`42 KB`), Mobile (`35 KB`), Ultrawide (`80 KB`), OG/GitHub (`1280×640`), LinkedIn, X, YouTube |
| **Motion Loader** | `public/brand/animations/` | `logo-loading.svg` (`558 B`), `stowpost-loader.lottie` (`704 B`), `stowpost-loader.json` |
| **Design Tokens & Brand Book** | `public/brand/guidelines/` | `design-tokens.json`, `colours.json`, `typography.json`, `brand-guidelines.pdf`, `asset-manifest.json` |
| **QA Contact Sheets & Archive** | `brand-source/previews/`, `stowpost-brand-assets.zip` | **84/84 public files passed** Quality Studio validation (`0` issues, `0` budget failures) |
