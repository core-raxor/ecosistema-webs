import { crearSitemap } from "@ecosistema/seo";
import type { MetadataRoute } from "next";
import { comunidadActiva, cursosActivos, mentorias, servicios, sitio } from "@/sitio";

/** Fecha fija: se actualiza a mano cuando cambia el contenido, no en cada build. */
const ULTIMA_MODIFICACION = new Date("2026-12-11");

export default function sitemap(): MetadataRoute.Sitemap {
  // En producción, las listas solo contienen lo publicado; cursos y comunidad, solo si existen.
  return crearSitemap(
    sitio,
    [
      { ruta: "/" },
      { ruta: "/sobre-mi", prioridad: 0.8 },
      { ruta: "/mentorias" },
      ...mentorias.map((m) => ({ ruta: `/mentorias/${m.slug}` })),
      { ruta: "/servicios" },
      ...servicios.map((s) => ({ ruta: `/servicios/${s.slug}` })),
      ...(cursosActivos ? [{ ruta: "/cursos" }] : []),
      ...(comunidadActiva ? [{ ruta: "/comunidad" }] : []),
      { ruta: "/contacto", prioridad: 0.6 },
      { ruta: "/aviso-de-privacidad", prioridad: 0.2 },
    ],
    ULTIMA_MODIFICACION,
  );
}
