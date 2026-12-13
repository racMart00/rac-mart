# Artefactos

Fuente de verdad de rac-mart. El producto vive en este repo.

## Producto (`docs/artefactos/`) — sí va a git

| Tipo | Carpeta |
|------|---------|
| Negocio | `docs/artefactos/negocio/` |
| Alcance | `docs/artefactos/alcance/` |
| Identidad | `docs/artefactos/identidad/` |
| Prototipos | `docs/artefactos/prototipos/` |
| Arquitectura | `docs/artefactos/arquitectura/` |
| Documentación | `docs/artefactos/documentacion/` |
| Pruebas | `docs/artefactos/pruebas/` |

Guías cortas: `docs/en/` · `docs/es/`.

## Solo desarrollo (`docs/dev/`, en `.gitignore`) — no sube a git

Panel, JSON de calificaciones, `generar-panel.cjs`, `componentes-compartidos.md` (C-*) y `reglas-logicas.md` (L-*).

Panel: `docs/dev/panel-calificaciones.html`  
Regenerar: `node docs/dev/calificaciones/generar-panel.cjs`

## Estado de fase (raíz, sí va a git)

- `NUCLEO.md`
- `PROGRESO.md`

No hay carpeta `reportes/` vacía ni `docs/coordinacion/`. No hay sync a `ops.codiva.dev`: el sitio sale por GitHub Actions → Vercel.

Twin de proceso: Andy's Arcade (`D:\Cursor-T\andys-arcade`). La separación artefactos / dev sigue el corte de Inquilia Asesores. No copies su marca ni Flutter.
