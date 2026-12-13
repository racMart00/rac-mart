# Núcleo

**rac-mart** es el sitio personal de Rafael A. Castillo Martínez en `https://rac-mart.com`. Una página en Astro: español en `/`, inglés en `/en/`. Muestra perfil, experiencia, habilidades, estudios y un formulario de contacto (Supabase `contact_messages`).

**Fase 1** = sitio one-page bilingüe + contacto + deploy Vercel. Código ya en producción. Proceso Codiva in-repo montado (artefactos 1–7, rules, panel).

Versión en `package.json`: **0.0.1** hasta cierre humano (paso 10) → entonces **1.0.0**.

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
