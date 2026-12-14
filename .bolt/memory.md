# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner based in Hannover; offerings run online (live) and in person.
- Full site redesigned section by section (hero, manifesto, services grid, workshops banner, about/Mi Enfoque/Sobre mí) with identical design in both languages.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection.
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed. This was re-confirmed for "Mi Enfoque", "Mi Filosofía", "Mis cualificaciones", "Mi formación continua", "Qué puedes esperar de mí" and "Sobre mí" — all texts must stay exactly as written.
- Hero H1 (both languages, three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: words "sanación" / "terapia" (and DE equivalents) are banned site-wide; replace with "bienestar" / "equilibrio interior" — strict German wellness-sector wording norms.

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6 for text on imagery. New second brand color: soft rose (#D99B9B, light #E8C5CE) and soft pink background (#F7EFF1 / #F9F2F4).
- Palette integration directive (user-requested): emerald + rose must coexist across the whole page "sin cortes". Rose details appear in the top sections (thin decorative line under hero label, line before manifesto, service-card labels alternating emerald/rose). Bottom sections ("Mi Enfoque", "Sobre mí") sit on the soft pink background with no abrupt transitions.
- Bottom sections: H2s ("Hola, qué bueno que estás aquí", "Sobre mí") and card titles in deep emerald; icons alternate emerald/rose (Filosofía verde, Cualificaciones rosa, Formación verde, Qué esperar rosa). Contact button changed from blue-purple gradient to solid emerald.
- Typography: serif display (Cormorant Garamond / Playfair Display style) headings; clean sans (Plus Jakarta Sans / Inter style) body.
- Hero: lake photo, soft dark gradient overlay; uppercase tracking-widest label; single serif H1 (48–56px desktop, cream); 18px sans subtitle; two horizontal CTAs (solid emerald primary + translucent dark secondary). Old giant "ERIKA NATURAL HEALING" center title removed.
- Manifesto: cream background, py-20, three key lines in emerald serif, centered max-w-2xl body.
- Services: 2x2 card grid, white/off-white cards, border #E6E2D8, 16px radius, p-8, gentle hover; italic serif closing line below grid.
- Workshops banner: 20px-radius card, photo bg with dark-green overlay rgba(18,68,57,.85); uppercase badge; serif cream H2; cream CTA.
- Readability pattern for lower content sections: symmetric 2x2 grids of equal-size cards with generous padding, soft rose borders, and good paragraph separation. "Sobre mí" text kept intact but with line-height 1.8, mb-5 paragraph spacing, and 2–3 key phrases highlighted with font-medium (not bold).
- Mobile legibility is a recurring priority; smooth-scroll to named anchors; hero text left-aligned over photo, max-width ~700px.

## Decisions, constraints & rationale

- ES version is the design model; DE mirrors it exactly, with only copy differing — all DE-only changes gated on language so Spanish output stays stable.
- Text changes and visual changes are kept strictly separate: visual adjustments must never alter wording.
- Redesigns of shared sections must be confirmed for both languages; reverting means restoring ES exactly and re-deriving DE from it.
- i18n: per-language translation files plus types/default-language module; edit the specific language block by context (unused English blocks remain in files).
- User reviews ES/DE comparison on desktop and mobile before finishing; visual verification happens in preview (no autonomous browsing).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Exact rose shade choice among #E8C5CE / #D99B9B / #F7EFF1 / #F9F2F4 per element — user may want tone/spacing fine-tuning after preview.
- Whether residual English content should be removed from translation files; selector omits English.
- Exact type-scale/responsive breakpoints for hero H1 on small screens not yet verified by user.
- Assume future edits stay localized to requested sections unless told otherwise.