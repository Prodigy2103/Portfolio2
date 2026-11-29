# Portfolio2 Design System (`DESIGN.md`)

Single Source of Truth für Farben, Typografie, Spacing und Motion nach WCAG 2.2 AA und Vercel Design Standards.

## 1. Farb- & Kontrast-Tokens (`src/styles.scss`)

| Token | Wert | Zweck | WCAG 2.2 AA Kontrast |
| :--- | :--- | :--- | :--- |
| `--bg-primary` | `#0b0f17` | Root-Hintergrund | Basis |
| `--bg-surface` | `#0f172a` | Karten- und Panel-Oberflächen | Basis |
| `--bg-card` | `rgba(15, 23, 42, 0.82)` | Subtile Oberflächen-Tiefe | Basis |
| `--bg-card-hover` | `rgba(30, 41, 59, 0.9)` | Hover-Oberfläche | Basis |
| `--text-primary` | `#f8fafc` | Primärer Fließtext & Headings | ~18.6:1 auf `#0b0f17` |
| `--text-secondary` | `#94a3b8` | Sekundärer Fließtext | ~7.6:1 auf `#0b0f17` |
| `--text-muted` | `#8596ab` | Overlines, Labels, Meta-Text | ~5.8:1 auf `#0b0f17` / ~5.4:1 auf `#0f172a` |
| `--accent-primary` | `#8b5cf6` | Primärer Akzent (Border, aktive States) | Dekorativ / Focus |
| `--accent-hover` | `#a855f7` | Hover-Akzent | Dekorativ |
| `--border-subtle` | `rgba(255, 255, 255, 0.08)` | Gestochen scharfe `1px`-Kanten | — |
| `--border-medium` | `rgba(139, 92, 246, 0.4)` | Aktive/Hover-Kanten | — |

## 2. Typografie (Maximal 2 Familien)

* `--font-display`: `"BriGro", system-ui, sans-serif` (Headings mit `letter-spacing: -0.02em`)
* `--font-body`: `"BriGro", system-ui, sans-serif` (Body mit `line-height: 1.6`)

## 3. Spacing (8pt-Skala)

Ausschließlich Vielfache von `8px` (`0.5rem`, `1rem`, `1.5rem`, `2rem`, `3rem`, `4rem`) für Padding, Margin und Grid-Gaps.

## 4. Motion & Micro-Interactions

* Nur GPU-Eigenschaften animieren: `transform`, `opacity` (plus dezentes `border-color` / `background-color`).
* Dauer: `150ms–250ms` mit `cubic-bezier(0.4, 0, 0.2, 1)` (`--transition-fast`).
* Keine großflächigen Neon-Glows oder `transition: all`.
