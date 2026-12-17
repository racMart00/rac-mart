# Progreso

Actualizado: 2026-12-15.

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

**0.5.18** — Evoland center recipe on all beats; Odoo frags show a short summary and expand on hover; boot chaos survives beat changes.

**0.5.19** — Ingeniero bento (chip date, stacked left frags, tall right, body in cell); Odoo infra under avatar; CV copy sync.

**WIP · Practicante (.b4)** — Same 2×2 grid. Sizes use `dvh`/`dvw` + height media. `fitBeats` only shrinks and pins to the top while scaled.

**WIP · Inicio (.b0) + L-6.9/L-6.10** — Title full width; avatar | HOY | DESDE one row. Avatar ~4.5°. Stretch OK if no overlap; fluid phone→4K.

**Rules · L-6.7 / L-6.11 / L-6.12** — Gap with clamps + bounded chaos. Very wide: 3 columns (edges absorb width; center capped). Phone may change beat layout. C-19 music, C-20 nav-rail.

**WIP · Inicio L-6.7/11** — `--gap-chaos` / `--chaos` at boot; `.bento` uses fluid `--center-max` (up to ~78–82rem); softer side pads; HOY/DESDE grow with `dvh`. Fixed duplicate `52rem` bento cap.

**WIP · L-6.13** — Centrar H+V en la **columna central** (HUD ignorado); luego expandir. L-6.1/L-6.2/C-13/C-16 actualizados: el breadcrumb no define el centro; puede solapar el borde si no tapa texto.

**WIP · Inicio .b0** — Hero: copy + avatar dentro de la misma tarjeta (avatar más grande, L-6.4). Abajo: HOY | DESDE.

**WIP · L-6.14 / L-6.15** — Caos fino ±2–5px en tarjetas simétricas. Nav-rail: nombre de etapa siempre a la izquierda del punto (color por era); tip al hover. Anotado en C-14/C-20 + proceso “fijar → anotar”.

**WIP · L-6.16** — Nav reposo: solo anterior/actual/siguiente. Hover/foco: todas + zoom 1.1; blur breadcrumb ~2.5px, resto ~0.55px (`html.nav-focus`).

**WIP · L-6.17** — Cambio de etapa en nav: glitch-out en el activo que sale + glitch-in en el nuevo (punto + nombre).

**WIP · L-6.18** — Logros: aparición con glitch-in; tip hover = título + resumen (`ach-label` + `body`), por encima de las tres columnas (overflow visible + z-index).

**WIP · L-6.19 / C-21** — Toast de logro: transición actual + glitch-in al mostrar y glitch-out al ocultar.

**WIP · L-6.20 / C-22** — Break room = Game craft (`data-break-room` + `data-bonus`). Coherencia: tip/toast/tile sin eco “paralelo al CV”; sin `data-extra` repetido; FOCO + CRAFT. Extra bonus música ≠ Break room.

**WIP · C-16 / C-03** — HUD: quitado hint rueda/rewind. Locale = chip `.lang-switch` (Idioma · English / Language · Español).

**WIP · C-16 / C-17 type** — Breadcrumb + logros ~+2.5px; crumb `clamp(.78rem,2.1vw,1rem)`; tip medalla 12px.

**WIP · L-6.13/7/14 all beats** — Centrado + padding fluido + gap `--gap-chaos` en todos los `.bento`. Quitado `margin-top` de Preuni. Nudge/chaos JS en cada tile. Columnas de retrato fluidas. Hero `.b0` no se copia.

**WIP · L-6.13 expand recipe** — `.b1`…`.b12` reconstruidos con la misma lógica de Inicio: stretch, `min-height`/`dvh`, tipo fluido, cortes 640/700/900. Sin clonar hero copy\|avatar.

**WIP · Inicio recipe full** — Avatar en `.beat-hero` (no columna). Escala de **tamaño** tipográfico única; familia por era. Caos boot = fuerza Inicio en todos los beats. L-6.4 / C-15 actualizados.

**WIP · --display-scale** — Tamaño óptico por era (era 2 Press Start `.58`, era 5 Orbitron `.86`) en roles `--display` + HUD crumb; cuerpo sin factor. Evita desborde.

**WIP · wrap + music width** — Centro más estrecho (era 2 aún más); títulos con más line-height/wrap. Music-chip más ancho (~3 líneas).

**WIP · frag 3 líneas** — Frags ~22rem + sin word-break en títulos Press Start; centro era 2 ~52rem.

**WIP · L-6.2 revert** — Deshecho bleed/overlay bajo Logros. Centro otra vez `clamp` + pads; `overflow:hidden`. L-6.2/L-6.11 y evoland-layout restaurados.

**WIP · roles 1 fila** — `.b4`/`.b6`: hero + 4 frags en una fila (2 filas total). `--center-max` más ancho (sigue dentro de pads). Teléfono: 2×2.

**WIP · L-6.21 / C-23** — Solo Odoo: `.sum` coherente + expand hover con transición al `.body`. Tip flotante fuera.

**WIP · L-6.14b** — `applyBeat` ya no borra `--tx`/`--ty`/`--rot`; el caos de boot sobrevive al navegar.

**WIP · L-6.21 / C-23 bento** — Odoo: Arquitectura izq; infra bajo avatar (no cruza retrato/crumb). Practicante intacto.

**0.6.0** — Capa responsiva Evoland (2026-12-17, desde el diseño de 13 beats × 8 resoluciones + Estados). Solo CSS al final del `<style>` del prototipo (`CAPA RESPONSIVA 0.6.0`): escala `--ui` (≥1500×880 → 1.2, ≥2200×1250 → 1.55, ≥3000×1900 → 2.2), caps de centro 860/1400/1700/2400 (560 tablet, 322 móvil), rieles laterales reservados (medallas | HUD + nav), <1024px barra inferior (HUD) + puntos a la derecha, Ingeniero y Odoo con avatar alto a la derecha, chips `<ul class="fill">` en Ingeniero c, Odoo c y Skills e. El JS no se tocó. Pendiente: copy de beats en `/en/` sigue en español; chips Planning/Dailies/Reviews/Retros de Skills los inventó el diseño (confirmar si se quedan); L-6.21/C-23 en `docs/dev` (gitignored) deben actualizarse a mano (avatar de Practicante/Odoo alto a la derecha); beats 9–11 en móvil 390×844 aún reducen al mínimo (0.55) y rozan la barra inferior.
