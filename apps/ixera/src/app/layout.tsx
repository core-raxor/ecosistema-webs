import { Navegacion, Pie, RanuraChat } from "@ecosistema/diseno";
import { JsonLd, jsonLdOrganizacion, jsonLdSitioWeb, metadatosDelSitio } from "@ecosistema/seo";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { archivo, mono } from "@/identidad/fuentes";
import { MARCA, accionPrincipal, contenido, enlaces, ficha, sitio } from "@/sitio";
import "./globals.css";

export const metadata: Metadata = metadatosDelSitio(sitio);

export const viewport: Viewport = {
  themeColor: "#05080b",
  colorScheme: "dark",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${archivo.variable} ${mono.variable}`}>
      <body>
        <a href="#contenido" className="saltar-al-contenido">
          Saltar al contenido
        </a>
        <Navegacion
          nombre={ficha.nombre}
          referencia={contenido.referencia}
          enlaces={enlaces}
          accion={accionPrincipal}
        />
        <main id="contenido">{children}</main>
        <Pie marca={MARCA} nombre={ficha.nombre} lema={contenido.lema} enlaces={enlaces} />
        <RanuraChat />
        <JsonLd datos={[jsonLdOrganizacion(sitio), jsonLdSitioWeb(sitio)]} />
      </body>
    </html>
  );
}
