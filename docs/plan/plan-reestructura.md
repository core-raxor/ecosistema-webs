# Plan de reestructura: las 7 webs del ecosistema

> **Estado: propuesta pendiente de aprobación.** No se escribe código ni se borra nada hasta que Fernando apruebe este plan.
> Las decisiones ya tomadas en la conversación están marcadas como ✅. Lo que requiere aprobación está marcado como 🟡.

---

## 1. Decisiones ya tomadas

| Tema                | Decisión                                                                                                                                                 |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Repositorio         | ✅ Se queda este repo (`core-raxor/ecosistema-webs`). Se trabaja en una rama; `main` y las webs en línea no se tocan hasta el final.                     |
| Dominios            | ✅ Los mismos 7 dominios `.co` (registrados en Namecheap). Se conserva la URL `/` y se redirige con 301 todo lo que cambie.                              |
| Hosting             | ✅ Sigue en Vercel por ahora. Migración a Cloudflare (gratis, permite uso comercial) cuando sea necesario. El código se escribe para funcionar en ambos. |
| Idioma              | ✅ Solo español (`<html lang="es">`). Se elimina el inglés.                                                                                              |
| Contenido actual    | ✅ Precios, cifras y testimonios actuales son falsos: se eliminan todos.                                                                                 |
| Visual              | ✅ Fuera three.js. Dirección artística propia por marca (sección 6).                                                                                     |
| Logo                | ✅ Las 7 usan el símbolo de Kyrexis (marca respaldada). Cada marca se distingue por su nombre en su tipografía, su color y su motivo.                    |
| Ventas              | ✅ No hay pagos dentro de las webs. Todo termina en contacto; Fernando envía el enlace de pago.                                                          |
| Respaldo de envíos  | ✅ Upstash Redis (cola) + Resend (aviso por correo).                                                                                                     |
| Correo              | ✅ Zoho Workplace con direcciones `+`: `fernandoparedestorres+<marca>@kyrexis.com`, un filtro por marca.                                                 |
| WhatsApp            | ✅ WhatsApp Business, `+593 958848452`, mensaje prellenado por marca.                                                                                    |
| Cursos y grupo      | ✅ Aún no existen. Las secciones quedan preparadas pero **ocultas** hasta tener contenido. Plataforma por decidir en su momento.                         |
| Pagos y RUC         | ✅ Se resuelven cuando todo esté listo. No afectan a las webs.                                                                                           |
| Aviso de privacidad | ✅ Borrador en `docs/legal/aviso-de-privacidad.borrador.md` (uno para las 7 webs). Pendiente revisión legal.                                             |

---

## 2. Estructura: monorepo 🟡

### Por qué

Cada marca necesita tipografía, motivo visual y páginas propias; Kyrexis tiene una estructura distinta; cada web tiene su secreto y su proyecto de Vercel; y Lighthouse ≥ 90 en móvil exige que cada web cargue solo lo suyo. En una sola app eso acaba en condicionales por marca (lo que la arquitectura actual ya prohíbe). Con un monorepo, lo común se escribe una vez en paquetes y cada web solo contiene lo que la hace distinta.

### Forma

```
apps/
  kyrexis/  ixera/  nixen/  vaxen/  dextor/  raxor/  aelor/
    src/app/          páginas de la web
    src/contenido/    datos de la marca (productos, servicios, textos)
    src/identidad/    tema, fuentes y el motivo visual propio de la marca
packages/
  diseno/        componentes accesibles comunes: botón, tarjeta, bento, navegación,
                 pie, modal, campos de formulario, vidrio, tokens base (sin lógica por marca)
  contenido/     esquemas zod de marca, producto, servicio y Kyrexis; validación en build
  formularios/   contrato del núcleo, firma HMAC, envío, cola Upstash, aviso Resend (solo servidor)
  seo/           metadata, sitemap, robots, JSON-LD, imagen OG
  legal/         aviso de privacidad compartido
  config/        tsconfig estricto, ESLint (reglas de capas), Prettier
```

- **Herramientas:** npm workspaces + Turborepo (MIT). Turborepo solo reconstruye lo que cambió.
- **Reglas de capas (se mantienen, adaptadas):** `packages/*` no importa de `apps/*`; `diseno` no importa de `formularios`; ningún paquete tiene lógica por marca; lo específico de una marca vive en su app.
- **`NEXT_PUBLIC_BRAND_SLUG` desaparece:** cada app sabe qué marca es. Se elimina un punto de fallo del build.
- **Vercel:** en cada uno de los 7 proyectos solo se cambia la carpeta raíz a `apps/<marca>`. Dominios, historial y SEO se quedan en el proyecto.

