// COPIA FIEL del contrato del núcleo: jarvis-os/packages/shared/src/formularios.ts
// No editar aquí. Si el contrato cambia en el núcleo, se vuelve a copiar tal cual.

/**
 * Contrato del conector de formularios de las 7 webs (spec 3.3.3). **Solo el contrato:** el
 * conector está bloqueado hasta tener un túnel o el servidor de la etapa 10 (ver docs/conectores.md).
 *
 * Transporte previsto: `POST /webhooks/formulario-<web>` con la firma HMAC de 3.1.5
 * (`X-Jarvis-Hora`, `X-Jarvis-Entrega`, `X-Jarvis-Firma`) y un secreto por web.
 */
import { z } from 'zod';

/** Lo que envía la web (cuerpo JSON firmado). */
export const CuerpoFormulario = z.object({
  /** Id de la web en `websites`. */
  web: z.string().regex(/^[a-z][a-z0-9-]{1,59}$/),
  /** Formulario dentro de la web, p. ej. `contacto`, `cotizacion`. */
  formulario: z.string().regex(/^[a-z][a-z0-9-]{1,59}$/),
  /** Cuándo lo envió la persona (ISO 8601, del lado de la web). */
  enviado: z.iso.datetime(),
  /** Campos tal como los llenó la persona (sin archivos en esta versión). */
  campos: z
    .record(
      z.string().regex(/^[a-z][a-z0-9_]{0,59}$/),
      z.union([z.string().max(5000), z.number(), z.boolean()]),
    )
    .refine((c) => Object.keys(c).length <= 50, 'máximo 50 campos'),
  /** La persona aceptó el aviso de privacidad de la web. */
  consentimiento: z.literal(true),
});
export type CuerpoFormulario = z.infer<typeof CuerpoFormulario>;

/**
 * `datos` del evento `formulario.recibido` (origen `conector:formulario`, entidad `formularios`,
 * id = el `X-Jarvis-Entrega` del envío, `evidence_id` = el cuerpo firmado guardado como `.json`).
 */
export const DatosFormularioRecibido = z.object({
  web: z.string(),
  /** Marca dueña de la web (`websites.business_id`). */
  negocio: z.string(),
  formulario: z.string(),
  entrega: z.string(),
  enviado: z.iso.datetime(),
  campos: CuerpoFormulario.shape.campos,
});
export type DatosFormularioRecibido = z.infer<typeof DatosFormularioRecibido>;
