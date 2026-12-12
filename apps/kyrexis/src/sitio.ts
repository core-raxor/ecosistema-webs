/**
 * Datos derivados de la web personal, ya validados. Lo propio de la marca está en
 * `contenido.ts` y en `identidad/`; esta web no vende productos, sino mentorías y servicios.
 */
import {
  ContenidoKyrexis,
  DEFINICIONES,
  ECOSISTEMA,
  MARCAS_DE_VENTA,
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

export const contenido = ContenidoKyrexis.parse(entrada);
export const MARCA = contenido.marca;
export const ficha = ECOSISTEMA[MARCA];

/** Las seis marcas que construye Fernando, para "Lo que construyo". */
export const marcasDelEcosistema = MARCAS_DE_VENTA.map((m) => ECOSISTEMA[m]);

/** En desarrollo y vista previa se ven borradores y marcadores; en producción, nunca. */
export const conBorradores = mostrarBorradores(process.env);

// Candado de producción: si quedara algo POR DEFINIR visible o el aviso legal sin revisar,
// el build falla en lugar de publicar.
if (!conBorradores) {
  asegurarPublicable(ficha.nombre, contenido);
  asegurarAvisoListo();
}

const opciones = { mostrarBorradores: conBorradores };
export const mentorias = visibles(contenido.mentorias, opciones);
export const servicios = visibles(contenido.serviciosEspecializados, opciones);
export const casos = visibles(contenido.casos, opciones);
export const cursosActivos = contenido.cursos.estado === "activo";
export const comunidadActiva = contenido.comunidad.estado === "activo";

export const sitio: Sitio = {
  nombre: ficha.nombre,
  dominio: ficha.dominio,
  titulo: contenido.seo.titulo,
  descripcion: contenido.seo.descripcion,
};

// Cursos y comunidad solo entran al menú cuando existen.
export const enlaces = [
  { href: "/sobre-mi", etiqueta: "Sobre mí" },
  { href: "/mentorias", etiqueta: "Mentorías" },
  { href: "/servicios", etiqueta: "Servicios" },
  ...(cursosActivos ? [{ href: "/cursos", etiqueta: "Cursos" }] : []),
  ...(comunidadActiva ? [{ href: "/comunidad", etiqueta: "Comunidad" }] : []),
  { href: "/contacto", etiqueta: "Contacto" },
];

export const accionPrincipal = { href: "/contacto", etiqueta: "Hablemos" } as const;

const aOpcion = (o: Oferta): Opcion => ({ valor: o.slug, etiqueta: textoParaMostrar(o.nombre) });

export const opcionesOferta = {
  mentorias: mentorias.map(aOpcion),
  serviciosEspecializados: servicios.map(aOpcion),
};

export const formularios = {
  mentoria: DEFINICIONES.mentoria,
  servicio: DEFINICIONES["servicio-especializado"],
  contacto: DEFINICIONES.contacto,
};

/** Configuración del endpoint del formulario (secretos desde variables de entorno). */
export function configFormulario(): ConfigWeb {
  return {
    web: MARCA,
    nombreVisible: ficha.nombre,
    formularios: formulariosDeMarca(MARCA),
    opcionesOferta: {
      mentorias: mentorias.map((m) => m.slug),
      serviciosEspecializados: servicios.map((s) => s.slug),
    },
    secreto: process.env.SECRETO_FORMULARIO,
    urlNucleo: process.env.URL_NUCLEO,
    // En producción solo se aceptan envíos desde el propio dominio.
    ...(conBorradores
      ? {}
      : { origenesPermitidos: [`https://${ficha.dominio}`, `https://www.${ficha.dominio}`] }),
  };
}