🟡 **Requiere tu aprobación explícita:** esto reemplaza `eslint.config.mjs` (tu CLAUDE.md lo protege). Las reglas de capas no se relajan; se reescriben para la nueva estructura.

---

## 3. Mapa de páginas

### Ixera, Nixen, Vaxen, Dextor, Raxor y Aelor

| Ruta                   | Contenido                                                                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                    | Hero con el motivo de la marca, propuesta, productos destacados (bento), servicios, cómo trabajamos, preguntas frecuentes, llamada final |
| `/productos`           | Todos los productos en bento                                                                                                             |
| `/productos/[slug]`    | Detalle del producto + botón "Lo quiero"                                                                                                 |
| `/servicios`           | Servicios personalizados                                                                                                                 |
| `/servicios/[slug]`    | Detalle del servicio + botón "Cotizar"                                                                                                   |
| `/contacto`            | Formulario general, WhatsApp y correo                                                                                                    |
| `/aviso-de-privacidad` | Aviso compartido                                                                                                                         |

### Kyrexis

| Ruta                                | Contenido                                                                                             |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `/`                                 | Quién soy en una frase, las 6 marcas como constelación, mentorías, servicios especializados, contacto |
| `/sobre-mi`                         | Quién soy, qué construyo (las 6 marcas) y casos (**oculto mientras no haya casos**)                   |
| `/mentorias`                        | Mentorías y asesorías (nombre propuesto: "Mentorías", es la palabra que la gente busca)               |
| `/servicios` y `/servicios/[slug]`  | Servicios especializados que no cubren las otras 6 marcas                                             |
| `/cursos`                           | **Oculto** hasta tener cursos                                                                         |
| `/comunidad`                        | Grupo privado. **Oculto** hasta lanzarlo                                                              |
| `/contacto`, `/aviso-de-privacidad` | Igual que las demás                                                                                   |

### Redirecciones (para no perder SEO)

- `/gracias` → `/contacto` (301)
- `/dev/*` → `/` (301)

Las páginas ocultas no existen en el build (no aparecen en el sitemap ni en la navegación) hasta que su `estado` pase a `activo`.

---

## 4. Contenido como datos 🟡

Un archivo por marca en `apps/<marca>/src/contenido/`, validado con zod **al compilar**: si falta un dato obligatorio, el build falla con un mensaje claro y nunca se publica una web rota.

### Esquema (borrador)

```ts
Precio =
  | { tipo: "por-definir" }
  | { tipo: "cotizar" }                          // "Se cotiza según tu caso"
  | { tipo: "desde"; monto: number; moneda: "USD" }

Oferta = {
  slug: string                // kebab-case, se usa en la URL
  nombre: string
  resumen: string             // 1 frase para la tarjeta
  descripcion: string
  incluye: string[]
  paraQuien?: string
  plazo?: string
  precio: Precio
  destacado: boolean          // ocupa la celda grande del bento
  orden: number
  estado: "borrador" | "publicado"
}

Producto = Oferta & { tipo: "producto" }      // botón "Lo quiero"  → formulario "producto"
Servicio = Oferta & { tipo: "servicio" }      // botón "Cotizar"    → formulario "cotizacion"

ContenidoMarca = {
  marca: "ixera" | "nixen" | "vaxen" | "dextor" | "raxor" | "aelor"
  nombre: string
  referencia?: string         // p. ej. "estilo Jarvis": solo texto secundario, nunca solo
  hero: { titulo: string; subtitulo: string }
  productos: Producto[]
  servicios: Servicio[]
  proceso: { titulo: string; descripcion: string }[]
  preguntas: { pregunta: string; respuesta: string }[]
  seo: { titulo: string; descripcion: string }
}

ContenidoKyrexis = {
  sobreMi: { titular: string; texto: string }
  casos: Caso[]                                        // vacío = sección oculta
  mentorias: Oferta[]                                  // → formulario "mentoria"
  serviciosEspecializados: Servicio[]                  // → formulario "servicio-especializado"
  cursos:    { estado: "oculto" | "activo"; enlace?: string; items: Oferta[] }
  comunidad: { estado: "oculto" | "activo"; enlace?: string; precioMensual?: number }
}
```

### Cómo se manejan los marcadores "por definir"

🟡 **Punto importante:** las webs están en línea y Google las lee. Los textos "por definir" **nunca deben llegar a producción**. Propuesta:

