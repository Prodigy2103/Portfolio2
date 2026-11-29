# Kombiniertes Frontend- & SEO-Audit: Portfolio2 (`marcus-guehne.com`)

**Audit-Datum:** 29.11.2026  
**Scope:** `src/app/`, `src/styles.scss`, `src/index.html`, `public/i18n/`, `public/robot.txt`  
**Referenz-Standards:** `anti-ui-slop` (Vercel & Dieter-Rams-Designstandards), WCAG 2.2 AA, `ai-seo-and-audit` (Google SEO & Generative Engine Optimization / GEO), Clean Code (`<= 14` Zeilen/Funktion, Zero-`any`).

---

## Executive Summary & Scorecard

| Kategorie | Aktueller Status | Kritischste Befunde | Ziel-Status |
| :--- | :---: | :--- | :---: |
| **1. Anti-UI Slop & Design Tokens** | **Kritisch** | Überall hartcodierte Lila-Cyan-Gradients (`#8b5cf6` → `#06b6d4`), Neon-Glow-Orbs, generische 3-Karten-Reihen, `👉`-Emoji in `skill-set`, fehlende `DESIGN.md` | **Pro-Tier** |
| **2. Typografie, Spacing & WCAG 2.2 AA** | **Verbesserungsbedürftig** | > 2 Schriftfamilien (`BriGro`, `Orbitron`, `ReactDrops`), `transition: all` bis `0.8s`, `--text-muted` (`#64748b`) unter 4.5:1 Kontrast | **AA-konform** |
| **3. Technisches Google SEO** | **Kritisch** | `public/robot.txt` (Tippfehler, Crawler erwarten `robots.txt`), 2–3 `<h1>` auf der Startseite, Canvas-`<h1>` ohne DOM-Text, fehlendes Canonical/Meta auf `/privacy` | **Technisch sauber** |
| **4. AI SEO / GEO (Perplexity, ChatGPT)** | **Mittel** | Marketing-Floskeln statt zitierfähiger Fakten, keine strukturierte Skill-/Projekt-Matrix, kein `FAQPage`-Schema, `knowsAbout` fehlt im JSON-LD | **Zitierfähig** |

---

## Teil 1: Anti-UI Slop Audit & Vercel Design Guidelines

### 1.1 Klischeehafte lila-blaue Gradients & Neon-Glows
Das Theme nutzt durchgängig typische KI-Standardverläufe (`#8b5cf6` → `#06b6d4` / `#3b82f6`) sowie großflächige `.bg-glow-orb`-Elemente (`blur(6rem)`) und `box-shadow`-Neon-Glows auf fast jeder Komponente:
* **Betroffene Dateien (Auswahl):**
  * `src/app/main-content/hero-section/hero-section.component.scss` (Z. 21, 27, 173, 175, 179, 214–217, 325)
  * `src/app/main-content/about-me/about-me.component.scss` (Z. 20, 56, 70–71, 119)
  * `src/app/main-content/projects/projects.component.scss` (Z. 31, 92, 95, 247, 250, 272–274)
  * `src/app/main-content/skill-set/skill-set.component.scss` (Z. 31, 74, 110, 175–176)
  * `src/app/main-content/colleagues/colleagues.component.scss` (Z. 33, 71, 83, 93)
  * `src/app/main-content/contact-me/contact-me.component.scss` (Z. 14, 99, 114–116)
  * `src/app/shared/header/header.component.scss` (Z. 15–16, 257) & `footer.component.scss` (Z. 124)
* **Token-Lücke:** Im Projekt-Root existiert **keine** `DESIGN.md`. Zudem werden Hex-Werte (`#8b5cf6`, `#06b6d4`, `#c084fc`, `#d8b4fe`) direkt in Komponenten-SCSS hartcodiert statt aus `src/styles.scss` bezogen.

#### Fix (Vorher / Nachher)
**Vorher** (`about-me.component.scss`, Z. 47–72):
```scss
border: 1px solid var(--border-subtle);
border-left: 0.35rem solid #8b5cf6;
backdrop-filter: blur(16px);
box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

&:hover {
  border-color: rgba(139, 92, 246, 0.5);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.5), 0 0 18px rgba(139, 92, 246, 0.25);
}
```
**Nachher** (gestochen scharfe `1px`-Kanten, kein Neon-Glow, gezielte GPU-Properties, `150ms–250ms`):
```scss
border: 1px solid var(--border-subtle);
background: var(--bg-surface);
transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1),
            border-color 200ms cubic-bezier(0.4, 0, 0.2, 1);

&:hover {
  transform: translateY(-2px);
  border-color: var(--border-medium);
}
```
*Empfehlung:* `DESIGN.md` im Projekt-Root anlegen und die dekorativen `.bg-glow-orb`-Elemente sowie die `.accent-line`-Lila-Cyan-Balken entfernen oder auf einen einzigen, zurückhaltenden Akzent-Token (`--accent-primary`) reduzieren.

