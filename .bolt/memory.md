# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner based in Hannover; offerings run online (live) and in person.
- Full site redesigned section by section (hero, manifesto, services grid, workshops banner, about/Mi Enfoque/Sobre mí) with identical design in both languages.
- Manifesto section restructured into a light editorial layout: opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), and a soft CTA closing question with two link-buttons (sesiones individuales → servicios; encuentros y talleres → talleres).

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection.
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed. Confirmed for "Mi Enfoque", "Mi Filosofía", "Mis cualificaciones", "Mi formación continua", "Qué puedes esperar de mí", "Sobre mí" and the manifesto texts.
- New short editorial card titles may be added to existing exact paragraphs only when explicitly specified by the user (e.g. "La práctica", "La comunidad", "Tu ritmo" in the manifesto).
- Hero H1 (both languages, three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: words "sanación" / "terapia" (and DE equivalents) are banned site-wide; replace with "bienestar" / "equilibrio interior" — strict German wellness-sector wording norms.

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6 for text on imagery. Second brand color: soft rose (#D99B9B, light #E8C5CE) and soft pink background (#F7EFF1 / #F9F2F4). Card background #FCFBF9 with subtle border #E6E2D8, 16px radius.
- Palette integration directive: emerald + rose coexist across the whole page "sin cortes" — rose decorative lines in top sections, alternating emerald/rose accents (labels, icons), bottom sections on soft pink background with no abrupt transitions.
- Manifesto (current design): rose thin decorative line + centered opening quote in emerald serif 24px, max-w-2xl; three horizontal cards (3 cols desktop / 1 col mobile), left-aligned text, small minimalist icons alternating emerald/rose (hoja, círculo, brújula); closing centered question with two elegant arrow link-buttons (soft emerald solid / rose-bordered cream). Longest card text ("La práctica") may need smaller mobile font — pending user check.
- Typography: serif display (Cormorant Garamond / Playfair Display style) headings; clean sans (Plus Jakarta Sans / Inter style) body.
- Hero: lake photo, soft dark gradient overlay; uppercase tracking-widest label; single serif H1 (48–56px desktop, cream); 18px sans subtitle; two horizontal CTAs (solid emerald primary + translucent dark secondary).
- Services: 2x2 card grid, white/off-white cards, border #E6E2D8, 16px radius, p-8, gentle hover; italic serif closing line below grid.
- Workshops banner: 20px-radius card, photo bg with dark-green overlay rgba(18,68,57,.85); uppercase badge; serif cream H2; cream CTA.
- Readability pattern for lower content sections: symmetric 2x2 grids of equal-size cards with generous padding, soft rose borders, good paragraph separation. "Sobre mí": line-height 1.8, mb-5 spacing, 2–3 key phrases font-medium (not bold).
- Mobile legibility is a recurring priority; smooth-scroll to named anchors; hero text left-aligned over photo, max-width ~700px.

## Decisions, constraints & rationale

- ES version is the design model; DE mirrors it exactly, with only copy differing — all DE-only changes gated on language so Spanish output stays stable. Manifesto redesign was applied to both ES and DE with exact texts.
- Text changes and visual changes are kept strictly separate: visual adjustments must never alter wording.
- Redesigns of shared sections must be confirmed for both languages; reverting means restoring ES exactly and re-deriving DE from it.
- i18n: per-language translation files plus types/default-language module; edit the specific language block by context (unused English blocks remain in files). Manifesto translation structure was extended to support the new card/CTA layout.
- User reviews ES/DE comparison on desktop and mobile before finishing; visual verification happens in preview (no autonomous browsing).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Exact rose shade per element (#E8C5CE / #D99B9B / #F7EFF1 / #F9F2F4) — user may fine-tune tone/spacing after preview.
- Whether residual English content should be removed from translation files; selector omits English.
- Mobile rendering of manifesto card 1 ("La práctica", longest text) — user may request font-size adjustment after preview.
- Exact type-scale/responsive breakpoints for hero H1 on small screens not yet verified by user.
- Assume future edits stay localized to requested sections unless told otherwise.