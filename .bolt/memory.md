# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner based in Hannover; offerings run online (live) and in person.
- Services cards fully rewritten (2025): each card now has pastel badge, serif H3 with thin-line icon, three italic serif key phrases ("Tres frases clave"), two full paragraphs (user-supplied verbatim), and rounded-full CTA button. Card titles: "Formaciones en Reiki Usui", "Sesiones Individuales de Reiki", "Círculos de Reiki en Comunidad", "Masaje Bioenergético".
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection. New service-card key-phrase triads follow the hero's three-phrase motif (e.g. "Aquietar la mente. Escuchar lo sutil. Honrar tu ritmo.").
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed.
- Hero H1 (both languages, three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: "sanación" / "terapia" (and DE equivalents) banned site-wide; use "bienestar" / "equilibrio interior" — German wellness-sector wording norms.
- DE button/card texts derived to mirror ES exactly.

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6. Rose variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, backgrounds #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card background #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist "sin cortes" across the page — alternating accents, no abrupt transitions.
- Services cards: badges alternate green (Formaciones, Círculos) / rose (Sesiones, Masaje); labels "ONLINE Y PRESENCIAL" ×2, "ONLINE Y PRESENCIAL · MENSUAL", "PRESENCIAL EN HANNOVER". Subtle calligraphic watermark of the Reiki kanji 霊気 top-right of each card at ~5% opacity. Key phrases in italic serif accent color. Pill buttons bottom-aligned (flex-col justify-between), hover fill with arrow slide: soft green → emerald, soft rose → palo de rosa. Button texts ES: "Explorar las formaciones de Reiki →", "Descubrir las sesiones individuales →", "Conocer los círculos mensuales →", "Descubrir el masaje bioenergético →". Card hover: -translate-y-1, duration-300, warm shadow.
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero: lake photo, dark gradient overlay, serif H1 48–56px, two CTAs. Workshops banner: photo bg with rgba(18,68,57,.85) overlay, cream serif H2. Content sections: 2x2 equal-card grids, rose borders; "Sobre mí" line-height 1.8.
- Mobile legibility is a recurring priority; smooth-scroll anchors; hero text left-aligned max-width ~700px.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors it exactly with only copy differing — language-gated changes keep Spanish output stable.
- Text changes and visual changes kept strictly separate.
- i18n: per-language translation files plus types/default-language module; unused English blocks kept only to preserve typing (e.g. no `servicesGrid` in EN block).
- Service-card content restructured in types (key phrases + two paragraphs per card); DE derived from ES copy.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Longer service-card content (three phrases + two paragraphs) may need mobile font-size/spacing tuning — user asked to verify in preview.
- Exact rose shade per element; hover fill #B86B75 tone not yet visually confirmed. Kanji watermark opacity (5%) pending user approval.
- Whether residual English content should be removed from translation files; selector omits English.
- Hero H1 responsive breakpoints on small screens not yet verified.
- Assume future edits stay localized to requested sections unless told otherwise.