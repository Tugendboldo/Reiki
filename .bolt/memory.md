# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops.
- Site languages: Spanish and German only (compact "ES | DE" selector visible on mobile and desktop menu; English removed from selector, saved English preference persists until user picks ES/DE).
- Owner based in Hannover; offerings run online (live) and in person.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection.
- User supplies exact copy for sensitive sections and expects it applied verbatim in the target language — never invent, summarize, move, or rewrite texts.
- German tagline/title: "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten." (also used as the three-sentence motif).

## Visual design & UX direction

- ES version is the design model; DE must match it exactly (font, colors, weights, spacing, alignment) when only copy differs. Never alter ES, photos, menu, or language selector when editing DE.
- Hero type scale (desktop/mobile px): label 13/11, name 16/14, title 48/30, category lines 14/12, body 18/16 with 1.6 line-height, buttons 16/16, three phrases 22/20, greeting 36/28.
- Hero rules: left-aligned over photo, max-width 700px; one large title only (nothing else larger); no forced uppercase except label and name; no word breaks or overflow; hero grows in height so all content is visible.
- DE hero structure: green label (credentials line), white name "ERIKA NATURAL HEALING", white title, turquoise category lines + "ONLINE UND VOR ORT", three white body paragraphs, two buttons ("Sitzungen und Erlebnisse entdecken" → services anchor; "Reiki-Ausbildungen ansehen" → Formaciones page).
- Three-phrase block: centered, dark green, stacked vertically.
- Intro box: centered text, five paragraphs (DE uses its own intro copy there, distinct from hero).
- "Mein Ansatz" section: greeting restored as title with blue→purple gradient (as in ES): DE "Hallo, schön, dass du da bist." — photo and content same as ES.
- Prefer smooth-scroll to named section anchors (`id="approach"`, services).
- Mobile legibility is a recurring priority.

## Decisions, constraints & rationale

- German homepage restructured conditionally so Spanish version stays byte-identical; all DE changes gated on language.
- Fixed earlier issue where DE intro box repeated hero text; now shows the five-paragraph intro.
- Greeting reinstated as gradient title in DE to match ES pattern.
- i18n structure: per-language translation files plus types/default-language module; edits target the specific language block by context.
- User asks for ES/DE comparison on desktop and mobile before finishing; visual verification happens in preview (no autonomous browsing).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Whether residual English content should be fully removed from translation files; selector omits English.
- Exact design tokens (colors, type scale) not documented; infer from existing components.
- Assume future edits stay localized to requested sections unless told otherwise.