import { textoParaMostrar } from "@ecosistema/contenido";
import { metadatosDePagina } from "@ecosistema/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PaginaDetalle } from "@/componentes/Paginas";
import { formularios, productos } from "@/sitio";

export const dynamicParams = false;

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = productos.find((x) => x.slug === slug);
  if (!p) return {};
  return metadatosDePagina({
    titulo: textoParaMostrar(p.nombre),
    descripcion: textoParaMostrar(p.resumen),
    ruta: `/productos/${p.slug}`,
  });
}

export default async function Producto({ params }: Props) {
  const { slug } = await params;
  const p = productos.find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <PaginaDetalle
      oferta={p}
      seccion={{ nombre: "Productos", ruta: "/productos" }}
      definicion={formularios.producto}
    />
  );
}
