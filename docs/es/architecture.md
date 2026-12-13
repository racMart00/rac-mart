# Arquitectura (corta)

- **Cliente:** Astro 7 + Tailwind 4. Páginas ES/EN → `Page.astro` + `Base.astro`.
- **Datos UI:** `src/data/profile.ts`.
- **Contacto:** `ContactForm.astro` → insert anon Supabase.
- **DB:** `supabase/migrations/` tabla `contact_messages` (RLS insert-only).
- **Deploy:** GitHub Actions → Vercel.
- **Proceso:** artefactos y panel en `docs/` (twin Andy's Arcade, sin Flutter).

Detalle: `docs/artefactos/arquitectura/rac-mart-arquitectura-fase1.html`.
