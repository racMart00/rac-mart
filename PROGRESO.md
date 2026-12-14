# Progreso

Actualizado: 2026-12-14.

| Pieza | Estado |
|-------|--------|
| Sitio Astro bilingüe en producción | Hecho |
| Contacto Supabase `contact_messages` | Hecho |
| Deploy GitHub Actions → Vercel | Hecho |
| Árbol `docs/artefactos/` + `ARTEFACTOS.md` + `CLAUDE.md` | Hecho |
| Capas IDE (rules web, panel, temp, versión) | Hecho |
| Negocio + L-* / C-* | Hecho |
| Alcance Fase 1 | Hecho |
| Identidad / tokens | Hecho |
| Prototipo V-01…V-06 (secciones) | Hecho |
| Arquitectura HTML | Hecho |
| Docs bilingüe cortos | Hecho |
| Arquitectura de pruebas (HTML) | Hecho |
| Panel calificaciones regenerable (`docs/dev/`, gitignore) | Hecho |
| Pirámide de pruebas en código | Fuera de esta pasada |
| Cierre humano Fase 1 → `1.0.0` | Pendiente revisión |

**Enfoque actual:** backfill Codiva completado. Esperando revisión humana (paso 10) para declarar Fase 1 documentada y subir a `1.0.0`.

2026-12-13: rules `acceso-rapido` + `ship-release` (commit + sincro web: versión → PROGRESO → commit → push → Actions/Vercel). Sin APK/Drive/Play.

2026-12-13: corte Inquilia Asesores — producto en `docs/artefactos/`, panel y L-*/C-* en `docs/dev/` (no se commitea). Sin `docs/reportes/` vacío ni logo suelto. `NUCLEO.md` y `PROGRESO.md` en la raíz.

2026-12-13: rama `staging` = trabajo diario; `main` = release. El corte quedó en las skills de proyecto nuevo.

**0.1.0** — Codiva layout in-repo: product artefacts, local panel, and `staging` as the daily branch.

**0.2.0** — Evoland scroll prototype (card motion, Pendulum Road, avatars) plus the live mark, aliases, and contact form.

**0.2.1** — Fix Vercel Actions deploy: strip git noreply author so team seat check does not block production.

**0.3.0** — Evoland scroll CV is the live site (`/` and `/en/`); CI/CD remains `main` → GitHub Actions → Vercel only.

**0.4.0** — Real RAC favicon (drop Astro/.svg inventado); `staging` → Vercel preview (`deploy-staging.yml`, `staging.rac-mart.com` / `rac-mart-staging.vercel.app`) for cache/asset QA.

**0.4.1** — Fix staging alias step (`vercel alias set` has no `--yes`).

**0.5.0** — Staging = production-like preview (CDN + prod env), SEO-locked (`noindex`, robots Disallow, no sitemap); favicon cache-bust; Vercel SSO off for preview QA.

**0.5.1** — Staging uses `vercel deploy --prod --skip-domain` (prod CDN, no claim on rac-mart.com) + staging aliases only.

**0.5.2** — Preload era faces (no CDN flash of previous avatar); Pendulum Road is user Play/Pausa only (Chrome blocks autoplay).

**0.5.3** — Drop prototype/PRODUCTO side watermarks; soundtrack −60% (background level).

**0.5.4** — Dedupe Evoland beat cards (location once on Identidad; unique tiles per vista).

**0.5.5** — Evoland beats use full CV/LinkedIn copy from `cv-source` (no truncated bullets, no meta filler, no within-vista echo).

**0.5.6** — Center Evoland bentos in the HUD safe area; one CV fact per tile (no mega-cards overlapping toast/breadcrumb).

**0.5.7** — Separate overlapping Evoland tiles (asymmetric OK); Cyberpunk glitch picks a different card each beat.

**0.5.8** — Covered tiles glitch-teleport off achievements, music, and breadcrumb; era-matched glitch on every stage.

**0.5.9** — Content-sized tiles (no stretched gaps). The breadcrumb card glitches into the nearest readable slot in the same view.

**0.5.10** — Glitch no longer hides tiles: the covered card reappears inside the same view, just above the breadcrumb.

**0.5.11** — Center each Evoland beat; portrait stays in its own column; glitch no longer moves cards. L-6 and C-13…C-18 record the rule.

**0.5.12** — Active beat tiles stay opaque. The era glitch only filters; it cannot hide a card.

**0.5.13** — Restore the era glitch on one card: color slice, filter, and a short shake that returns. The card stays in its cell.

**0.5.14** — The era glitch plays once, then the card stays still. Each beat spreads across the center instead of leaving one large empty band.

**0.5.15** — Pack each beat: a short even gap, different card sizes, no empty track between tiles.

**0.5.16** — Card type is 5px larger. Preuni sits lower as a two-column block. UCI facts share one row under the title, like the intern beat.

**0.5.17** — Bonus is a closed block. Card grids shrink to the safe area. Tablet and phone stack the cards and let the beat grow so nothing sits off-screen.
