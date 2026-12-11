# CLAUDE.md — Instrucciones de operación

Lee [AGENTS.md](AGENTS.md) para el mapa de capas y dónde va cada cambio. Este archivo añade cómo
trabajar con Fernando.

## Cómo trabajar

- **Idioma:** código, comentarios, commits y textos de la web en español.
- **Antes de un cambio grande:** audita, propón un plan y espera aprobación.
- **No borres nada existente sin aprobación.** Trabaja en ramas; commit por fase.
- **Costos:** antes de cualquier gasto (dominios, planes, APIs, fuentes o imágenes de pago),
  detente, explica el costo y espera aprobación.
- **Licencias:** solo MIT, Apache-2.0, BSD, ISC, SIL OFL o dominio público. Si una no está
  clara, pregunta.
- **Textos de venta:** claros, sin promesas que el producto no cumpla. Si falta información,
  pregunta o usa `porDefinir`; no inventes.
- **No subas ramas a GitHub sin confirmación:** cada push genera despliegues en Vercel.

## Orden al tocar varias capas

1. `packages/contenido` (esquemas y datos) → `npm run typecheck`
2. `packages/formularios`, `seo`, `diseno`, `legal`
3. `apps/*`

Un campo nuevo **requerido** en un esquema de `contenido` rompe el build de todas las webs que
no lo tengan: hazlo opcional o actualiza todos los `contenido.ts` en el mismo cambio.

## Archivos con cuidado extra

- `packages/formularios/src/contrato.ts`: copia literal del contrato del núcleo. No se edita.
- `packages/contenido/src/visibilidad.ts`: decide qué se ve en producción. Por seguridad, ante la
  duda trata el entorno como producción.
- `apps/*/src/sitio.ts`: contiene los candados de producción (`asegurarPublicable`,
  `asegurarAvisoListo`). No los quites para que compile.
- `eslint.config.mjs`: protege las capas. No modificar sin aprobación explícita.

## Validar

```bash
ENTORNO=vista-previa npm run check
```

Para revisar el rendimiento, compila en vista previa, sirve con `next start` y usa Lighthouse en
modo móvil. Objetivos: rendimiento y accesibilidad ≥ 90, CLS < 0,1, LCP < 2,5 s.

Si dejas un servidor local corriendo para pruebas, ciérralo al terminar: `npm run dev` falla con
`EADDRINUSE` si un puerto 3001–3007 está ocupado.
