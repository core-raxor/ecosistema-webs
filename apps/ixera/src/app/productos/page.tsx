import { metadatosDePagina } from "@ecosistema/seo";
import { CabeceraPagina, ListadoOfertas } from "@/componentes/Paginas";
import { ficha, productos } from "@/sitio";

const titulo = "Productos";
const descripcion = `Ofertas definidas para instalar ${ficha.nombre} en tu negocio.`;

export const metadata = metadatosDePagina({ titulo, descripcion, ruta: "/productos" });

export default function Productos() {
  return (
    <>
      <CabeceraPagina
        rotulo="Productos"
        titulo={`${ficha.nombre}, listo para instalar`}
        descripcion={descripcion}
      />
      <ListadoOfertas ofertas={productos} rutaBase="/productos" />
    </>
  );
}
