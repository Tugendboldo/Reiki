# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles. Owner: Erika Yuliana Castro, Hannover; offerings run online and in person.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Services cards: pastel badge, serif H3 with thin-line icon, opening phrase, two full paragraphs (verbatim), rounded-full CTA. ES titles: "Formaciones de Reiki Usui", "Sesiones individuales de Reiki", "Círculos de Reiki en Comunidad", "Masaje Bioenergético".
- 2025 update: "Sesiones individuales de Reiki" and "Formaciones de Reiki Usui" cards rewritten in ES — new labels ("ONLINE Y PRESENCIAL" / "ONLINE Y PRESENCIAL · NIVEL I, II, III Y MAESTRÍA"), new verbatim copy, buttons "Descubrir la experiencia →" / "Descubrir las formaciones →". The three-key-phrase triad was replaced by a single italic accent-colored "frase de apertura" on these two cards.
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons.
- "Mi Enfoque" section: two-column welcome card (B&W photo left, H2 "Hola, qué bueno que estás aquí." + subtitle "Soy Erika Yuliana Castro." + max-3-line intro), large panoramic B&W photo, centered personal-intro block (max-w-2xl, rose/emerald serif subtitle 22px, three 17px paragraphs in #1E2B28, semibold esmeralda closing line; mirrored in DE), then 3-card grid: "Mi filosofía" + "Mis cualificaciones y formación" (unequal heights allowed), "Qué puedes esperar de mí" centered/narrower; mobile = single column.
- Qualifications card: "Reiki Usui Tibetano" (Maestra, federada de la Federación Española de Reiki), "Formación complementaria" (Gendai Reiki Ho, Psicología Femenina Integrativa, prácticas ancestrales), "Mi enfoque" (mirada sensible, creativa e integradora).
- "Qué puedes esperar de mí": numbered items "1 · Presencia y escucha cercana", "2 · Libertad para sentir y expresarte", "3 · Compromiso, claridad y respeto".
- Workshops page (2025 rework): old hero banner ("MOVIMIENTO · CREATIVIDAD · COMUNIDAD" / "Explorar, crear y compartir", 3 paragraphs, "Descubrir talleres y encuentros" button) fully removed from home + i18n (ES & DE). New hero first under the menu: green leaves photo cover with label, title "Jugar. Habitar el cuerpo. Honrar la Tierra." in three centered lines, supporting text ("Un lugar para quienes sienten…"), two buttons → "Próximos encuentros" and "Lista de espera". The "Online y presencial…" line moved to small text under the "Tres caminos" section title. Waitlist section ("¿Caminamos, danzamos y creamos juntas?") reuses the same green leaves photo bg + green overlay + white text; form fields and button unchanged.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection. Hero three-phrase motif: ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten." Workshops hero uses the same triadic motif ("Jugar. Habitar el cuerpo. Honrar la Tierra.").
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed.
- Compliance: "sanación"/"terapia" (and DE "Heilung") banned site-wide; use "bienestar"/"equilibrio interior" — German wellness-sector wording norms.
- DE texts mirror ES structurally; language-gated updates touch only the requested language. The two 2025 ES card rewrites and the workshops rework are not yet mirrored to DE (workshops old-banner DE text was deleted as instructed).

## Visual design & UX direction

- Core tokens: warm cream bg #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6. Rose variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, bgs #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card bg #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist "sin cortes" — alternating accents, no abrupt transitions (user also calls it pastel "turquesa, lavanda y rosa").
- Services cards: badges alternate green (Formaciones, Círculos) / rose (Sesiones, Masaje); Reiki kanji 霊気 watermark top-right ~5% opacity; italic serif opening phrases in accent color; pill buttons hover fill with arrow slide; card hover -translate-y-1, duration-300, warm shadow.
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero: lake photo, dark gradient overlay, serif H1 48–56px, two CTAs, left-aligned max-w ~700px. Overlay-banner pattern: photo bg with rgba(18,68,57,.85) green layer, cream/white serif text — now also used by the workshops hero and its waitlist section (green leaves photo).
- Mi Enfoque card norms (user-specified): short titles, subtle separators, max reading width, generous padding, no forced equal heights, clear paragraph spacing, no mobile overflow, no artificial font shrinking; no new illustrations/photos/animations/decor.
- Final CTA pattern: rounded-full emerald button with white text; smooth-scroll anchors throughout.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors structurally, but explicit language-gated updates touch only the requested language.
- Text and visual changes kept strictly separate; user repeatedly demands no redesign/structure changes — preserve colors, typography, icons, photos, responsive behavior, menu; no auto-publish. Edits reuse existing component anatomy rather than redesigning.
- i18n: per-language translation files plus types/default-language module; unused English blocks kept only to preserve typing (removed blocks like `workshopBanner` must also be removed from types).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- DE mirroring pending for: the two updated ES service cards and the workshops page rework (user hasn't requested it yet).
- Pending user confirmation in preview: Mi Enfoque 3-card restructure (desktop + mobile); workshops hero/waitlist changes (desktop + mobile).
- Unverified details: rose hover shade #B86B75; kanji watermark opacity; hero/intro responsive breakpoints.
- Whether residual English content should be removed from translation files; selector omits English.
- Assume future edits stay localized to requested sections unless told otherwise.