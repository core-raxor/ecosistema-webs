import { textoParaMostrar } from "@ecosistema/contenido";
import { PaginaDetalle } from "@ecosistema/diseno";
import { JsonLd, jsonLdMigas, jsonLdServicio, metadatosDePagina } from "@ecosistema/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MARCA, conBorradores, formularios, opcionesOferta, servicios, sitio } from "@/sitio";

const SECCION = { nombre: "Servicios", ruta: "/servicios" };
const LISTA = servicios;
const FORMULARIO = formularios.cotizacion;

export const dynamicParams = false;

export function generateStaticParams() {
  return LISTA.map((o) => ({ slug: o.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const o = LISTA.find((x) => x.slug === slug);
  if (!o) return {};
  return metadatosDePagina({
    titulo: textoParaMostrar(o.nombre),
    descripcion: textoParaMostrar(o.resumen),
    ruta: `${SECCION.ruta}/${o.slug}`,
  });
}

export default async function Detalle({ params }: Props) {
  const { slug } = await params;
  const o = LISTA.find((x) => x.slug === slug);
  if (!o) notFound();
  const ruta = `${SECCION.ruta}/${o.slug}`;
  return (
    <PaginaDetalle
      oferta={o}
      seccion={SECCION}
      definicion={FORMULARIO}
      marca={MARCA}
      opcionesOferta={opcionesOferta}
      mostrarPendientes={conBorradores}
    >
      <JsonLd
        datos={[
          jsonLdMigas(sitio, [
            { nombre: "Inicio", ruta: "/" },
            { nombre: SECCION.nombre, ruta: SECCION.ruta },
            { nombre: textoParaMostrar(o.nombre), ruta },
          ]),
          jsonLdServicio(sitio, {
            nombre: textoParaMostrar(o.nombre),
            descripcion: textoParaMostrar(o.resumen),
            ruta,
          }),
        ]}
      />
    </PaginaDetalle>
  );
}
