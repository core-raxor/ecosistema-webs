import { CONTACTO } from "@ecosistema/contenido";
import {
  BentoOfertas,
  BotonesContacto,
  Contenedor,
  EnlaceBoton,
  IconoFlecha,
  LlamadaFinal,
  ListaProceso,
  PreguntasFrecuentes,
  Rotulo,
  Seccion,
} from "@ecosistema/diseno";
import { MotivoIxera } from "@/identidad/MotivoIxera";
import { MARCA, conBorradores, contenido, ficha, productos, servicios } from "@/sitio";

export default function Inicio() {
  return (
    <>
      <section aria-labelledby="hero-titulo" className="relative isolate overflow-hidden">
        <Contenedor className="relative pt-32 pb-4 sm:pt-40 lg:min-h-[100svh] lg:pb-[44svh]">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <Rotulo>{ficha.vende}</Rotulo>
              {contenido.referencia ? (
                <span className="rounded-full border border-borde-fuerte px-2.5 py-0.5 font-mono text-[11px] text-texto-tenue">
                  {contenido.referencia}
                </span>
              ) : null}
            </div>
            <h1
              id="hero-titulo"
              className="mt-6 text-4xl leading-[1.05] font-semibold sm:text-6xl lg:text-7xl"
            >
              {contenido.hero.titulo}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-texto-suave sm:text-xl">
              {contenido.hero.subtitulo}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <EnlaceBoton href={productos.length > 0 ? "/productos" : "/contacto"}>
                {productos.length > 0 ? "Ver productos" : "Hablemos"}
                <IconoFlecha />
              </EnlaceBoton>
              <EnlaceBoton href="/contacto" variante="secundario">
                Cuéntame tu caso
              </EnlaceBoton>
            </div>
            <p className="mt-5 text-sm text-texto-tenue">{CONTACTO.fraseConfianza}</p>
          </div>
        </Contenedor>
        {/* En móvil, el motivo va debajo del texto; en pantallas grandes, de fondo. */}
        <div className="relative h-80 sm:h-96 lg:absolute lg:inset-0 lg:-z-10 lg:h-auto">
          <MotivoIxera />
        </div>
      </section>

      {productos.length > 0 ? (
        <Seccion
          id="productos"
          rotulo="Productos"
          titulo="Ixera, listo para instalar"
          descripcion="Ofertas definidas para empezar a usar Ixera en tu negocio."
        >
          <BentoOfertas
            ofertas={productos}
            rutaBase="/productos"
            mostrarPendientes={conBorradores}
          />
        </Seccion>
      ) : null}

      {servicios.length > 0 ? (
        <Seccion
          id="servicios"
          rotulo="Servicios personalizados"
          titulo="Hecho a la medida de tu operación"
          descripcion="Cuando tu negocio necesita algo que no está en un paquete."
        >
          <BentoOfertas
            ofertas={servicios}
            rutaBase="/servicios"
            mostrarPendientes={conBorradores}
          />
        </Seccion>
      ) : null}

      {contenido.proceso.length > 0 ? (
        <Seccion id="proceso" rotulo="Cómo trabajamos" titulo="De la conversación a la instalación">
          <ListaProceso pasos={contenido.proceso} />
        </Seccion>
      ) : null}

      {contenido.preguntas.length > 0 ? (
        <Seccion id="preguntas" rotulo="Preguntas frecuentes" titulo="Lo que suelen preguntarme">
          <PreguntasFrecuentes preguntas={contenido.preguntas} />
        </Seccion>
      ) : null}

      <LlamadaFinal
        rotulo="Hablemos"
        titulo="¿Qué te gustaría preguntarle a tu negocio?"
        texto={CONTACTO.tiempoRespuesta}
      >
        <BotonesContacto marca={MARCA} />
      </LlamadaFinal>
    </>
  );
}