- En desarrollo y en vista previa, todo lo que esté en `borrador` o con `por-definir` se ve con una etiqueta naranja **POR DEFINIR**.
- En producción solo se muestran las ofertas `publicado`. Una marca sin productos publicados muestra servicios y contacto.
- La rama no se fusiona a `main` hasta que cada web tenga contenido real suficiente.

---

## 5. Formularios e integración con el núcleo

### Formularios

**Campos base en todos:** `nombre`, `whatsapp` (con código de país), `correo`, `pais`, `contacto_preferido` (whatsapp | correo) y la casilla de consentimiento.

| `formulario`             | Dónde    | Campos extra                                                                          |
| ------------------------ | -------- | ------------------------------------------------------------------------------------- |
| `producto`               | 6 marcas | `producto` (ya marcado), `empresa`, `objetivo`, `para_cuando`                         |
| `cotizacion`             | 6 marcas | `servicio`, `descripcion`, `presupuesto` (opcional, rangos tuyos), `plazo`            |
| `mentoria`               | Kyrexis  | `modalidad` (uno a uno / equipo / asesoría puntual), `tema`, `nivel`, `tamano_equipo` |
| `servicio-especializado` | Kyrexis  | Igual que `cotizacion`                                                                |
| `contacto`               | Las 7    | `mensaje`                                                                             |

Cuando existan los cursos y el grupo, sus botones llevan a la plataforma elegida (sin formulario).

### Flujo de un envío

```
Navegador ──POST──▶ /api/formulario (servidor, misma web)
                      1. valida con zod (contrato CuerpoFormulario, tal cual tu spec)
                      2. antispam: campo trampa oculto + límite por IP (Upstash)
                      3. genera X-Jarvis-Entrega (id único) y X-Jarvis-Hora
                      4. firma HMAC-SHA256 de "<hora>.<entrega>.<cuerpo>" con el secreto de esa web
                      5. guarda el envío firmado en la cola de Upstash (nunca se pierde)
                      6. si URL_NUCLEO existe → POST <URL_NUCLEO>/webhooks/formulario-<web>
                         y si responde bien, se marca como entregado
                      7. Resend te avisa a fernandoparedestorres+<marca>@kyrexis.com
                         con asunto "[Vaxen · cotizacion] Nombre"
                    ◀── éxito a la persona (aunque el núcleo todavía no exista)
```

- La firma usa Web Crypto, así funciona igual en Vercel y en Cloudflare.
- Los reintentos al núcleo reutilizan el mismo `X-Jarvis-Entrega`, como pide el contrato.
- Cuando el núcleo esté en línea, un script reenvía todo lo pendiente de la cola.
- **El contrato no se modifica:** se copia tal cual tu archivo zod a `packages/formularios`.

### Pantalla de confirmación

1. "Recibí tu solicitud" + número de solicitud.
2. Los 3 pasos que siguen: te escribo → te mando la propuesta → recibes un enlace de pago seguro.
3. Botón **"Continuar por WhatsApp"** con mensaje prellenado que incluye el número de solicitud.

🟡 **Sobre "respuesta en menos de 3 minutos":** hoy no hay chatbot ni respuesta automática, así que solo sería cierto si tú respondes en 3 minutos a cualquier hora. Tus reglas piden no prometer lo que no se cumple. Propuesta:

- El texto del tiempo de respuesta es un dato configurable (un solo campo), no está fijo en el código.
- **Mientras no exista el chatbot:** "Te respondo personalmente lo antes posible", más un **mensaje de bienvenida automático de WhatsApp Business** (gratis, inmediato).
- **Cuando el chatbot esté activo:** se cambia a "en menos de 3 minutos" editando ese campo.

### Otros elementos

- **Chatbot:** componente `RanuraChat` en el layout de las 7 webs que hoy no renderiza ni carga nada. La esquina inferior derecha queda reservada.
- **WhatsApp y correo** visibles en la cabecera, el contacto y el pie de las 7 webs.
- **Frase de confianza** en todas: "No pagas nada en esta web. Si avanzamos, recibes un enlace de pago seguro."

### Variables de entorno por web (solo en Vercel y `.env.local`)

```
SECRETO_FORMULARIO          secreto HMAC distinto por web
URL_NUCLEO                  opcional; vacío = solo cola + aviso
UPSTASH_REDIS_REST_URL
UPSTASH_REDIS_REST_TOKEN
RESEND_API_KEY
CORREO_AVISOS               fernandoparedestorres+<marca>@kyrexis.com
CORREO_REMITENTE            p. ej. avisos@avisos.kyrexis.com
NEXT_PUBLIC_SITE_URL        dominio de la web
```

