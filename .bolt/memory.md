# Project memory

## Product intent & audience

- Personal practitioner website for "Erika Natural Healing" — Reiki Usui master offering individual sessions, Reiki trainings (Ausbildungen, taught in Spanish), and experiential workshops.
- Site languages: Spanish and German only (compact "ES | DE" selector; English removed from selector).
- Owner based in Hannover; offerings run online (live) and in person.
- Homepage fully redesigned section by section (hero, manifesto, services grid, workshops banner, about) with identical design in both languages.

## Brand personality & voice

- Calm, reflective, poetic copy centered on presence, listening to the body, inner connection.
- User-supplied copy must be applied verbatim in the target language — never invent, summarize, or rewrite; move only when explicitly instructed, never delete.
- Hero H1 (both languages, three-phrase motif): ES "Volver a tu raíz. Escuchar lo sutil. Honrar tu ritmo." / DE "Zurück zu deinen Wurzeln. Dem Feinen lauschen. Deinen Rhythmus achten."
- Compliance rule: words "sanación" / "terapia" (and DE equivalents) are banned site-wide; replace with "bienestar" / "equilibrio interior" — strict German wellness-sector wording norms.

## Visual design & UX direction

- Design tokens (now documented): background warm cream #F9F7F2; emerald #1B6B5A / deep #145346; body text dark green/charcoal #1E2B28 (manifesto body #2C3A36, closing #3A4A46); soft gold/earth accents; cream whites #FDFBF7 / #F0EDE6 / #F5F2EB for text on imagery.
- Typography: serif display (Cormorant Garamond / Playfair Display style) for headings; clean sans (Plus Jakarta Sans / Inter style) for body; fonts added in index.html.
- Hero: lake photo with soft dark gradient overlay (rgba(15,32,28,.55) → rgba(15,32,28,.35)); uppercase tracking-widest label (12px) with credentials; single serif H1 (48–56px desktop, cream); 18px sans subtitle (max ~65 chars wide); two horizontal CTAs — solid emerald primary + translucent dark secondary with thin white border. The old giant "ERIKA NATURAL HEALING" center title was removed per redesign.
- Manifesto: cream background, py-20 whitespace, no floating white box; three key lines in emerald serif (26–30px), body in centered max-w-2xl sans (17px, line-height 1.7).
- Services: 2x2 card grid — white/off-white cards, subtle border #E6E2D8, 16px radius, p-8, gentle hover; each card has modality label, description, and arrow link; italic serif closing line below grid (19px, centered, max-w-2xl).
- Workshops banner: wide 20px-radius card, photo background with elegant dark-green overlay rgba(18,68,57,.85); badge "MOVIMIENTO · CREATIVIDAD · COMUNIDAD" (11px uppercase tracking-widest); serif cream H2 "Explorar, crear y compartir"; cream CTA button.
- About: two balanced columns on desktop — B&W photo with soft rounded corners left; right column with serif emerald greeting (36px, gradient treatment from earlier may be superseded — verify) and structured text.
- Mobile legibility is a recurring priority; prefer smooth-scroll to named section anchors; hero text left-aligned over photo, max-width ~700px, no overflow or word breaks.

## Decisions, constraints & rationale

- ES version is the design model; DE mirrors it exactly, with only copy differing — all DE-only changes gated on language so Spanish output stays stable.
- Redesigns of shared sections must be explicitly confirmed for both languages; reverting means restoring ES exactly and re-deriving DE from it.
- i18n: per-language translation files plus types/default-language module; edit the specific language block by context (unused English blocks remain in files).
- User asks for ES/DE comparison on desktop and mobile before finishing; visual verification happens in preview (no autonomous browsing).
- Stack: Vite + React (global tooling/UI instructions live in `.bolt/prompt`).

## Open questions & assumptions

- Whether the earlier blue→purple gradient greeting styling still applies or is replaced by the solid emerald serif heading in the new About design — verify against implementation.
- Whether residual English content should be removed from translation files; selector omits English.
- Exact type-scale/responsive breakpoints for hero H1 on small screens not yet verified by user.
- Assume future edits stay localized to requested sections unless told otherwise.