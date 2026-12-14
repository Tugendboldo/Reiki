# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen/formaciones), and experiential workshops.
- Site languages are now Spanish and German only; the header includes a compact "ES | DE" selector that is visible on mobile (in both desktop menu and mobile dropdown menu). The English option was removed from the selector; visitors with a saved "English" preference stay in English until they pick ES or DE.
- Owner is based in Hannover; offerings run both online (live) and in person. Reiki-Ausbildungen are taught in Spanish (noted in German hero copy).

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, and inner connection.
- User supplies exact copy for sensitive sections (hero, intro) and expects it applied verbatim in the target language, without rewriting — preserve wording unless explicitly changed.
- Signature phrasing: ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo."; DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."

## Visual design & UX direction

- Hero structure: small label lines (name, credentials, tagline lines, "Online y presencial"/"Online und vor Ort"), large title, multi-paragraph intro text, two CTA buttons (services anchor, formaciones page).
- Keep identical design, colors, typography, and photos across languages when only copy changes; respect intended line breaks in text boxes.
- Mobile legibility matters — readable font sizes for hero/intro on small screens.
- Language selector should remain compact and always visible, including in the mobile menu.
- Prefer smooth-scroll to named section anchors (`id="approach"`, services) for CTA buttons.

## Decisions, constraints & rationale

- Added ES | DE language selector in the menu, visible on mobile, without touching the Spanish version.
- Applied user-provided German texts verbatim to the DE hero (labels, title, three paragraphs, buttons: "Sitzungen und Erlebnisse entdecken" → services section; "Reiki-Ausbildungen ansehen" → Formaciones page) and DE intro (title + five paragraphs), same design as Spanish.
- English option removed from the selector to simplify to ES | DE per user request.
- i18n structure: per-language translation files plus a types/default-language module; language blocks are currently identical in structure, so edits target the specific language block by context.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Confirm whether any English content should be kept or fully removed from translation files later; selector currently omits English.
- Exact design system tokens (colors, type scale) are not documented here; infer from existing components when styling.
- Assume future edits stay localized to requested sections unless told otherwise.