Resend necesita verificar un dominio remitente con registros DNS. Propongo un **subdominio** (`avisos.kyrexis.com`) para no tocar la configuración de correo de Zoho.

---

## 6. Identidad visual por marca 🟡

### Reglas comunes

- Base oscura y calidad compartidas. Cada marca tiene acento, tipografía de títulos y motivo propios.
- Visuales en SVG, CSS (solo `transform` y `opacity`) y canvas 2D, cargados después del texto. El LCP siempre es texto.
- Con `prefers-reduced-motion`, cada visual queda en un fotograma fijo y bien compuesto.
- FUI/HUD protagonista solo en Ixera, Nixen y Dextor. Vidrio solo en lo que flota (navegación, modales, burbujas de Vaxen). Bento con jerarquía real.
- Fuentes de Google Fonts con licencia SIL OFL, sin costo.
- **Jarvis / Ultron:** solo como texto secundario en tamaño menor. Ixera sin núcleos circulares brillantes ni rojo con dorado; Nixen sin rojo con plateado ni rostros robóticos.
- Los colores son tentativos: cada uno se valida a contraste AA antes de usarse.

| Marca   | Concepto                               | Motivo del hero                                                                                                                 | Acento                             | Títulos / apoyo                         |
| ------- | -------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- | --------------------------------------- |
| Ixera   | Centro de mando que te habla           | Onda de voz que recorre un horizonte de retícula y suelta lecturas: cifra en monoespaciada + etiqueta de fuente                 | Cian glaciar `#6EE7F9`             | Archivo Expanded / JetBrains Mono       |
| Nixen   | Agentes trabajando por departamento    | Oficina isométrica: salas por departamento, agentes con luz de estado, barra de gasto y registro en vivo                        | Violeta `#A78BFA`                  | Chakra Petch / IBM Plex Mono            |
| Vaxen   | Conversaciones que se vuelven clientes | Burbujas de chat que se condensan en una tarjeta de prospecto                                                                   | Coral `#FF8A5B`                    | Bricolage Grotesque / Inter             |
| Dextor  | Claridad de datos                      | Panel en vivo: indicadores → gráfica principal → lista → detalle, con una mira que recorre los datos                            | Lima `#C6F432`                     | IBM Plex Sans Condensed / IBM Plex Mono |
| Raxor   | Webs como pieza editorial              | La tipografía es la imagen: titulares enormes y guías de diseño (reglas, líneas base, marcas de corte) que reaccionan al cursor | Bermellón `#FF4D2E`                | Instrument Serif / Geist                |
| Aelor   | Apps que se ensamblan                  | Módulos que encajan en un marco de dispositivo sobre un plano tipo blueprint                                                    | Cobalto `#4F7CFF`                  | Unbounded / Geist Mono                  |
| Kyrexis | Persona y criterio                     | Constelación: Fernando al centro y las 6 marcas conectadas. Tipográfica, sin foto por ahora (espacio listo para cuando la haya) | Arena `#E8C38E` sobre negro cálido | Fraunces / Inter                        |

Antes de construir las 7, la identidad se valida en la web piloto (fase 4).

---

## 7. Inventario: qué se queda, qué cambia y qué se va 🟡

### Se reutiliza (adaptado a la nueva estructura)

