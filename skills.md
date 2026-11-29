# Portfolio2 – Projektbezogene Skills & Richtlinien

Dieses Dokument fasst die für **Portfolio2** aktiven Skills, Design-Standards und Audit-Werkzeuge zusammen.

---

## 1. Lokale & Spezifische Skills

* **Rezan Motion & Color Transfer (`skills/rezan-motion-theme.md`):** Extraktion und Implementierung von komplexen UI-Animationen, Easing-Kurven und sekundären Farb-Tokens von `work.rezan.me`.
* **Design System Baseline (`DESIGN.md`):** Single Source of Truth für Farben, Typografie (`BriGro`), Spacing (8pt-Skala) und GPU-Transitions (150–250ms).
* **UI & Anti-UI-Slop Audit (`docs/UI_AUDIT_PORTFOLIO.md`):** Detaillierter Audit-Bericht mit Arbeitspaketen (Paket 1: Projects SVG-Icons, Paket 2: Footer SVGs, Paket 3: Token-Parität).

---

## 2. Global Verfügbare Audit- & Design-Skills

* **`anti-ui-slop` (`C:\Users\marcu\.gemini\config\skills\anti-ui-slop`):** Beseitigt generischen KI-Look, verbietet klischeehafte Mesh-Gradients und erzwingt scharfe `1px solid var(--border-subtle)` Kanten.
* **`web-design-guidelines` (`C:\Users\marcu\.gemini\config\skills\web-design-guidelines`):** Offizielle Vercel Interface Guidelines (A11y, Focus-States `:focus-visible`, Semantic HTML vor ARIA, Forms).
* **`impeccable` (`C:\Users\marcu\.gemini\config\skills\impeccable`):** Frontend-Craftsmanship im Modus *Experience* für Portfolios und Showcases.
* **`ai-seo-and-audit` (`C:\Users\marcu\.gemini\config\skills\ai-seo-and-audit`):** Dual-Engine Audit für Google SEO (Lighthouse/JSON-LD) und AI-Suche (ChatGPT Search, Perplexity).
* **`grill-me` & `grilling` (`C:\Users\marcu\.gemini\config\skills\grilling`):** Socratic Architecture Interview zur Absicherung neuer Features vor dem Coden (`/grill-me`).

---

## 3. Workflow-Trigger für Portfolio2

* `Starte UI-Refactoring Paket 1` (Startet automatisches Handoff an Roo Code für SVG-Pfeile & Tokenisierung)
* `Prüfe Web-Design-Guidelines` (Scannt HTML/SCSS nach Vercel A11y & Motion Regeln)
* `Starte SEO-Audit` (Prüft Metadaten, JSON-LD Schema und Answer-Engine-Readiness)
* `/grill-me` (Stress-Test für neue Portfolio-Features)
