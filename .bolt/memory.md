# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner: Erika Yuliana Castro, based in Hannover; offerings run online (live) and in person.
- Services cards: pastel badge, serif H3 with thin-line icon, opening phrase, two full paragraphs (verbatim), rounded-full CTA. ES titles: "Formaciones de Reiki Usui", "Sesiones individuales de Reiki", "Círculos de Reiki en Comunidad", "Masaje Bioenergético".
- 2025 update: "Sesiones individuales de Reiki" and "Formaciones de Reiki Usui" cards rewritten in ES — new labels ("ONLINE Y PRESENCIAL" / "ONLINE Y PRESENCIAL · NIVEL I, II, III Y MAESTRÍA"), new verbatim copy, buttons "Descubrir la experiencia →" and "Descubrir las formaciones →". Single italic accent-colored "frase de apertura" replaced the three-key-phrase triad on these two cards.
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons.
- "Mi Enfoque" section (restructured 2025): two-column welcome card (B&W photo left, H2 "Hola, qué bueno que estás aquí." + subtitle "Soy Erika Yuliana Castro." + max-3-line intro), large panoramic B&W photo, centered personal-intro block (max-w-2xl, rose/emerald serif subtitle 22px, three 17px paragraphs in #1E2B28, semibold esmeralda closing line; mirrored in DE), then 3-card grid: row 1 = "Mi filosofía" + "Mis cualificaciones y formación" (unequal heights allowed), row 2 = "Qué puedes esperar de mí" centered/narrower; mobile = single column.
- "Mis cualificaciones y formación" card: three short blocks with subtle separators, small green sub-titles — "Reiki Usui Tibetano" (Maestra, federada de la Federación Española de Reiki), "Formación complementaria" (Gendai Reiki Ho, Psicología Femenina Integrativa, prácticas ancestrales), "Mi enfoque" (mirada sensible, creativa e integradora).
- "Qué puedes esperar de mí": numbered items "1 · Presencia y escucha cercana", "2 · Libertad para sentir y expresarte", "3 · Compromiso, claridad y respeto".
- Workshops page (restructured 2025): single green-leaves photo hero directly below the menu — label, centered three-line title "Jugar. Habitar el cuerpo. Honrar la Tierra." (one phrase per line), text "Un lugar para quienes sienten que la vida también se descubre danzando, creando con las manos, compartiendo historias y caminando entre árboles.", buttons "Ver próximos encuentros" and "Unirme a la lista de espera" targeting those sections. The old top cover ("MOVIMIENTO · CREATIVIDAD · COMUNIDAD" / "Explorar, crear y compartir" with three paragraphs and button "Descubrir talleres y encuentros") was fully removed in ES and DE ("Erkunden, gestalten, teilen" deleted too). The "Online y presencial…" small line moved out of the hero to just below the "Tres caminos" heading in small size. Waitlist section ("¿Caminamos, danzamos y creamos juntas?") now uses the same green-leaves photo + green overlay + hero style, with white title/text; form fields and button unchanged.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection. Hero three-phrase motif: ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten." Workshops hero uses a parallel triad in three centered lines ("Jugar. Habitar el cuerpo. Honrar la Tierra.").
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed.
- Compliance rule: "sanación"/"terapia" (and DE "Heilung") banned site-wide; use "bienestar"/"equilibrio interior" — German wellness-sector wording norms.
- DE texts derived to mirror ES exactly; language-specific user updates apply only to the requested language, but structural changes must keep both languages rendering. The two 2025 ES service-card rewrites and the workshops-page restructure have not yet been mirrored to DE (workshops structural changes were, with old DE banner text removed).

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6. Rose variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, backgrounds #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card background #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist "sin cortes" — alternating accents, no abrupt transitions.
- Services cards: badges alternate green (Formaciones, Círculos) / rose (Sesiones, Masaje); "ONLINE Y PRESENCIAL"-style labels; calligraphic Reiki kanji 霊気 watermark top-right ~5% opacity. Opening phrases italic serif in accent color. Pill buttons hover fill with arrow slide. Card hover: -translate-y-1, duration-300, warm shadow.
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero (home): lake photo, dark gradient overlay, serif H1 48–56px, two CTAs, left-aligned max-width ~700px. Workshops hero: green-leaves photo with green overlay (deep green rgba overlay style), centered serif title, white text on overlay sections. "Sobre mí" line-height 1.8.
- Mi Enfoque card norms (user-specified): short titles, subtle separators, comfortable max reading width, generous padding, no forced equal heights, clear paragraph spacing, no mobile overflow, no artificial font-size reduction; no new illustrations/photos/animations/decor.
- Final CTA pattern: rounded-full emerald button with white text below the closing quote, smooth-scroll to Contact. Smooth-scroll anchors throughout.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors structurally, but explicit language-gated content updates touch only the requested language.
- Text changes and visual changes kept strictly separate; user frequently demands no redesign/structure changes, preserve colors, typography, icons, responsive behavior, and no auto-publish. Removals/moves only when explicitly instructed (e.g. workshops old cover removal).
- i18n: per-language translation files plus types/default-language module; unused English blocks kept only to preserve typing.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).
- Workshops page: floating "← Volver a Workshops" back link was retargeted to the home services section after its original anchor (the old banner) was removed; success message on waitlist form given readable color on the green background.

## Open questions & assumptions

- The two updated ES service cards need DE mirroring (user hasn't requested it yet).
- Workshops restructure pending user confirmation in preview (hero position, three-line title, waitlist background).
- Earlier unverified: rose hover shade #B86B75; kanji watermark opacity; hero/intro responsive breakpoints.
- Whether residual English content should be removed from translation files; selector omits English.
- Assume future edits stay localized to requested sections unless told otherwise.