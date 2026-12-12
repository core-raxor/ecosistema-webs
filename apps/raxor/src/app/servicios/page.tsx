import { CabeceraPagina, ListadoOfertas } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { DecoTarjeta } from "@/identidad/Capas";
import { MARCA, conBorradores, contenido, servicios } from "@/sitio";

const { titulo, descripcion } = contenido.secciones.servicios;

export const metadata = metadatosDePagina({
  titulo: "Servicios personalizados",
  descripcion,
  ruta: "/servicios",
});

export default function Servicios() {
  return (
    <>
      <CabeceraPagina rotulo="Servicios personalizados" titulo={titulo} descripcion={descripcion} />
      <ListadoOfertas
        ofertas={servicios}
        rutaBase="/servicios"
        marca={MARCA}
        mostrarPendientes={conBorradores}
        decoracion={<DecoTarjeta />}
      />
    </>
  );
}
