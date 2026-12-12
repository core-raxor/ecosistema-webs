import { crearSitemap } from "@ecosistema/seo";
import type { MetadataRoute } from "next";
import { productos, servicios, sitio } from "@/sitio";

/** Fecha fija: se actualiza a mano cuando cambia el contenido, no en cada build. */
const ULTIMA_MODIFICACION = new Date("2026-12-11");

export default function sitemap(): MetadataRoute.Sitemap {
  // En producción, `productos` y `servicios` solo contienen lo publicado.
  return crearSitemap(
    sitio,
    [
      { ruta: "/" },
      { ruta: "/productos" },
      ...productos.map((p) => ({ ruta: `/productos/${p.slug}` })),
      { ruta: "/servicios" },
      ...servicios.map((s) => ({ ruta: `/servicios/${s.slug}` })),
      { ruta: "/contacto", prioridad: 0.6 },
      { ruta: "/aviso-de-privacidad", prioridad: 0.2 },
    ],
    ULTIMA_MODIFICACION,
  );
}
