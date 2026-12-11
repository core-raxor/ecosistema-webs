import { ECOSISTEMA } from "@ecosistema/contenido";
import type { Metadata, MetadataRoute } from "next";

/** Datos de un sitio para su SEO. */
export type Sitio = {
  nombre: string;
  /** Dominio de producción sin protocolo, p. ej. "ixera.co". Es la URL canónica. */
  dominio: string;
  titulo: string;
  descripcion: string;
};

export function urlCanonica(sitio: Pick<Sitio, "dominio">, ruta = "/"): string {
  return `https://${sitio.dominio}${ruta === "/" ? "" : ruta}`;
}

/** Metadatos base del sitio (en el layout raíz). */
export function metadatosDelSitio(sitio: Sitio): Metadata {
  return {
    metadataBase: new URL(`https://${sitio.dominio}`),
    title: { default: sitio.titulo, template: `%s · ${sitio.nombre}` },
    description: sitio.descripcion,
    applicationName: sitio.nombre,
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: "es_LA",
      siteName: sitio.nombre,
      title: sitio.titulo,
      description: sitio.descripcion,
      url: "/",
    },
    twitter: { card: "summary_large_image", title: sitio.titulo, description: sitio.descripcion },
    robots: { index: true, follow: true },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

/** Metadatos de una página interna. */
export function metadatosDePagina(pagina: {
  titulo: string;
  descripcion: string;
  ruta: string;
}): Metadata {
  return {
    title: pagina.titulo,
    description: pagina.descripcion,
    alternates: { canonical: pagina.ruta },
    openGraph: { title: pagina.titulo, description: pagina.descripcion, url: pagina.ruta },
  };
}

export function crearSitemap(
  sitio: Pick<Sitio, "dominio">,
  rutas: readonly { ruta: string; prioridad?: number }[],
  ultimaModificacion: Date,
): MetadataRoute.Sitemap {
  return rutas.map((r) => ({
    url: urlCanonica(sitio, r.ruta),
    lastModified: ultimaModificacion,
    changeFrequency: "monthly",
    priority: r.prioridad ?? (r.ruta === "/" ? 1 : 0.7),
  }));
}

export function crearRobots(sitio: Pick<Sitio, "dominio">): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `https://${sitio.dominio}/sitemap.xml`,
    host: `https://${sitio.dominio}`,
  };
}

type Json = Record<string, unknown>;

/** Persona detrás del ecosistema (todas las marcas la enlazan). */
export const FUNDADOR = {
  "@type": "Person",
  name: "Fernando Paredes Torres",
  url: `https://${ECOSISTEMA.kyrexis.dominio}`,
} as const;

export function jsonLdOrganizacion(sitio: Sitio): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: sitio.nombre,
    url: urlCanonica(sitio),
    logo: `${urlCanonica(sitio)}/icon.svg`,
    description: sitio.descripcion,
    founder: FUNDADOR,
    // La marca personal es la matriz del resto; ella misma no tiene matriz.
    ...(sitio.dominio === ECOSISTEMA.kyrexis.dominio
      ? {}
      : {
          parentOrganization: {
            "@type": "Organization",
            name: ECOSISTEMA.kyrexis.nombre,
            url: `https://${ECOSISTEMA.kyrexis.dominio}`,
          },
        }),
  };
}

export function jsonLdSitioWeb(sitio: Sitio): Json {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: sitio.nombre,
    url: urlCanonica(sitio),
    inLanguage: "es",
  };
}

export function jsonLdServicio(
  sitio: Sitio,
  oferta: { nombre: string; descripcion: string; ruta: string },
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: oferta.nombre,
    description: oferta.descripcion,
    url: urlCanonica(sitio, oferta.ruta),
    provider: { "@type": "Organization", name: sitio.nombre, url: urlCanonica(sitio) },
    areaServed: "Latinoamérica",
  };
}

export function jsonLdMigas(
  sitio: Sitio,
  migas: readonly { nombre: string; ruta: string }[],
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: migas.map((m, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: m.nombre,
      item: urlCanonica(sitio, m.ruta),
    })),
  };
}

/** Inserta JSON-LD de forma segura (escapa "<" para que no pueda cerrar el <script>). */
export function JsonLd({ datos }: { datos: Json | readonly Json[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }}
    />
  );
}