---

### 1.2 Generische 3-Karten-Reihen
* **Befund 1 (`colleagues.component.html` / `colleagues.component.scss` Z. 71–73):** Klassisches 3-Spalten-Grid (`repeat(3, minmax(0, 1fr))`) für 3 gleichförmige Testimonial-Karten.
* **Befund 2 (`about-me.component.ts` Z. 35–50 & `about-me.component.html` Z. 7–15):** 3 gestapelte Icon-Text-Boxen (`location`, `relocation`, `remote`) mit generischer Kurzinfo.

#### Fix (Vorher / Nachher)
**Vorher** (`colleagues.component.scss`, Z. 62–74):
```scss
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2rem;
}
```
**Nachher** (Asymmetrisches Editorial-Layout bzw. Lead-Zitat + kompakte Liste mit Kontext):
```scss
.testimonials-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 24px; // 8pt-Skala

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
}
```
Und in `about-me`: Die 3 Status-Karten als kompakte, scannbare Metadaten-Leiste (`<dl>` mit Ort, Verfügbarkeit, Arbeitsmodell) direkt unter dem Intro-Absatz darstellen statt als 3 schwere Glass-Karten.

---

### 1.3 Raw Unicode-Emoji statt Vector-SVG
* **Befund (`src/app/main-content/skill-set/skill-set.component.html`, Z. 43):**
  ```html
  <span class="finger-emoji">👉</span>
  ```

#### Fix (Vorher / Nachher)
**Vorher:**
```html
<span class="finger-emoji">👉</span>
```
**Nachher** (sauberes, barrierefreies SVG-Icon):
```html
<svg class="peel-arrow-icon" width="20" height="20" viewBox="0 0 24 24"
     fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
  <path d="M5 12h14M13 5l7 7-7 7" />
</svg>
```

---

### 1.4 Typografie, Spacing (8pt-Skala), Motion & WCAG 2.2 AA Kontraste
1. **Schriftfamilien (> 2 Familien):**
   * `src/styles.scss` (Z. 6–7, 63–85) lädt `BriGro`, `Orbitron`, `OrbitronBold`, `OrbitronSemi` und referenziert `Syne` / `Plus Jakarta Sans`.
   * `hero-section.component.html` (Z. 31) nutzt `'ReactDrops Square Display'`.
   * `toast.component.scss` (Z. 43) nutzt `$font-cyber`.
   * **Fix:** Auf maximal **2 Familien** konsolidieren (`--font-display: "BriGro", system-ui, sans-serif;` und `--font-body: "Plus Jakarta Sans", system-ui, sans-serif;` oder `JetBrains Mono` für Code/Tags) und ungenutzte `@font-face`-Regeln entfernen.
2. **Typo-Rhythmus:**
   * Headings benötigen ein einheitliches `letter-spacing: -0.02em;` (derzeit teils `0.15em` / `0.2em` auf Display-Elementen und fehlend auf `h2`/`h3`).
3. **8pt-Spacing-Skala:**
   * Unregelmäßige Werte wie `margin-bottom: 15px;` (`about-me.component.scss:113`), `margin-bottom: 0.7rem;` (`11.2px`, Z. 105), `padding: 1.2rem 1.5rem` (`19.2px 24px`, Z. 50) auf `8px / 16px / 24px / 32px / 48px` (`0.5rem / 1rem / 1.5rem / 2rem / 3rem`) vereinheitlichen.
4. **Motion-Disziplin:**
   * `transition: all ...` tritt in fast allen SCSS-Dateien auf (z. B. `about-me:60`, `projects:83`, `header:7`, `skill-set:102` und `171` mit `0.8s`).
   * **Fix:** Strikte Umstellung auf `transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1), opacity 200ms cubic-bezier(0.4, 0, 0.2, 1);`.
