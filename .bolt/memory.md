# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops.
- Site languages: Spanish and German only (compact "ES | DE" selector visible on mobile and desktop menu; English removed from selector, saved English preference persists until user picks ES/DE).
- Owner based in Hannover; offerings run online (live) and in person.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection.
- User supplies exact copy for sensitive sections and expects it applied verbatim in the target language — never invent, summarize, move, or rewrite texts (user-supplied relocations are the exception: move as instructed, never delete).
- New hero copy (one phrase per line): DE "Zurück zu deinen Wurzeln. / Auf das Leise hören. / Deinem Rhythmus folgen." ES "Volver a tu raíz. / Escuchar lo sutil. / Honrar tu ritmo."
- Hero tagline: DE "Reiki, bewusste Bewegung und Kreativität: für dich allein oder in der Gruppe." ES "Reiki, movimiento consciente y creatividad: a solas o en grupo."

## Visual design & UX direction

- ES version is the design model; DE must match it exactly (font, colors, weights, spacing, alignment) when only copy differs. Never alter ES, photos, menu, or language selector when editing DE.
- HERO (redesigned, both languages identical layout): exactly 4 elements above the fold (desktop + mobile): label, 3-line title, tagline, 3 buttons.
  - Label: DE "USUI-REIKI-MEISTERIN · HANNOVER & ONLINE" / ES "MAESTRA DE REIKI USUI · HANNOVER Y ONLINE".
  - Title max 44px desktop, 28px mobile; tagline 18px.
  - Buttons: DE "Reiki-Sitzung" / "Reiki-Ausbildung (auf Spanisch)" / "Kreis & Workshops"; ES "Sesión de Reiki" / "Formación de Reiki" / "Círculo y talleres" — each anchors to its own section.
- Removed from hero: large name "ERIKA NATURAL HEALING", category line ("ONLINE UND VOR ORT" line), long hero paragraphs, prior CTA buttons.
- Long paragraphs moved into "Mein Ansatz" / "Mi enfoque" box; no repeated ideas between hero, intro box, and approach section.
- Three-phrase motif now lives below the hero (centered, stacked, dark green).
- Greeting ("Hallo, schön, dass du da bist." / "Hola, qué bueno que estás aquí.") is section title with blue→purple gradient via `bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`; no other color rule may override it.
- Hero type left-aligned over photo, max-width 700px; one large title only; no forced uppercase except label; no word breaks or overflow.
- Prefer smooth-scroll to named section anchors (`id="approach"`, services).
- Mobile legibility is a recurring priority.

## Decisions, constraints & rationale

- Homepage restructured conditionally so Spanish version stays byte-identical; all DE changes gated on language.
- Earlier fixes preserved: DE intro box has its own intro copy (distinct from former hero text); greeting reinstated as gradient title in both languages.
- i18n structure: per-language translation files plus types/default-language module; edits target the specific language block by context (English blocks remain in files but unused by selector).
- User asks for ES/DE comparison on desktop and mobile before finishing; visual verification happens in preview (no autonomous browsing).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Whether residual English content should be fully removed from translation files; selector omits English.
- Exact design tokens (colors, type scale) not documented; infer from existing components.
- Assume future edits stay localized to requested sections unless told otherwise.