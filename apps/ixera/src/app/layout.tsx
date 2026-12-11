import { Navegacion, Pie, RanuraChat } from "@ecosistema/diseno";
import { JsonLd, jsonLdOrganizacion, jsonLdSitioWeb, metadatosDelSitio } from "@ecosistema/seo";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { clasesFuentes } from "@/identidad/fuentes";
import { TEMA } from "@/identidad/tema";
import { MARCA, accionPrincipal, contenido, enlaces, ficha, sitio } from "@/sitio";
import "./globals.css";

export const metadata: Metadata = metadatosDelSitio(sitio);

export const viewport: Viewport = {
  themeColor: TEMA.fondo,
  colorScheme: "dark",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={clasesFuentes}>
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
