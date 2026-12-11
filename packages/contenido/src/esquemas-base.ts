import { z } from "zod";
import { MARCAS, MARCAS_DE_VENTA } from "./marcas";

/** Esquemas zod básicos (solo servidor y build: zod no debe llegar al navegador). */
export const EsquemaMarca = z.enum(MARCAS);
export const EsquemaMarcaDeVenta = z.enum(MARCAS_DE_VENTA);

/** Texto no vacío, sin espacios sobrantes. */
export const Texto = z.string().trim().min(1, "no puede estar vacío");

/** Identificador para URLs: minúsculas, números y guiones. */
export const Slug = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "solo minúsculas, números y guiones (kebab-case)");
