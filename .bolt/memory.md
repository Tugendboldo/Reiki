# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops.
- Site languages: Spanish and German only (compact "ES | DE" selector on mobile and desktop; English removed from selector).
- Owner based in Hannover; offerings run online (live) and in person.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection.
- User-supplied copy for sensitive sections must be applied verbatim in the target language — never invent, summarize, or rewrite; move only when explicitly instructed, never delete.
- Hero phrases: DE "Zurück zu deinen Wurzeln. / Dem Feinen lauschen. / Deinen Rhythmus achten." ES "Volver a tu raíz. / Escuchar lo sutil. / Honrar tu ritmo."

## Visual design & UX direction

- ES version is the design model; DE must mirror it exactly (font, colors, weights, spacing, alignment) when only copy differs.
- HERO (current, original ES design restored as canonical): label, large title "ERIKA NATURAL HEALING" (ES) with subtitle, category line ("Online y presencial" / "Online und vor Ort"), three long paragraphs, and two CTA buttons — ES "Descubrir sesiones y experiencias" / "Explorar formaciones de Reiki"; DE "Sitzungen und Erlebnisse entdecken" / "Reiki-Ausbildungen ansehen".
- The earlier 4-element minimal hero (label + 3-line title + tagline + 3 buttons) was rolled back at user request; DE now uses the restored ES layout with its own texts (DE title combines the three phrases: "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten.").
- Three-phrase motif sits below the hero (centered, stacked, dark green); greeting ("Hallo, schön, dass du da bist." / "Hola, qué bueno que estás aquí.") is a section title with blue→purple gradient via `bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent`; no other color rule may override it.
- Hero type left-aligned over photo, max-width 700px; one large title; no forced uppercase except label; no word breaks or overflow.
- Prefer smooth-scroll to named section anchors (`id="approach"`, services); mobile legibility is a recurring priority.

## Decisions, constraints & rationale

- Homepage is structured conditionally so Spanish stays byte-identical; all DE-only changes gated on language.
- Key lesson: redesigns of shared sections must be explicitly requested for both languages; user wanted the original ES hero design kept and only DE copy adapted to it — reverting a redesign means restoring ES exactly and re-deriving DE from it.
- Earlier fixes preserved: DE intro box has its own intro copy; greeting reinstated as gradient title in both languages.
- i18n: per-language translation files plus types/default-language module; edits target the specific language block by context (English blocks remain in files but unused by selector).
- User asks for ES/DE comparison on desktop and mobile before finishing; visual verification happens in preview (no autonomous browsing).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Whether residual English content should be fully removed from translation files; selector omits English.
- Exact design tokens (colors, type scale) not documented; infer from existing components.
- Whether long hero paragraphs should live in "Mein Ansatz" / "Mi enfoque" box or hero — currently back in hero per restored design.
- Assume future edits stay localized to requested sections unless told otherwise.