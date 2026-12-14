# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner: Erika Yuliana Castro, based in Hannover; offerings run online (live) and in person.
- Services cards: pastel badge, serif H3 with thin-line icon, three italic serif key phrases, two full paragraphs (verbatim), rounded-full CTA. Titles: "Formaciones en Reiki Usui", "Sesiones Individuales de Reiki", "Círculos de Reiki en Comunidad", "Masaje Bioenergético".
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons.
- "Mi Enfoque" section (top to bottom): two-column welcome card (B&W photo left, H2 "Hola, qué bueno que estás aquí." + subtitle "Soy Erika Yuliana Castro." + max-3-line intro), large panoramic B&W photo, centered personal-intro block (max-w-2xl, rose/emerald serif subtitle 22px, three 17px paragraphs in #1E2B28, semibold esmeralda closing line, pt-2; mirrored in DE), then 2x2 card grid ("Mis cualificaciones": "Mi formación continua" and "Qué puedes esperar de mí" among others) and final quote.
- Qualification cards (2025 update, ES only, verbatim): "Mi formación continua" = three paragraphs (Gendai Reiki Ho / Psicología Femenina Integrativa + tradiciones ancestrales con tambor, meditación y elementos naturales / movimiento consciente y expresión creativa, cerrando con "…los límites de mi formación profesional."). "Qué puedes esperar de mí" = title + numbered items 1–3: "Presencia y escucha cercana.", "Libertad para sentir, descubrir y expresarte.", "Compromiso, claridad y respeto." (each with short description).

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection. Service-card key-phrase triads follow the hero's three-phrase motif.
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed.
- Hero H1 (three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: "sanación"/"terapia" (and DE "Heilung" etc.) banned site-wide; use "bienestar"/"equilibrio interior" — German wellness-sector wording norms.
- DE texts derived to mirror ES exactly (e.g. "Mit Erika sprechen →") — but language-specific user updates apply only to the requested language.

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6. Rose variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, backgrounds #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card background #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist "sin cortes" — alternating accents, no abrupt transitions.
- Services cards: badges alternate green (Formaciones, Círculos) / rose (Sesiones, Masaje); "ONLINE Y PRESENCIAL"-style labels; calligraphic Reiki kanji 霊気 watermark top-right ~5% opacity. Key phrases italic serif in accent color. Pill buttons hover fill with arrow slide (soft green → emerald, soft rose → palde rosa). Card hover: -translate-y-1, duration-300, warm shadow.
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero: lake photo, dark gradient overlay, serif H1 48–56px, two CTAs, left-aligned max-width ~700px. Workshops banner: photo bg with rgba(18,68,57,.85) overlay, cream serif H2. Content sections: 2x2 equal-card grids, rose borders; "Sobre mí" line-height 1.8. Qualification card paragraphs need clear spacing between them.
- Final CTA pattern: rounded-full emerald button with white text below the closing quote, smooth-scroll to Contact.
- Mobile legibility is a recurring priority; smooth-scroll anchors; avoid text overflow/overlap.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors it with only copy differing — but explicit language-gated updates touch only the requested language (current DE untouched after ES card text update).
- Text changes and visual changes kept strictly separate; user frequently demands no redesign/structure changes, preserve colors, typography, icons, responsive behavior, and no auto-publish.
- i18n: per-language translation files plus types/default-language module; unused English blocks kept only to preserve typing.
- Long "Mi formación continua" text split into three separate paragraphs in the page component (only structural tweak); titles and numbered layout preserved.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- User asked to verify the two updated qualification cards in preview (mobile + desktop); pending her confirmation that spacing/legibility is fine.
- Earlier unverified: rose hover shade #B86B75; kanji watermark opacity; hero/intro responsive breakpoints; possible large centered greeting alternative for welcome card.
- Whether residual English content should be removed from translation files; selector omits English.
- Assume future edits stay localized to requested sections unless told otherwise; DE version currently not synced with latest ES card texts.