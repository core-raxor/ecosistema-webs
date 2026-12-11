import { CabeceraPagina, Contenedor, EnlaceBoton } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { notFound } from "next/navigation";
import { contenido } from "@/sitio";

const descripcion = "Cursos para aprender a tu ritmo.";

export const metadata = metadatosDePagina({ titulo: "Cursos", descripcion, ruta: "/cursos" });

/** Oculta (404) mientras no haya cursos publicados. */
export default function Cursos() {
  const cursos = contenido.cursos;
  if (cursos.estado !== "activo") notFound();
  return (
    <>
      <CabeceraPagina
        rotulo="Cursos"
        titulo="Aprende a tu ritmo"
        descripcion={cursos.descripcion}
      />
      <Contenedor className="pb-24">
        <EnlaceBoton href={cursos.enlace}>Ver cursos en {cursos.plataforma}</EnlaceBoton>
      </Contenedor>
    </>
  );
}
