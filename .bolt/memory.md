# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner: Erika Yuliana Castro, based in Hannover; offerings run online (live) and in person.
- Services cards: pastel badge, serif H3 with thin-line icon, three italic serif key phrases, two full paragraphs (verbatim), rounded-full CTA. Titles: "Formaciones en Reiki Usui", "Sesiones Individuales de Reiki", "Círculos de Reiki en Comunidad", "Masaje Bioenergético".
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons.
- "Mi Enfoque" section (current structure, restructured 2025): top-to-bottom = two-column welcome card (B&W photo left, H2 "Hola, qué bueno que estás aquí." + subtitle "Soy Erika Yuliana Castro." + max-3-line intro), large panoramic B&W photo, centered personal-intro block (max-w-2xl, rose/emerald serif subtitle 22px, three 17px paragraphs in #1E2B28, semibold esmeralda closing line, pt-2; mirrored in DE), then 3-card grid: desktop row 1 = "Mi filosofía" (left) + "Mis cualificaciones y formación" (right, unequal heights allowed), row 2 = "Qué puedes esperar de mí" centered and narrower; mobile = single column.
- Current card contents (ES, verbatim, 2025 update):
  - "Mi filosofía": three paragraphs — roots in Reiki Usui Tibetano + Reiki tradicional japonés, enriquecido con movimiento consciente y creatividad; bienestar que respeta cuerpo/sensibilidad/procesos individuales; camino de presencia y autoconocimiento, sin forzar, ritmo propio.
  - "Mis cualificaciones y formación" (single card, three short blocks with subtle separators, small green sub-titles): "Reiki Usui Tibetano" (Maestra, miembro federado de la Federación Española de Reiki, formación para enseñar niveles); "Formación complementaria" (Gendai Reiki Ho, Psicología Femenina Integrativa, prácticas ancestrales: naturaleza, meditación, exploración simbólica); "Mi enfoque" (mirada sensible, creativa e integradora).
  - "Qué puedes esperar de mí": numbered items "1 · Presencia y escucha cercana", "2 · Libertad para sentir y expresarte", "3 · Compromiso, claridad y respeto", each semibold lead + short description (sin diagnósticos ni promesas de resultados).
- The former standalone "Mi formación continua" and "Mis cualificaciones" cards were removed/merged; DE texts unchanged, only structurally mirrored so the page doesn't break on language switch.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection. Service-card key-phrase triads follow the hero's three-phrase motif.
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed.
- Hero H1 (three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: "sanación"/"terapia" (and DE "Heilung" etc.) banned site-wide; use "bienestar"/"equilibrio interior" — German wellness-sector wording norms.
- DE texts derived to mirror ES exactly (e.g. "Mit Erika sprechen →"); language-specific user updates apply only to the requested language, but structural changes must keep both languages rendering.

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6. Rose variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, backgrounds #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card background #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist "sin cortes" — alternating accents, no abrupt transitions. (User has also described it as pastel "turquesa, lavanda y rosa".)
- Services cards: badges alternate green (Formaciones, Círculos) / rose (Sesiones, Masaje); "ONLINE Y PRESENCIAL"-style labels; calligraphic Reiki kanji 霊気 watermark top-right ~5% opacity. Key phrases italic serif in accent color. Pill buttons hover fill with arrow slide (soft green → emerald, soft rose → palde rosa). Card hover: -translate-y-1, duration-300, warm shadow.
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero: lake photo, dark gradient overlay, serif H1 48–56px, two CTAs, left-aligned max-width ~700px. Workshops banner: photo bg with rgba(18,68,57,.85) overlay, cream serif H2. "Sobre mí" line-height 1.8.
- Mi Enfoque card layout norms (user-specified): short titles, subtle separators between blocks, comfortable max reading width, generous inner padding, no forced equal heights in a row, short paragraphs with clear spacing, no overflow/horizontal scroll on mobile, no artificial font-size reduction; no new illustrations/photos/animations/decor.
- Final CTA pattern: rounded-full emerald button with white text below the closing quote, smooth-scroll to Contact. Smooth-scroll anchors throughout.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors structurally, but explicit language-gated content updates touch only the requested language (current ES restructure left DE wording untouched).
- Text changes and visual changes kept strictly separate; user frequently demands no redesign/structure changes, preserve colors, typography, icons, responsive behavior, and no auto-publish.
- i18n: per-language translation files plus types/default-language module; unused English blocks kept only to preserve typing.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Pending user confirmation of the 3-card Mi Enfoque restructure in preview (desktop + mobile), including spacing, block separators, and the unequal-height top row.
- Earlier unverified: rose hover shade #B86B75; kanji watermark opacity; hero/intro responsive breakpoints.
- Whether residual English content should be removed from translation files; selector omits English.
- Assume future edits stay localized to requested sections unless told otherwise; DE card texts still reference the older content structure (wording intact but not reorganized to match new ES blocks).