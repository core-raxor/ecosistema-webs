# AGENTS.md — Mapa del repo para agentes de IA

Lee esto antes de editar. Las reglas de capas las hace cumplir ESLint (`eslint.config.mjs`).

## 1. Qué es

Monorepo (npm workspaces + Turborepo) con 7 apps Next.js 16 (App Router, React 19,
TypeScript estricto, Tailwind v4): `kyrexis`, `ixera`, `nixen`, `vaxen`, `dextor`, `raxor`,
`aelor`. Una app = un dominio = un proyecto de Vercel. Todo en español.

## 2. Capas y qué puede importar cada una

```
packages/contenido    hoja: no importa nada interno, sin React ni Next
packages/formularios  → contenido            (sin React ni Next)
packages/seo          → contenido
packages/diseno       → contenido
packages/legal        → contenido, diseno
apps/<marca>          → cualquier paquete; nunca otra app
```

- `diseno` y `legal` importan **valores** de `@ecosistema/contenido/cliente` (sin zod, para no
  cargar zod en el navegador). Los tipos pueden venir de `@ecosistema/contenido`.
- Los paquetes no pueden contener nombres de marca literales (salvo en pruebas): lo propio de
  cada marca vive en su app o en los datos de `contenido` (`ECOSISTEMA`, `MARCAS`).
- Ningún paquete importa de una app.

## 3. Dónde va cada cambio

| Quiero cambiar…                      | Archivo                                                    |
| ------------------------------------ | ---------------------------------------------------------- |
| Textos, ofertas, precios, preguntas  | `apps/<marca>/src/contenido.ts`                            |
| Colores de una marca                 | `apps/<marca>/src/app/globals.css` (+ `identidad/tema.ts`) |
| Tipografía de una marca              | `apps/<marca>/src/identidad/fuentes.ts`                    |
| Motivo/animación del hero            | `identidad/Motivo.tsx` + keyframes en `globals.css`        |
| Forma de los datos (campos, límites) | `packages/contenido/src/*.ts` (afecta a las 7 webs)        |
| Componentes o plantillas comunes     | `packages/diseno/src/`                                     |
| Campos de formularios                | `packages/contenido/src/formularios.ts`                    |
| Contacto (WhatsApp, correo, frases)  | `packages/contenido/src/contacto.ts`                       |
| Aviso de privacidad                  | `packages/legal/src/aviso.ts`                              |

`apps/<marca>/src/sitio.ts` es idéntico en las 6 webs de venta. Kyrexis tiene el suyo
(mentorías, servicios especializados, cursos y comunidad).

## 4. Reglas que no se negocian

1. Los paquetes compartidos no tienen lógica por marca: la diferencia va en los datos o en la app.
2. No se inventan productos, precios, cifras, casos ni testimonios: lo que falta va con
   `porDefinir("pista")` y en `estado: "borrador"`.
3. "Jarvis" y "Ultron" solo como referencia descriptiva secundaria (`estilo Jarvis`,
   `tipo Ultron`), nunca como nombre, logo ni dominio; nada de Marvel.
4. Contrato del núcleo fijo: `packages/formularios/src/contrato.ts` es copia literal; no se edita.
5. Secretos solo en variables de entorno; la firma HMAC se calcula en el servidor.
6. Animaciones: solo `transform` y `opacity`, arrancan tras la carga (`[data-animar="si"]`),
   se pausan fuera de pantalla y respetan `prefers-reduced-motion`. Nada de CSS 3D ni vidrio animado.
7. Accesibilidad AA: contraste ≥ 4,5:1 (verificado en el comentario de cada `globals.css`),
   foco visible, orden de encabezados correcto.
8. Licencias permitidas: MIT, Apache-2.0, BSD, ISC, SIL OFL o dominio público.
9. No modificar `eslint.config.mjs` sin aprobación explícita.

## 5. Antes de dar un cambio por terminado

```bash
npm run lint && npm run typecheck && npm test
ENTORNO=vista-previa npm run check   # build de las 7 webs con borradores
```

`npm run check` sin `ENTORNO` falla a propósito mientras quede contenido POR DEFINIR o el aviso
legal sin revisar. Es el candado de producción, no un error que haya que silenciar.

## 6. Agregar una web nueva

1. Añadir la marca a `MARCAS` (y a `MARCAS_DE_VENTA` si vende) y a `ECOSISTEMA` en
   `packages/contenido/src/marcas.ts`.
2. Copiar una app de venta (`apps/ixera`), cambiar `name` y puerto en `package.json`.
3. Reescribir `contenido.ts`, `identidad/*`, `app/globals.css` e `app/icon.svg`.
4. Añadir `dev:<marca>` al `package.json` raíz.
5. Verificar contraste y ejecutar el check.
