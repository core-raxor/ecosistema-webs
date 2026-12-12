import { CabeceraPagina, ListadoOfertas } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { DecoTarjeta } from "@/identidad/Capas";
import { MARCA, conBorradores, contenido, productos } from "@/sitio";

const { titulo, descripcion } = contenido.secciones.productos;

export const metadata = metadatosDePagina({ titulo: "Productos", descripcion, ruta: "/productos" });

export default function Productos() {
  return (
    <>
      <CabeceraPagina rotulo="Productos" titulo={titulo} descripcion={descripcion} />
      <ListadoOfertas
        ofertas={productos}
        rutaBase="/productos"
        marca={MARCA}
        mostrarPendientes={conBorradores}
        decoracion={<DecoTarjeta />}
      />
    </>
  );
}
