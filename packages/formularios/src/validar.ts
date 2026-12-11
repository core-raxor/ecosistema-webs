import {
  CAMPO_TRAMPA,
  FORMULARIOS,
  type Campo,
  type DefinicionFormulario,
  type OrigenOferta,
} from "@ecosistema/contenido";
import { z } from "zod";

/** Lo que manda el navegador. La web, la hora y la firma las pone el servidor. */
export const EntradaNavegador = z.object({
  formulario: z.enum(FORMULARIOS),
  campos: z.record(z.string(), z.string().max(5000)),
  consentimiento: z.literal(true, "Debes aceptar el aviso de privacidad."),
  [CAMPO_TRAMPA]: z.string().max(500).optional(),
});
export type EntradaNavegador = z.infer<typeof EntradaNavegador>;

const vacioAIndefinido = (v: unknown) => (typeof v === "string" && v.trim() === "" ? undefined : v);

const TELEFONO = /^\+?[0-9\s().-]{7,30}$/;

function esquemaDeCampo(
  campo: Campo,
  opcionesOferta: Partial<Record<OrigenOferta, readonly string[]>>,
): z.ZodType {
  let base: z.ZodType<string, string>;
  switch (campo.tipo) {
    case "texto":
    case "area":
      base = z.string().trim().max(campo.max, `Máximo ${campo.max} caracteres.`);
      break;
    case "telefono":
      base = z
        .string()
        .trim()
        .max(campo.max)
        .regex(TELEFONO, "Escribe un número válido, con código de país.");
      break;
    case "correo":
      base = z.email("Escribe un correo válido.").max(campo.max);
      break;
    case "seleccion": {
      const valores = campo.opciones.map((o) => o.valor);
      base = z.string().refine((v) => valores.includes(v), "Elige una opción de la lista.");
      break;
    }
    case "oferta": {
      const validas = opcionesOferta[campo.origen] ?? [];
      base =
        validas.length > 0
          ? z.string().refine((v) => validas.includes(v), "Elige una opción de la lista.")
          : z.string().trim().max(80);
      break;
    }
  }
  const mensaje = "Este campo es obligatorio.";
  return campo.requerido
    ? z.string({ error: mensaje }).trim().min(1, mensaje).pipe(base)
    : z.preprocess(vacioAIndefinido, base.optional());
}

/** Esquema de los campos de un formulario. Rechaza campos que no estén en la definición. */
export function esquemaDeCampos(
  definicion: DefinicionFormulario,
  opcionesOferta: Partial<Record<OrigenOferta, readonly string[]>>,
) {
  const forma: Record<string, z.ZodType> = {};
  for (const campo of definicion.campos)
    forma[campo.nombre] = esquemaDeCampo(campo, opcionesOferta);
  return z.strictObject(forma);
}

/** Convierte los errores de zod en { campo: mensaje } para mostrarlos junto a cada campo. */
export function erroresPorCampo(error: z.ZodError): Record<string, string> {
  const errores: Record<string, string> = {};
  for (const issue of error.issues) {
    const clave = issue.path.length > 0 ? issue.path.map(String).join(".") : "formulario";
    errores[clave] ??= issue.message;
  }
  return errores;
}
