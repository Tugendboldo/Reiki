# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner: Erika Yuliana Castro, based in Hannover; offerings run online (live) and in person.
- Services cards fully rewritten (2025): each card has pastel badge, serif H3 with thin-line icon, three italic serif key phrases, two full paragraphs (user-supplied verbatim), and rounded-full CTA button. Titles: "Formaciones en Reiki Usui", "Sesiones Individuales de Reiki", "Círculos de Reiki en Comunidad", "Masaje Bioenergético".
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons.
- "Mi Enfoque" section structure (top to bottom): two-column welcome card (B&W photo left, H2 "Hola, qué bueno que estás aquí." + subtitle "Soy Erika Yuliana Castro." + max-3-line intro), large panoramic B&W photo, then a NEW personal-introduction block (2025), then the untouched 4-card 2x2 grid and final quote.
- New intro block under the panoramic photo: centered, max-w-2xl, my-10, space-y-4 paragraphs. Rose/esmeralda serif subtitle 22px "Soy Erika Yuliana Castro."; three sans-serif 17px paragraphs in #1E2B28, line-height 1.75 ("Creo en los espacios donde podemos ser auténticos…", "Mi manera de acompañar une la sensibilidad…", "Porque para mí, el bienestar también puede ser un camino de curiosidad, expresión y disfrute."); closing semibold esmeralda 16px line "Estas son las raíces, la experiencia y los valores que sostienen mi trabajo." (pt-2). Mirrored in DE.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection. Service-card key-phrase triads follow the hero's three-phrase motif.
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed.
- Hero H1 (three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: "sanación"/"terapia" (and DE "Heilung" etc.) banned site-wide; use "bienestar"/"equilibrio interior" — German wellness-sector wording norms.
- DE texts derived to mirror ES exactly (e.g. "Mit Erika sprechen →").

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6. Rose variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, backgrounds #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card background #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist "sin cortes" — alternating accents, no abrupt transitions.
- Services cards: badges alternate green (Formaciones, Círculos) / rose (Sesiones, Masaje); labels "ONLINE Y PRESENCIAL" ×2, "ONLINE Y PRESENCIAL · MENSUAL", "PRESENCIAL EN HANNOVER". Calligraphic Reiki kanji 霊気 watermark top-right ~5% opacity. Key phrases italic serif in accent color. Pill buttons bottom-aligned, hover fill with arrow slide: soft green → emerald, soft rose → palo de rosa. Card hover: -translate-y-1, duration-300, warm shadow.
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero: lake photo, dark gradient overlay, serif H1 48–56px, two CTAs, left-aligned max-width ~700px. Workshops banner: photo bg with rgba(18,68,57,.85) overlay, cream serif H2. Content sections: 2x2 equal-card grids, rose borders; "Sobre mí" line-height 1.8.
- Final CTA pattern: rounded-full emerald button with white text below the closing quote, smooth-scroll to Contact ("Conversar con Erika →").
- Mobile legibility is a recurring priority; smooth-scroll anchors.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors it exactly with only copy differing — language-gated changes keep Spanish output stable.
- Text changes and visual changes kept strictly separate.
- i18n: per-language translation files plus types/default-language module; unused English blocks kept only to preserve typing (e.g. no `servicesGrid` in EN block).
- Earlier redundant long intro in "Mi Enfoque" was replaced by brief welcome card; later a second intro block (with new verbatim copy) was added below the panoramic photo per user instruction — welcome card and 4-card grid intentionally untouched.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Longer service-card content may need mobile font-size/spacing tuning — user asked to verify in preview.
- Exact rose shade per element; hover fill #B86B75 tone not yet visually confirmed. Kanji watermark opacity (5%) pending user approval.
- Whether residual English content should be removed from translation files; selector omits English.
- Hero H1, welcome card, and new intro block responsive breakpoints on small screens not yet verified; user may prefer large centered greeting instead of in-card layout (offered, awaiting answer).
- Assume future edits stay localized to requested sections unless told otherwise.