| Actual                                                                                                              | Destino                                     |
| ------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| `tsconfig.json` (estricto, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`)                                | `packages/config`                           |
| Prettier, `.editorconfig`, Husky, lint-staged, `.github/workflows/ci.yml`                                           | Raíz del monorepo (CI adaptado a Turborepo) |
| `src/lib/core/brand-metadata.ts`, `src/app/sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, JSON-LD de `layout.tsx` | `packages/seo`                              |
| Foco atrapado y accesibilidad de `ContactModal.tsx`                                                                 | `packages/diseno` (modal)                   |
| `src/components/system/KyrexisMark.tsx`                                                                             | `packages/diseno` (logo compartido)         |
| `src/app/icon.svg`, `favicon.ico`                                                                                   | Cada app                                    |
| Dominios de `seo.siteUrl`                                                                                           | `NEXT_PUBLIC_SITE_URL` por proyecto         |

### Se elimina (en la rama; `main` intacto hasta fusionar)

| Qué                                                                                                                          | Por qué                                                                                                                        |
| ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| Todo `src/` restante: brand files, secciones, tipos, `LocaleContext`, `i18n/ui-strings.ts`, `brand-resolver`, `active-brand` | Lo reemplazan las apps y los paquetes. El contenido viejo no se edita: se reemplaza completo para que no sobreviva nada falso. |
| `src/components/brand/scene/**` (motor 3D)                                                                                   | Sustituido por los motivos propios                                                                                             |
| `src/components/shared/intro/IntroScreen.tsx`                                                                                | Retrasa el LCP                                                                                                                 |
| `src/app/dev/brands/**`                                                                                                      | Herramienta de la app vieja (con redirección 301)                                                                              |
| `src/app/gracias/page.tsx`                                                                                                   | Sustituida por la confirmación en pantalla (con redirección 301)                                                               |
| `content-brief.json`, `repo-context.json`, `project_architecture.md`, `project_debt.md`                                      | Documentación vieja o desactualizada                                                                                           |
| `ecosystem.config.cjs`, `allowedDevOrigins` de `next.config.ts`                                                              | Configuración del servidor de pruebas (PM2)                                                                                    |
| `public/*.svg` (file, globe, next, vercel, window)                                                                           | Sobrantes de create-next-app                                                                                                   |
| Dependencias `three`, `@react-three/fiber`, `@react-three/drei`, `framer-motion`, `concurrently`                             | Ya no se usan                                                                                                                  |

Todo sigue recuperable desde el historial de git (`git show main:<ruta>`).

### Se reescribe

`README.md`, `AGENTS.md` y `CLAUDE.md` para 7 marcas y la nueva estructura (en la última fase, con tu revisión).

### Dependencias nuevas (todas con licencia permitida)

| Paquete                                | Licencia | Uso                                   |
| -------------------------------------- | -------- | ------------------------------------- |
| `turbo`                                | MIT      | Orquestar el monorepo                 |
| `zod`                                  | MIT      | Esquemas de contenido y del contrato  |
| `@upstash/redis`, `@upstash/ratelimit` | MIT      | Cola de envíos y antispam             |
| `resend`                               | MIT      | Aviso por correo                      |
| `vitest`                               | MIT      | Pruebas de firma, esquemas y endpoint |

Costo: 0. Upstash y Resend se usan en su capa gratuita; si algún día se acerca al límite, te aviso antes de cualquier gasto.

---

## 8. Fases de trabajo

| Fase              | Qué                                                                                                                    | Cómo se valida                                                                                               |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| 0. Preparación    | Rama `reestructura-7-webs`. Corregir `.env.example` (hoy tiene un valor inválido).                                     | —                                                                                                            |
| 1. Esqueleto      | Monorepo, `packages/config` (ESLint de capas), eliminar la app vieja en la rama                                        | `lint` + `typecheck`                                                                                         |
| 2. Núcleo         | `packages/contenido` y `packages/formularios` con pruebas (firma HMAC verificada contra el contrato)                   | `vitest` + `typecheck`                                                                                       |
| 3. Diseño         | `packages/diseno`, `packages/seo`, `packages/legal`                                                                    | `check`                                                                                                      |
| 4. Piloto: Ixera  | Web completa con su identidad, formularios reales a la cola y aviso por correo                                         | Lighthouse móvil ≥ 90, LCP < 2,5 s, CLS < 0,1, teclado, `reduced-motion`. **Revisión tuya antes de seguir.** |
| 5. Las demás      | Nixen, Vaxen, Dextor, Raxor, Aelor y Kyrexis                                                                           | Mismos criterios en cada una                                                                                 |
| 6. Contenido real | Cargas tus productos y servicios; se revisan los textos                                                                | Ningún "por definir" visible en producción                                                                   |
| 7. Salida         | Cambiar la carpeta raíz en los 7 proyectos de Vercel → fusionar a `main` → verificar dominios, sitemap y redirecciones | Si un build falla, Vercel mantiene la versión anterior en línea, y se puede volver atrás al instante         |
| Después           | Migración a Cloudflare, chatbot, `URL_NUCLEO`, pagos, cursos y comunidad                                               | Cada uno por separado                                                                                        |

Cambiar la carpeta raíz en Vercel no redespliega nada por sí solo: la web vieja sigue en línea hasta que se fusiona a `main`.

---

## 9. Lo que necesito que apruebes

1. El plan en general (estructura en monorepo, mapa de páginas y fases).
2. Reemplazar `eslint.config.mjs` por la versión del monorepo, con las mismas reglas de capas.
3. La lista de eliminación de la sección 7 (en la rama).
4. Las dependencias nuevas de la sección 7.
5. Que los marcadores "por definir" se vean solo en desarrollo y vista previa, nunca en producción.
6. El texto de tiempo de respuesta configurable ("lo antes posible" + bienvenida automática de WhatsApp hasta tener chatbot).
7. La identidad visual por marca de la sección 6, como punto de partida a validar en el piloto.
