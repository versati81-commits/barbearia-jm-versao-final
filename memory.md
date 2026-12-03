# Project memory

## Product intent & audience

- Production website for **Barbearia JM do Dangereux** — a barbershop that also offers nail services, in a Portuguese-speaking market (European Portuguese / pt-PT).
- Site is live/complete; user expects incremental, surgical edits only — never rebuilds or redesigns.
- Key existing user tasks: find location via Google Maps button; contact via WhatsApp; view services/gallery; schedule appointments.
- Cross-device responsiveness (mobile 375px, tablet 768px, desktop 1024/1440px) is an ongoing quality goal.

## Brand personality & voice

- European Portuguese copy (e.g. «VER LOCALIZAÇÃO NO GOOGLE MAPS», «O Nosso Trabalho»).
- Formal, direct tone; preservation of existing wording is mandatory.
- Brand name "Barbearia JM do Dangereux" is canonical; treat as fixed.
- Site includes a photo collage section ("O Nosso Trabalho") plus individual nail-service photos.

## Visual design & UX direction

- Existing design system, colors, typography, copy, layout, animations, and imagery must remain untouched unless explicitly requested.
- Responsive across mobile, tablet, and desktop; no horizontal overflow, no overlapping elements, no clipped text.
- Nail-service photos (in "O Nosso Trabalho") are standardized into uniform 4:3 cards with `object-fit: cover`. Latest approved layout: **fixed two-column grid at ALL screen sizes, including mobile** (no longer stacked on phones), equal card dimensions, uniform small gap, width-safe (no overflow). Must not be reverted to stacked/1-column on mobile.
- Photos must not be stretched/deformed, oversized, or nearly full-screen; corners, spacing, and style must match the rest of the site.
- Other responsive patterns still in place: clamp/scaled titles and spacing on mobile; the non-nail gallery collage adapts column count at tablet breakpoints; footer protected against text clipping; page-width overflow guards.

## Decisions, constraints & rationale

- Authoritative `.bolt/prompt` exists with global instructions (Vite+React, Tailwind, Lucide React, `@/` path alias); do not duplicate here.
- Official Google Maps link (use as-is): `https://maps.app.goo.gl/WCc3CEsnugjvTb7ZA`.
- Location button label: «VER LOCALIZAÇÃO NO GOOGLE MAPS»; opens in new tab/app.
- Explicit preservation list (do not alter without request): logo/identity, colors/typography/style, service texts and names, contacts and WhatsApp messages, hours, location/Maps integration, gallery photos unrelated to nails, navigation/animations/functionality, section order and organization.
- Work directly in existing components; only adjust responsive classes/styles. Prefer surgical edits over replacing whole components.
- Completed passes: (1) nail photos fixed into 4:3 uniform cards; (2) full responsive audit — mobile titles/spacing, tablet gallery columns, footer clipping fix, overflow protection; (3) nail photos switched to a two-column grid on all screen sizes (mobile included) per explicit user request. Build + type check passed each time.
- Do not publish or delete files; deliver a change summary and report anything untestable.

## Open questions & assumptions

- Whether an embedded Google Map is desired in future (currently only an external link button).
- Visual QA on real devices (375/768/1024/1440px) is not possible — rely on code-level checks (build + types); user may request responsive tuning after review. Two-column mobile grid for nail photos has been code-verified only.