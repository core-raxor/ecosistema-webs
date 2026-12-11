import { metadatosDePagina } from "@ecosistema/seo";
import { CabeceraPagina, ListadoOfertas } from "@/componentes/Paginas";
import { servicios } from "@/sitio";

const titulo = "Servicios personalizados";
const descripcion =
  "Cuando tu negocio necesita algo que no está en un paquete, lo construimos a tu medida.";

export const metadata = metadatosDePagina({ titulo, descripcion, ruta: "/servicios" });

export default function Servicios() {
  return (
    <>
      <CabeceraPagina
        rotulo="Servicios personalizados"
        titulo="Hecho a la medida de tu operación"
        descripcion={descripcion}
      />
      <ListadoOfertas ofertas={servicios} rutaBase="/servicios" />
    </>
  );
}
