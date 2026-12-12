# Ecosistema de webs

Monorepo con las 7 webs del ecosistema de Fernando Paredes Torres. Cada web es una app Next.js
propia, con su dominio y su proyecto en Vercel. Todas comparten paquetes de contenido, diseño,
formularios, SEO y aviso legal.

| Web     | Qué vende                    | Carpeta        | Puerto local | Dominio     |
| ------- | ---------------------------- | -------------- | ------------ | ----------- |
| Kyrexis | Marca personal               | `apps/kyrexis` | 3007         | kyrexis.com |
| Ixera   | Sistema operativo de negocio | `apps/ixera`   | 3004         | ixera.co    |
| Nixen   | Agentes de IA                | `apps/nixen`   | 3005         | nixen.co    |
| Vaxen   | Chatbots                     | `apps/vaxen`   | 3006         | vaxen.co    |
| Dextor  | Dashboards                   | `apps/dextor`  | 3002         | dextor.co   |
| Raxor   | Webs premium                 | `apps/raxor`   | 3003         | raxor.co    |
| Aelor   | Apps a medida                | `apps/aelor`   | 3001         | aelor.co    |

Las webs no cobran: cada oferta se cierra por formulario, WhatsApp o correo, y el pago se envía
después como enlace seguro.

## Requisitos

- Node.js 22 o superior (CI usa Node 24) y npm 11.

## Primeros pasos

```bash
npm install
cp .env.example .env.local   # opcional en local: sin variables, los formularios se registran en consola
npm run dev                  # las 7 webs a la vez
npm run dev:ixera            # o una sola (dev:nixen, dev:vaxen, dev:dextor, dev:raxor, dev:aelor, dev:kyrexis)
```

En desarrollo se ven los borradores y los huecos señalados como `[POR DEFINIR]`.

## Comandos

| Comando                              | Qué hace                                                   |
| ------------------------------------ | ---------------------------------------------------------- |
| `npm run dev`                        | Levanta las 7 webs en modo desarrollo                      |
| `npm run lint`                       | ESLint, incluidas las reglas que protegen las capas        |
| `npm run typecheck`                  | TypeScript estricto en todos los paquetes y apps           |
| `npm test`                           | Pruebas (Vitest) de contenido, formularios, SEO y legal    |
| `ENTORNO=vista-previa npm run check` | Todo lo anterior + build de las 7 webs con borradores      |
| `npm run check`                      | Igual, pero como producción (ver "Candados de producción") |
| `npm run format`                     | Prettier                                                   |

## Estructura

```
apps/<marca>/           una app Next.js por web
  src/contenido.ts      textos, ofertas, proceso, preguntas y SEO de la marca
  src/identidad/        tipografías, colores (tema.ts) y motivo visual del hero
  src/app/              rutas; globals.css lleva la paleta y las animaciones del motivo
  src/sitio.ts          datos derivados (igual en las 6 webs de venta)
packages/
  contenido/            esquemas (zod), marcas, contacto, formularios y reglas de visibilidad
  formularios/          endpoint de formularios: validación, cola, firma y entrega al núcleo
  diseno/               componentes y plantillas de página compartidos
  seo/                  metadatos, sitemap, robots y JSON-LD
  legal/                aviso de privacidad (LOPDP de Ecuador)
  config/               tsconfig compartidos
docs/plan/              plan de la reestructura
```

## Contenido

Todo lo que se lee en una web sale de `apps/<marca>/src/contenido.ts`, validado con zod al
compilar. Para publicar una oferta: completa sus textos, ponle precio (`cotizar` o
`desde`) y cambia `estado` a `"publicado"`. Lo que falte se marca con `porDefinir("pista")`.

## Candados de producción

El build de producción **falla a propósito** si:

- queda algún texto `POR DEFINIR` visible (las ofertas en `borrador` no cuentan), o
- el aviso de privacidad tiene marcas `[DEFINIR]` o `[VERIFICAR]`.

Los borradores solo se muestran con `ENTORNO=desarrollo|vista-previa`, `VERCEL_ENV=preview` o
en `next dev`. Cualquier otro caso se trata como producción.

## Formularios

`POST /api/formulario` en cada web. El orden es: validación → antispam → límite de envíos →
respaldo en Upstash Redis → entrega firmada (HMAC-SHA256) al núcleo si `URL_NUCLEO` está
definida → aviso por correo con Resend. En producción, sin ningún lugar seguro donde guardar la
solicitud, responde 503 (nunca un éxito falso). Variables en `.env.example`.

## Despliegue (Vercel)

Un proyecto de Vercel por web:

- **Root Directory:** `apps/<marca>`, con "Include files outside the root directory" activado.
- **Framework:** Next.js (build y salida por defecto).
- **Variables:** las de `.env.example`, con un `SECRETO_FORMULARIO` distinto por web.
  En vista previa, `VERCEL_ENV=preview` ya muestra los borradores.

## Reglas del proyecto

Ver [AGENTS.md](AGENTS.md) (mapa de capas y checklists) y [CLAUDE.md](CLAUDE.md).
