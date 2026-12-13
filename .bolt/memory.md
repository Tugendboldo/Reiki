# Project memory

## Product intent & audience

- Multilingual (Spanish, German, English) personal website for Erika, a federated Reiki master (12+ years) offering Reiki circles, trainings, workshops, and sessions — online and in Hannover.
- Primary audience: women who feel they live on autopilot and seek a space to reconnect with themselves ("ser hogar para ti").
- Sections referenced so far: Portada (hero), Formaciones, Contacto. Site is i18n-aware; UI copy exists in all three languages.

## Brand personality & voice

- Warm, honest, direct; "tú/du/you" second person; emotionally resonant, non-promotional phrasing.
- Hero tone across all languages: short, evocative two-line structure ("Cuidas de todo. / Aquí aprendes a ser hogar para ti." / "Du kümmerst dich um alles. / Hier lernst du, dir selbst ein Zuhause zu sein." / "You take care of everything. / Here you learn to be a home for yourself.").
- Preserve existing wording elsewhere unless explicitly requested.

## Visual design & UX direction

- Hero has a background photo; user wants photo, colors, and typography preserved.
- Turquoise accent: second line of the hero title (all languages).
- Pattern: single centered "mirrored situation" block below hero ("¿Te pasa?" / "Kennst du das?" / "Does that sound familiar?") ending with "Aquí nada se fuerza."; replaced earlier multiple intro phrases + services box.
- Buttons use primary/secondary hierarchy linking to Contacto and Formaciones (localized per language: e.g. "Ven al círculo"/"In den Kreis kommen"/"Join the circle").
- Brand name "Erika Natural Healing" next to the logo in the menu, including small/mobile screens.
- Mobile responsiveness is an explicit requirement for all edits.

## Decisions, constraints & rationale

- Hero standardized in all three languages: label "MAESTRA DE REIKI FEDERADA · MÁS DE 12 AÑOS" (localized: "Federierte Reiki-Meisterin · über 12 Jahre" / "Federated Reiki Master · over 12 years"); title, subtitle (círculos, formaciones, talleres, sesiones; online y Hannover), buttons, and centered block applied consistently.
- Layout is shared across languages; only copy differs per locale — future hero/section changes should be mirrored in all three language versions.
- Scope discipline: only hero, the block below it, and menu label changed so far; background photo, colors, typography untouched.
- Stack is Vite + React (see authoritative `.bolt/prompt` for stack conventions).

## Open questions & assumptions

- Full section inventory and design tokens (exact turquoise hex, fonts) not yet documented here.
- i18n mechanism (library vs. per-locale files) not yet recorded; assume changes must be applied per language file.
- Assume future edits keep the warm second-person voice and mobile-first responsive behavior.