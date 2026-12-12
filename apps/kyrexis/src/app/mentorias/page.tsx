import { CabeceraPagina, Contenedor, Formulario, ListadoOfertas } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { MARCA, conBorradores, formularios, mentorias } from "@/sitio";

const titulo = "Aprende a usar la tecnología con criterio";
const descripcion =
  "Una sesión puntual, un mes o tres meses de acompañamiento, según lo que necesites.";

export const metadata = metadatosDePagina({ titulo: "Mentorías", descripcion, ruta: "/mentorias" });

export default function Mentorias() {
  return (
    <>
      <CabeceraPagina rotulo="Mentorías y consultoría" titulo={titulo} descripcion={descripcion} />
      <ListadoOfertas
        ofertas={mentorias}
        rutaBase="/mentorias"
        marca={MARCA}
        mostrarPendientes={conBorradores}
      />
      <Contenedor className="pb-24">
        <div className="max-w-2xl rounded-3xl border border-borde bg-superficie p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-semibold">Cuéntame qué buscas</h2>
          <Formulario definicion={formularios.mentoria} marca={MARCA} />
        </div>
      </Contenedor>
    </>
  );
}
