import { CONTACTO } from "@ecosistema/contenido";
import { BotonesContacto, Contenedor, DatosContacto, Formulario } from "@ecosistema/diseno";
import { metadatosDePagina } from "@ecosistema/seo";
import { CabeceraPagina } from "@/componentes/Paginas";
import { MARCA, ficha, formularios } from "@/sitio";

const descripcion = `Escríbeme por el formulario, WhatsApp o correo y conversemos sobre ${ficha.nombre} para tu negocio.`;

export const metadata = metadatosDePagina({ titulo: "Contacto", descripcion, ruta: "/contacto" });

export default function Contacto() {
  return (
    <>
      <CabeceraPagina
        rotulo="Contacto"
        titulo="Hablemos de tu negocio"
        descripcion={CONTACTO.tiempoRespuesta}
      />
      <Contenedor className="pb-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="rounded-3xl border border-borde bg-superficie p-6 sm:p-8 lg:col-span-7">
            <h2 className="mb-6 text-2xl font-semibold">Envíame un mensaje</h2>
            <Formulario definicion={formularios.contacto} marca={MARCA} />
          </div>
          <div className="lg:col-span-5">
            <h2 className="text-2xl font-semibold">¿Prefieres escribirme directo?</h2>
            <p className="mt-3 text-texto-suave">{CONTACTO.fraseConfianza}</p>
            <BotonesContacto marca={MARCA} className="mt-6" />
            <div className="mt-10">
              <DatosContacto marca={MARCA} />
            </div>
          </div>
        </div>
      </Contenedor>
    </>
  );
}
