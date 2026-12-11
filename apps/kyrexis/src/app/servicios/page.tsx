import { CabeceraPagina, ListadoOfertas } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { MARCA, conBorradores, servicios } from "@/sitio";

const titulo = "Cuando tu proyecto necesita algo a medida";
const descripcion = "Trabajos especializados que hago personalmente.";

export const metadata = metadatosDePagina({
  titulo: "Servicios especializados",
  descripcion,
  ruta: "/servicios",
});

export default function Servicios() {
  return (
    <>
      <CabeceraPagina rotulo="Servicios especializados" titulo={titulo} descripcion={descripcion} />
      <ListadoOfertas
        ofertas={servicios}
        rutaBase="/servicios"
        marca={MARCA}
        mostrarPendientes={conBorradores}
      />
    </>
  );
}
