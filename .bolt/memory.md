# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops/monthly circles.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner based in Hannover; offerings run online (live) and in person.
- Full site redesigned section by section (hero, manifesto, services grid, workshops banner, about/Mi Enfoque/Sobre mí) with identical design in both languages.
- Manifesto: light editorial layout — opening quote, three cards ("La práctica" / "La comunidad" / "Tu ritmo"), soft CTA closing question with two link-buttons (sesiones → servicios; encuentros → talleres).

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection.
- User-supplied copy is sacred: applied verbatim in the target language — never invented, summarized, rewritten, or deleted; moved only when explicitly instructed (confirmed for "Mi Enfoque", "Mi Filosofía", "Mis cualificaciones", "Mi formación continua", "Qué puedes esperar de mí", "Sobre mí", manifesto).
- New short editorial card titles allowed only when explicitly specified by the user.
- Hero H1 (both languages, three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: "sanación" / "terapia" (and DE equivalents) banned site-wide; use "bienestar" / "equilibrio interior" — German wellness-sector wording norms.
- CTA microcopy may be crafted by user in detail (e.g. services buttons); German button texts derived to mirror ES.

## Visual design & UX direction

- Core tokens: warm cream background #F9F7F2; emerald #1B6B5A / deep #145346; body text #1E2B28; cream whites #FDFBF7 / #F0EDE6 for text on imagery. Second brand color: rose — variants #C87D87 / #D99B9B, light #E8C5CE, dark text #A65A64 / #9E525C, hover fill #B86B75, backgrounds #F5E6E8 / #F7EFF1 / #F9F2F4; soft green badge bg #E6F0ED. Card background #FCFBF9, border #E6E2D8, 16px radius.
- Palette directive: emerald + rose coexist across the whole page "sin cortes" — alternating accents, soft pink bottom sections, no abrupt transitions.
- Services cards (redesigned): pastel badge on all four (green/soft-green text for Formaciones & Círculos; pink/dark-rose text for Sesiones & Masaje — badges: "ONLINE EN VIVO", "ONLINE Y PRESENCIAL" ×2, "PRESENCIAL EN HANNOVER"); H3 titles in deep emerald with small thin-line icon (sparkles/hands/luna/hoja per card); pill (rounded-full) buttons bottom-aligned via flex-col justify-between with per-card colors and hover fill + arrow slide; card hover: transition-all duration-300, hover:-translate-y-1, subtle warm shadow. Button texts ES: "Explorar niveles y fechas →", "Reservar mi sesión →", "Ver encuentros del mes →", "Agendar sesión en Hannover →" (DE mirrors).
- Typography: serif display (Cormorant Garamond / Playfair style) headings; clean sans (Plus Jakarta / Inter style) body.
- Hero: lake photo, soft dark gradient overlay; uppercase tracking-widest label; single serif H1 (48–56px desktop, cream); 18px sans subtitle; two CTAs (solid emerald + translucent dark).
- Workshops banner: 20px-radius card, photo bg with dark-green overlay rgba(18,68,57,.85); uppercase badge; serif cream H2; cream CTA.
- Lower content sections: symmetric 2x2 equal-card grids, soft rose borders, generous padding; "Sobre mí" line-height 1.8, mb-5, 2–3 key phrases font-medium.
- Mobile legibility is a recurring priority; smooth-scroll to anchors; hero text left-aligned, max-width ~700px.

## Decisions, constraints & rationale

- ES is the design model; DE mirrors it exactly with only copy differing — language-gated changes keep Spanish output stable. All service-card redesign applied to both languages.
- Text changes and visual changes kept strictly separate; visual adjustments never alter wording.
- Shared-section redesigns confirmed for both languages; reverting = restore ES exactly, re-derive DE.
- i18n: per-language translation files plus types/default-language module; edit the specific language block by context (unused English blocks remain). Manifesto translation structure extended for card/CTA layout.
- User reviews ES/DE comparison on desktop and mobile before finishing; visual verification in preview (no autonomous browsing).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Exact rose shade per element (multiple variants) — user may fine-tune tone/spacing after preview; hover fill #B86B75 tone not yet confirmed visually.
- Whether residual English content should be removed from translation files; selector omits English.
- Mobile rendering of manifesto card 1 ("La práctica", longest text) — possible font-size adjustment pending user check.
- Hero H1 type-scale/responsive breakpoints on small screens not yet verified.
- Assume future edits stay localized to requested sections unless told otherwise.