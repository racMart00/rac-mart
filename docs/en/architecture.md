# Architecture (short)

- **Client:** Astro 7 + Tailwind 4. ES/EN pages → `Page.astro` + `Base.astro`.
- **UI data:** `src/data/profile.ts`.
- **Contact:** `ContactForm.astro` → anon Supabase insert.
- **DB:** `supabase/migrations/` table `contact_messages` (RLS insert-only).
- **Deploy:** GitHub Actions → Vercel.
- **Process:** artefacts and panel under `docs/` (Andy's Arcade twin; no Flutter).

Detail: `docs/artefactos/arquitectura/rac-mart-arquitectura-fase1.html`.
