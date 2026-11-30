# Project memory

## Product intent & audience

- Personal portfolio website for **Abdoulaye Biaye**, built incrementally in stages (Étapes).
- Audience: potential clients, employers, collaborators viewing Abdoulaye's work.
- Site content is in **French**.

## Brand personality & voice

- Professional, clean portfolio tone.
- Content tied to Dakar, Senegal (JOJ Dakar 2026, Dakar Connect, loisirs à Dakar).

## Visual design & UX direction

- **Stack**: Next.js, Tailwind CSS, shadcn/ui.
- **Accessibility is a high priority** (senior a11y-focused dev).
- **Mobile-first** responsive design.
- **Section spacing**: 64px mobile, 96px desktop.
- **Animations**: soft fade/slide-up, max 300ms, disabled when `prefers-reduced-motion` is active.
- **Card hover**: shadow intensifies in 200ms.
- **Images**: 16:9 aspect ratio; no stock photos; placeholders show "Capture du projet (à venir)".
- **Descriptions**: max 2 lines.
- **Grid breakpoints**: mobile 1 col, tablet (≥768px) 2 cols, desktop (≥1024px) 3 cols.
- **No hardcoded colors or fonts** — all from design system/rules.

## Decisions, constraints & rationale

- **6 total sections**: Hero, À propos, Compétences, Projets, + 2 more (unknown). Currently at Étape 6 (section 4/6).
- **Reusable components**: `CarteProjet` and technology pastilles created at Étape 5, stored in `src/components/public/`.
- **Texts hardcoded in components** for now — will be connected to a database later.
- **No Demo/Code links yet** — will be added later from an admin panel.
- **Project detail page** deferred to Étape 7 (not yet built).
- **Do not modify**: Hero, À propos, Compétences, or rule files (`REGLES_PROJET.md`, `REGLES_DESIGN.md`).
- Section uses `#projets` anchor for Hero button and nav link routing.

## Open questions & assumptions

- Remaining 2 sections (5 and 6 sur 6) are unspecified.
- Database integration and admin panel are planned but not yet implemented.
- Future admin will manage project links, images, and possibly content.