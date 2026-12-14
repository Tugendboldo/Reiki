# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings/formaciones, and experiential workshops.
- Primary audience language is Spanish; the site has a language selector with German, English, and Spanish versions (German section names like "Mein Ansatz" earlier caused language confusion — now explained by i18n).
- Homepage flow: hero (portada), introduction/approach section ("Mi Enfoque"/"Mein Ansatz", `id="approach"`), services, about, contact; a workshop banner sits between services and the approach section.
- Owner is based in Hannover; offerings run both online (live) and in person.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, and inner connection.
- User supplies exact copy for sensitive sections and expects it applied verbatim, without rewriting — preserve wording unless explicitly changed.
- Signature phrasing introduced in the hero: "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo."

## Visual design & UX direction

- Hero structure: small label lines (name, title/credentials, tagline lines, "Online y presencial"), large title, multi-paragraph intro text, two CTA buttons (services anchor, formaciones page).
- Users care about legibility on mobile — hero and intro text should use readable font sizes on small screens.
- Preserve existing colors, typography, and photos when only text changes are requested.
- Text boxes in the intro should respect line breaks where intended.
- Prefer smooth-scroll to named section anchors (`id="approach"`, services) for CTA buttons.

## Decisions, constraints & rationale

- Fully replaced hero and intro copy with user-provided exact texts (label, title, subtitle, three text paragraphs, intro title + five paragraphs, two buttons with destinations: services section and Formaciones page).
- The new Spanish copy was applied across all three language versions (de/en/es) so it displays identically regardless of selector; user was informed and may request per-language variants later — treat this as a pending possible follow-up.
- Earlier: workshop banner moved above the "Mein Ansatz" section for early visibility; removed an intro sentence from the philosophy section.
- i18n structure: translations live in a translations file per language plus a types/default-language module; hero keys were extended with new fields.
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Should German and English versions eventually get their own translations of the new copy, or keep the Spanish text everywhere? Awaiting user direction.
- Exact design system tokens (colors, type scale) are not documented here; infer from existing components when styling.
- Assume future edits stay localized to requested sections unless told otherwise.