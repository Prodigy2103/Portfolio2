# Portfolio2 Design System (`DESIGN.md`)

**Direction:** Monochrome Carbon & Hairlines (`#09090b` / `#111114` / `#fafafa`).  
No violet/cyan AI gradients, no decorative glow orbs, no one-sided colored bars on rounded cards.

## 1. Color & Contrast Tokens (`src/styles.scss`)

| Token | Value | Role | WCAG 2.2 AA Contrast |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#09090b` | Root canvas (Carbon) | Base |
| `--bg-surface` | `#111114` | Elevated sections / panels | Base |
| `--bg-card` | `#141417` | Sharp container surface | Base |
| `--bg-card-hover` | `#1c1c21` | Hover surface | Base |
| `--text-primary` | `#fafafa` | Primary copy & headings | ~19.5:1 on `#09090b` |
| `--text-secondary` | `#a1a1aa` | Secondary body copy | ~7.4:1 on `#09090b` |
| `--text-muted` | `#8b8b96` | Labels, metadata, captions | ~5.6:1 on `#09090b` |
| `--text-inverse` | `#09090b` | Text on `#fafafa` primary buttons | ~19.5:1 |
| `--accent-primary` | `#fafafa` | Primary CTA & active focus ring | ~19.5:1 |
| `--accent-hover` | `#e4e4e7` | Hover state for primary CTA | ~15.8:1 |
| `--border-subtle` | `rgba(255, 255, 255, 0.09)` | Crisp `1px` hairlines | — |
| `--border-medium` | `rgba(255, 255, 255, 0.24)` | Active / hover hairlines | — |

## 2. Typography & Scale

* `--font-display` & `--font-body`: `"BriGro", system-ui, sans-serif` (max 2 families).
* Headings: `letter-spacing: -0.02em;`, balanced measure.
* Body: `line-height: 1.65;`, max measure `65ch–75ch`.

## 3. Motion & Browser Surfaces

* GPU-only transitions (`transform`, `opacity`, `border-color`, `background-color`) at `200ms cubic-bezier(0.4, 0, 0.2, 1)`.
* Selection themed: `#fafafa` background with `#09090b` ink.
