## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Codiva process (this repo)

- Source of truth: `docs/artefactos/` (see `ARTEFACTOS.md`). Panel and L-*/C-* live in gitignored `docs/dev/`.
- Day start: read `NUCLEO.md` and `PROGRESO.md`; open the panel once per day (`docs/dev/panel-calificaciones.html`).
- Do not invent sections, routes, tables, or business rules. Drift vs artefacts = hallazgo.
- Product twin for process only: Andy's Arcade (`D:\Cursor-T\andys-arcade`). Do not copy its brand or Flutter stack.
- Scratch only in `temp/`. Secrets only via `.env` / `PUBLIC_SUPABASE_*` (never commit).

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
