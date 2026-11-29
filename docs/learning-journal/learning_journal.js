/**
 * Learning Journal Data
 */
const learningJournalData = [
  {
    date: '2026-11-03',
    topic: 'Portfolio Redesign: Motion-First & Obsidian Glassmorphism System',
    summary: 'Komplette Neugestaltung der Hero-Section mit WebGL-Shader-Komponenten (RefractedText & FractalGlass) und systemweite Angleichung aller Sektionen an das neue Dark Obsidian Design.',
    highlights: [
      'RefractedText WebGL Shaders: Umlaut-Fallback für "ü" mittels CSS @font-face unicode-range; Transparenter Shader-Background über premultipliedAlpha und Spill-Discarding.',
      'FractalGlass Integration: Native Angular 21 Standalone Komponente mit Signal Inputs, OnPush Change Detection, Pointer/Touch Tracking und WebGL-Teardown via DestroyRef.',
      'IDE Window & Polaroid: Responsives Layout mit flexibler Breakpoint-Skalierung (520px, 1125px) ohne Überlappungen von Text und Porträt.',
      'Ansatz A Token-Architektur: Systemweite Bereinigung der Tokens in styles.scss (Dark Obsidian #0b0f17, Glassmorphism-Cards mit 16px Blur, Neon-Glows, Shimmer-Buttons).',
      'SCSS & Clean Code: Alle SCSS-Dateien strikt unter 400 Zeilen gehalten, 0x any, alle 43 Karma-Unit-Tests grün.'
    ]
  },
  {
    date: '2026-11-29',
    topic: 'Security-Hardening, Anti-UI Slop & Dual-Engine SEO / GEO',
    summary: 'Härtung der HTTP-Security-Header (CSP, HSTS, X-Frame-Options, Permissions-Policy, COOP) & DNS (DMARC p=quarantine, CAA), gefolgt vom kombinierten Anti-UI-Slop- und Dual-Engine-SEO/GEO-Audit inklusive vollständiger Umsetzung.',
    highlights: [
      'Security-Hardening (A+): public/.htaccess und Express-Middleware in src/server.ts gehärtet; inlineCritical deaktiviert, um script-src ohne unsafe-inline zu betreiben.',
      'Design & Anti-UI Slop: DESIGN.md als Single Source of Truth angelegt, --text-muted auf #8596ab (WCAG 2.2 AA > 5.4:1) angehoben, Emoji-Icon durch SVG ersetzt, Lila-Cyan-Gradients/Glows und 3-Karten-Reihen bereinigt.',
      'Google SEO: public/robots.txt korrekt benannt (inkl. AI-Crawler), Single-h1-Hierarchie mit .sr-only Hero-Text wiederhergestellt und SeoMetadataService (<= 14 Zeilen) für Imprint/Privacy/LanguageService eingeführt.',
      'GEO / AI-Search: Direct-Answer-Texte in de.json/en.json, semantische Kompetenz-Matrix in skill-set und erweitertes JSON-LD (knowsAbout, FAQPage) ergänzt; Google Search Console & Bing Webmaster Tools (Live URL grün) aktualisiert.',
      'Monochrome Carbon Redesign (impeccable & frontend-design): Roo-Code-Handoff Paket 1 abgenommen und gesamtes Portfolio auf Carbon/Hairlines (#09090b / #111114 / #fafafa) ohne lila Glow-Orbs, ohne einseitige Balken und ohne PNG-Social-Icons (jetzt Inline-SVGs) umgestellt; View-My-Work-Kontrastbug behoben.'
    ]
  }
];

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { learningJournalData };
}