5. **WCAG 2.2 AA Kontraste:**
   * `--text-muted: #64748b` (`src/styles.scss:17`) auf `--bg-primary: #0b0f17` ergibt nur **~4.16:1** (auf `--bg-surface: #0f172a` nur **~3.92:1**) → **unterhalb des 4.5:1-Minimums für Normaltext** (u. a. genutzt in `.overline` bei `colleagues.component.scss:39`).
   * **Fix:** `--text-muted` auf mindestens `#8596ab` (~5.8:1 auf `#0b0f17`, ~5.4:1 auf `#0f172a`) anheben.

---

## Teil 2: Dual-Engine SEO Audit (Google SEO & GEO / AI Search)

### 2.1 Technisches Google SEO (Pillar 1)

| Kriterium | Ist-Zustand (Fundstelle) | Bewertung | Konkreter Fix |
| :--- | :--- | :---: | :--- |
| **`robots.txt`** | Datei heißt `public/robot.txt` (ohne `s`!). Crawler fragen `/robots.txt` ab und erhalten einen 404/Fallback. | ❌ Kritisch | `public/robot.txt` nach `public/robots.txt` umbenennen. |
| **Single `<h1>` pro Route** | Auf `/` existieren **2 `<h1>` gleichzeitig**: `hero-section.component.html:23` und `about-me.component.html:3`. Beim Öffnen von `project-view` kommt ein 3. `<h1>` (`project-view.component.html:10`) dazu. | ❌ Kritisch | `about-me.component.html:3` auf `<h2>` und `project-view.component.html:10` auf `<h2>` ändern. Nur im Hero bleibt `<h1>`. |
| **Lesbares Hero-`<h1>`** | `hero-section.component.html:23-35` rendert `<app-refracted-text>` (Canvas/WebGL). Im DOM steht kein Text im `<h1>`, nur `aria-label`. | ❌ Kritisch | `<span class="sr-only">Marcus Gühne – Frontend Developer (Angular &amp; TypeScript)</span>` ergänzen oder natives HTML-`<h1>` verwenden. |
| **HTML-`<title>` & `<meta description>`** | `src/index.html:6-9`: `<title>` ist 57 Zeichen (OK), `<meta name="description">` ist 158 Zeichen (OK), aber `lang="en"` ist statisch, auch bei deutscher UI. | ⚠️ Mittel | `lang`-Attribut beim Sprachwechsel im `LanguageService` dynamisch auf `de`/`en` setzen (`document.documentElement.lang`). |
| **Canonical & Meta pro Route** | `imprint.component.ts` setzt `Title` + `canonical` (Z. 21, 25). `privacy.component.ts` setzt **nur** `Title` (Z. 16), **kein `canonical`** und keine `description`. | ❌ Kritisch | Gemeinsamen `SeoMetadataService` nutzen (Clean Code, keine Duplikation). |
| **JSON-LD (`index.html:32-76`)** | Nutzt `http://schema.org` statt `https://schema.org`, `og:image` verweist auf `.jpg` (`portImg.jpg`), während `preload` `.webp` lädt. | ⚠️ Mittel | `@context` auf `https://schema.org` umstellen, `og:image` auf `.webp` prüfen/angleichen. |

#### Clean-Code-Fix: Zentraler `SeoMetadataService` (`<= 14` Zeilen pro Methode)
Statt `setCanonicalURL` in `ImprintComponent` zu duplizieren und in `PrivacyComponent` zu vergessen:

```typescript
import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Injectable({ providedIn: 'root' })
export class SeoMetadataService {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);

  public updateRouteMetadata(pageTitle: string, description: string, canonicalUrl: string): void {
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.updateCanonicalLink(canonicalUrl);
  }

  private updateCanonicalLink(canonicalUrl: string): void {
    const existing = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const link = existing ?? this.document.createElement('link');
    link.rel = 'canonical';
    link.href = canonicalUrl;
    if (!existing) this.document.head.appendChild(link);
  }
}
```
*Aufruf in `ImprintComponent` / `PrivacyComponent` (`ngOnInit`, 3 Zeilen):*
```typescript
ngOnInit(): void {
  this.seoMetadata.updateRouteMetadata(
    'Datenschutz | Marcus Gühne',
    'Datenschutzerklärung des Portfolios von Marcus Gühne.',
    'https://marcus-guehne.com/privacy',
  );
}
```

---

### 2.2 Generative Engine Optimization / AI SEO (Pillar 2)

Wenn ein Nutzer bei **Perplexity**, **ChatGPT Search** oder **Gemini** sucht nach:  
*„Angular Entwickler mit Signals & TDD“* oder *„Frontend Developer Oschatz Angular Supabase“*, wird deine Seite aktuell aus folgenden Gründen **kaum zitiert**:

