/**
 * Datos derivados de la web, ya validados. Este archivo es igual en las 6 webs de venta:
 * lo propio de cada marca está en `contenido.ts` y en `identidad/`.
 */
import {
  ContenidoMarca,
  DEFINICIONES,
  ECOSISTEMA,
  asegurarPublicable,
  formulariosDeMarca,
  mostrarBorradores,
  textoParaMostrar,
  visibles,
  type Oferta,
  type Opcion,
} from "@ecosistema/contenido";
import type { ConfigWeb } from "@ecosistema/formularios";
import { asegurarAvisoListo } from "@ecosistema/legal";
import type { Sitio } from "@ecosistema/seo";
import { contenido as entrada } from "./contenido";

export const contenido = ContenidoMarca.parse(entrada);
export const MARCA = contenido.marca;
export const ficha = ECOSISTEMA[MARCA];

/** En desarrollo y vista previa se ven borradores y marcadores; en producción, nunca. */
export const conBorradores = mostrarBorradores(process.env);

// Candado de producción: si quedara algo POR DEFINIR visible o el aviso legal sin revisar,
// el build falla en lugar de publicar.
if (!conBorradores) {
  asegurarPublicable(ficha.nombre, contenido);
  asegurarAvisoListo();
}

export const productos = visibles(contenido.productos, { mostrarBorradores: conBorradores });
export const servicios = visibles(contenido.servicios, { mostrarBorradores: conBorradores });

export const sitio: Sitio = {
  nombre: ficha.nombre,
  dominio: ficha.dominio,
  titulo: contenido.seo.titulo,
  descripcion: contenido.seo.descripcion,
};

export const enlaces = [
  { href: "/productos", etiqueta: "Productos" },
  { href: "/servicios", etiqueta: "Servicios" },
  { href: "/contacto", etiqueta: "Contacto" },
] as const;

export const accionPrincipal = { href: "/contacto", etiqueta: "Hablemos" } as const;

const aOpcion = (o: Oferta): Opcion => ({ valor: o.slug, etiqueta: textoParaMostrar(o.nombre) });

export const opcionesOferta = {
  productos: productos.map(aOpcion),
  servicios: servicios.map(aOpcion),
};

export const formularios = {
  producto: DEFINICIONES.producto,
  cotizacion: DEFINICIONES.cotizacion,
  contacto: DEFINICIONES.contacto,
};

/** Configuración del endpoint del formulario (secretos desde variables de entorno). */
export function configFormulario(): ConfigWeb {
  return {
    web: MARCA,
    nombreVisible: ficha.nombre,
    formularios: formulariosDeMarca(MARCA),
    opcionesOferta: {
      productos: productos.map((p) => p.slug),
      servicios: servicios.map((s) => s.slug),
    },
    secreto: process.env.SECRETO_FORMULARIO,
    urlNucleo: process.env.URL_NUCLEO,
    // En producción solo se aceptan envíos desde el propio dominio.
    ...(conBorradores
      ? {}
      : { origenesPermitidos: [`https://${ficha.dominio}`, `https://www.${ficha.dominio}`] }),
  };
}
