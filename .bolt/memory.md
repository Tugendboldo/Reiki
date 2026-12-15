# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner: Erika Yuliana Castro, based in Hannover; offerings run online (live) and in person.
- Services cards: pastel badge, serif H3 with thin-line icon, opening phrase, two full paragraphs (verbatim), rounded-full CTA. ES titles now: "Formaciones de Reiki Usui", "Sesiones individuales de Reiki", "Círculos de Reiki en Comunidad", "Masaje Bioenergético".
- 2025 update: "Sesiones individuales de Reiki" and "Formaciones de Reiki Usui" cards rewritten in ES — new labels ("ONLINE Y PRESENCIAL" / "ONLINE Y PRESENCIAL · NIVEL I, II, III Y MAESTRÍA"), new verbatim copy, buttons "Descubrir la experiencia →" and "Descubrir las formaciones →". The three-key-phrase triad was replaced by a single italic accent-colored "frase de apertura" on these two cards (prior triads: philosophy-of-learning / being-cared-for motifs).
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons.
- "Mi Enfoque" section (restructured 2025): two-column welcome card (B&W photo left, H2 "Hola, qué bueno que estás aquí." + subtitle "Soy Erika Yuliana Castro." + max-3-line intro), large panoramic B&W photo, centered personal-intro block (max-w-2xl, rose/emerald serif subtitle 22px, three 17px paragraphs in #1E2B28, semibold esmeralda closing line; mirrored in DE), then 3-card grid: row 1 = "Mi filosofía" + "Mis cualificaciones y formación" (unequal heights allowed), row 2 = "Qué puedes esperar de mí" centered/narrower; mobile = single column.
- "Mis cualificaciones y formación" card: three short blocks with subtle separators, small green sub-titles — "Reiki Usui Tibetano" (Maestra, federada de la Federación Española de Reiki), "Formación complementaria" (Gendai Reiki Ho, Psicología Femenina Integrativa, prácticas ancestrales), "Mi enfoque" (mirada sensible, creativa e integradora). Former "Mi formación continua"/"Mis cualificaciones" cards removed/merged; DE wording untouched but structurally mirrored.
- "Qué puedes esperar de mí": numbered items "1 · Presencia y escucha cercana", "2 · Libertad para sentir y expresarte", "3 · Compromiso, claridad y respeto" (sin diagnósticos ni promesas de resultados).

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection. Hero three-phrase motif: ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten." New card "frase de apertura" continues this motif as a single line (e.g. rhetorical question for Sesiones).
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed.
- Compliance rule: "sanación"/"terapia" (and DE "Heilung") banned site-wide; use "bienestar"/"equilibrio interior" — German wellness-sector wording norms.
- DE texts derived to mirror ES exactly; language-specific user updates apply only to the requested language, but structural changes must keep both languages rendering. The two 2025 ES card rewrites have not yet been mirrored to DE.

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6. Rose variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, backgrounds #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card background #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist "sin cortes" — alternating accents, no abrupt transitions. (User has also described it as pastel "turquesa, lavanda y rosa".)
- Services cards: badges alternate green (Formaciones, Círculos) / rose (Sesiones, Masaje); "ONLINE Y PRESENCIAL"-style labels; calligraphic Reiki kanji 霊気 watermark top-right ~5% opacity. Opening phrases italic serif in accent color (now single phrase on two cards). Pill buttons hover fill with arrow slide (soft green → emerald, soft rose → palde rosa). Card hover: -translate-y-1, duration-300, warm shadow.
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero: lake photo, dark gradient overlay, serif H1 48–56px, two CTAs, left-aligned max-width ~700px. Workshops banner: photo bg with rgba(18,68,57,.85) overlay, cream serif H2. "Sobre mí" line-height 1.8.
- Mi Enfoque card norms (user-specified): short titles, subtle separators, comfortable max reading width, generous padding, no forced equal heights, clear paragraph spacing, no mobile overflow, no artificial font-size reduction; no new illustrations/photos/animations/decor.
- Final CTA pattern: rounded-full emerald button with white text below the closing quote, smooth-scroll to Contact. Smooth-scroll anchors throughout.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors structurally, but explicit language-gated content updates touch only the requested language.
- Text changes and visual changes kept strictly separate; user frequently demands no redesign/structure changes, preserve colors, typography, icons, responsive behavior, and no auto-publish. Card rewrites reused the existing card anatomy (label/title/italic phrase/paragraphs/button) rather than redesigning.
- i18n: per-language translation files plus types/default-language module; unused English blocks kept only to preserve typing.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- The two updated ES service cards need DE mirroring (user hasn't requested it yet); DE card texts still show older copy/structure.
- Pending user confirmation of the Mi Enfoque 3-card restructure in preview (desktop + mobile).
- Earlier unverified: rose hover shade #B86B75; kanji watermark opacity; hero/intro responsive breakpoints.
- Whether residual English content should be removed from translation files; selector omits English.
- Assume future edits stay localized to requested sections unless told otherwise.