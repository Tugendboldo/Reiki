# Project memory

## Product intent & audience

- Personal/practitioner website presenting the owner's philosophy, practice, and offerings.
- Content appears to be German-language (sections like "Mein Ansatz"), revising the earlier assumption that the site is Spanish; mixed or updated language context should be confirmed.
- Homepage flow includes services overview, approach section ("Mein Ansatz", `id="approach"`), about, and contact sections, plus a workshop banner.

## Brand personality & voice

- Honest, personal, and reflective copy.
- Preserve established wording unless a specific text change is requested.

## Visual design & UX direction

- Homepage uses a linear, sectioned layout; workshop banner now sits between the services overview and the "Mein Ansatz" (approach) section so visitors see it earlier.
- Prefer stable placement of banners/CTAs relative to named sections; content, image, and click behavior of existing components should remain unchanged when repositioning.

## Decisions, constraints & rationale

- Moved the workshop banner above the "Mein Ansatz" section (was previously between About and Contact) to increase early visibility; verified build passes.
- Earlier: removed an introductory sentence from the philosophy section ("Mi Filosofía") so it begins directly with "Mi práctica se fundamenta en el Reiki Usui Tibetano…"; all other content left intact.
- Project uses Vite with React (per framework setup; global instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Site language is ambiguous: earlier context was Spanish ("Mi Filosofía"), latest section names are German. Confirm the active language(s) before making copy edits.
- Exact page structure and design system are not fully documented here.
- Assume future edits should be localized and avoid unrelated changes unless requested.