1. **Zu wenig Direct-Answer-Fakten im Intro (`public/i18n/de.json:30-34`):**
   * *Vorher:* `"Ich baue keine Standard-Seiten – ich entwickle digitale Erlebnisse..."` (Werbesprache ohne zitierfähige Entitäten).
   * *Nachher:* **Erste 2 Sätze faktisch & zitierfähig:**  
     `"Marcus Gühne ist ein Frontend-Entwickler aus Oschatz (Sachsen) mit Spezialisierung auf Angular 19+, TypeScript, reaktives State-Management mit Signals und Test-Driven Development (TDD). Seine Anwendungen verbinden skalierbare PostgreSQL/Supabase-Backends mit deterministischen Clean-Code-Architekturen."`

2. **Fehlende tabellarische Nachweise (`Skill` → `Stack` → `Projekt-Beleg`):**
   * Aktuell stehen Skills nur als lose Icon-Kacheln (`skill-set.component.html`) und ein verschachtelter HTML-String in `de.json:42`. KI-Suchmaschinen bevorzugen jedoch **semantische `<table>`-Strukturen** zur Verifikation von Kompetenzen:

   | Kompetenzfeld | Technologien & Standards | Produktiver Projekt-Nachweis |
   | :--- | :--- | :--- |
   | **Frontend & Reactivity** | Angular 19, Standalone Components, Signals, `@if`/`@for` | Truckmanagement Dashboard (`truck-tracker.marcus-guehne.com`) |
   | **Qualität & Testing** | TDD (Karma/Jasmine), Clean Code (`<= 14` Zeilen), Strict TypeScript | Portfolio2 & Dispotool / Flotten-Dashboard |
   | **Backend & Security** | Supabase (PostgreSQL, Realtime, RLS), CSP, HSTS, DMARC | Flotten-Dashboard (RLS), Portfolio (`securityheaders.com` A+) |
   | **AI & Agentic Workflows** | Google Antigravity IDE, Roo Code, Omniroute, Chrome DevTools MCP | Automatisierte SAST-, Audit- und UI-Debugging-Pipelines |

3. **Fehlende `knowsAbout`-Entitäten & `FAQPage` im JSON-LD (`src/index.html`):**
   * Im `Person`-Block (`index.html:37-46`) fehlen `knowsAbout`-Arrays (`["Angular", "TypeScript", "Angular Signals", "Test-Driven Development", "Supabase", "Web Accessibility WCAG 2.2"]`).
   * Ein kompakter FAQ-Abschnitt (inkl. `FAQPage`-Schema) zu typischen Suchfragen (*„Welche Angular-Versionen und Patterns setzt Marcus Gühne ein?“*, *„Bietet Marcus Gühne Remote-Zusammenarbeit an?“*) erhöht die Zitationsrate in Answer Engines massiv.

4. **`public/robots.txt` für AI-Crawler freigeben:**
   Nach Umbenennung von `robot.txt` → `robots.txt` explizit zulassen:
   ```text
   User-agent: *
   Allow: /

   User-agent: OAI-SearchBot
   Allow: /

   User-agent: PerplexityBot
   Allow: /

   User-agent: Google-Extended
   Allow: /

   Sitemap: https://marcus-guehne.com/sitemap.xml
   ```

---

## Priorisierte Umsetzungs-Roadmap

1. **Sofort (Quick Wins, hoher SEO-Impact):**
   * `public/robot.txt` → `public/robots.txt` umbenennen & AI-Crawler erlauben.
   * Zweite/dritte `<h1>` in `about-me.component.html` & `project-view.component.html` auf `<h2>` umstellen + lesbares `sr-only` im Hero-`<h1>`.
   * `👉`-Emoji in `skill-set.component.html` durch SVG-Pfeil ersetzen.
2. **Kurzfristig (Kontrast & Clean Architecture):**
   * `--text-muted` auf `#8596ab` anheben (WCAG 2.2 AA).
   * `SeoMetadataService` anlegen und in `ImprintComponent` & `PrivacyComponent` nutzen.
   * `DESIGN.md` anlegen, lila-blaue Gradients/Neon-Glows abbauen und `transition: all` auf `transform, opacity` (`200ms`) umstellen.
3. **Mittelfristig (GEO / AI-Zitation):**
   * `de.json` / `en.json` um faktenbasierte Direct-Answers und eine semantische Kompetenz-Tabelle ergänzen.
   * `knowsAbout` + `FAQPage` im JSON-LD (`src/index.html`) ergänzen.
