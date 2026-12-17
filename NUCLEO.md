# Núcleo

**rac-mart** es el sitio personal de Rafael A. Castillo Martínez en `https://rac-mart.com`. Experiencia **Evoland** (scroll por eras) en Astro: español en `/`, inglés en `/en/` (misma narrativa; meta/formulario localizados). Contacto via Supabase `contact_messages`. Capa responsiva 0.6.0 (CSS al final del prototipo; regla `.cursor/rules/evoland-layout.mdc`). Fuente UI: `docs/artefactos/prototipos/rac-mart-fase1-prototipo.html` → `src/lib/evoland.ts`.

**Fase 1** = sitio bilingüe + contacto + deploy Vercel. `staging` = preview tipo producción pero SEO-locked (`noindex`, sin sitemap; `deploy-staging.yml` → `rac-mart-staging.vercel.app` / `staging.rac-mart.com`); `main` = producción indexable (`deploy.yml` → `rac-mart.com`). Proceso Codiva in-repo montado (artefactos 1–7, rules, panel).

Versión en `package.json`: ver `PROGRESO.md`. Cierre humano Fase 1 documentada → **1.0.0**.

## Mapa corto

| Qué | Dónde |
|-----|--------|
| L-* | `docs/dev/reglas-logicas.md` |
| C-* | `docs/dev/componentes-compartidos.md` |
| Negocio | `docs/artefactos/negocio/rac-mart-logica-negocio.html` |
| Alcance F1 | `docs/artefactos/alcance/rac-mart-fase1-alcance.html` |
| Prototipo | `docs/artefactos/prototipos/rac-mart-fase1-prototipo.html` |
| Arquitectura | `docs/artefactos/arquitectura/rac-mart-arquitectura-fase1.html` |
| Pruebas | `docs/artefactos/pruebas/rac-mart-arquitectura-pruebas-fase1.html` |
| Docs EN/ES | `docs/en/` · `docs/es/` |
| App | `src/pages/`, `src/components/`, `src/data/profile.ts`, `src/layouts/` |
| Panel | `docs/dev/panel-calificaciones.html` (local) |
| Twin proceso | `D:\Cursor-T\andys-arcade` |

## Stack

Astro 7 · Tailwind 4 · Supabase JS (anon insert) · Vercel vía GitHub Actions · Node ≥ 22.
