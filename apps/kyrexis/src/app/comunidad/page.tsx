import { CabeceraPagina, Contenedor, EnlaceBoton } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { notFound } from "next/navigation";
import { contenido } from "@/sitio";

const descripcion = "Grupo privado de suscripción mensual.";

export const metadata = metadatosDePagina({ titulo: "Comunidad", descripcion, ruta: "/comunidad" });

/**
 * Oculta (404) mientras el grupo no exista. Cuando esté activo, enlaza a la página de
 * suscripción, nunca a la invitación directa del grupo.
 */
export default function Comunidad() {
  const comunidad = contenido.comunidad;
  if (comunidad.estado !== "activo") notFound();
  return (
    <>
      <CabeceraPagina
        rotulo="Comunidad"
        titulo="Grupo privado"
        descripcion={comunidad.descripcion}
      />
      <Contenedor className="pb-24">
        <p className="text-texto-suave">
          USD {comunidad.precioMensual.monto} al mes · en {comunidad.plataforma}
        </p>
        <EnlaceBoton href={comunidad.enlaceSuscripcion} className="mt-6">
          Unirme
        </EnlaceBoton>
      </Contenedor>
    </>
  );
}
