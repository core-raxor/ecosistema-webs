import { CONTACTO } from "@ecosistema/contenido";
import {
  BentoOfertas,
  BotonesContacto,
  EnlaceBoton,
  HeroVenta,
  LlamadaFinal,
  PreguntasFrecuentes,
  Seccion,
} from "@ecosistema/diseno";
import { Ecosistema } from "@/componentes/Ecosistema";
import { Parrafos } from "@/componentes/SobreMi";
import { Motivo } from "@/identidad/Motivo";
import {
  MARCA,
  conBorradores,
  contenido,
  ficha,
  marcasDelEcosistema,
  mentorias,
  servicios,
} from "@/sitio";

export default function Inicio() {
  return (
    <>
      <HeroVenta
        rotulo={ficha.vende}
        titulo={contenido.hero.titulo}
        subtitulo={contenido.hero.subtitulo}
        accion={
          mentorias.length > 0
            ? { href: "/mentorias", etiqueta: "Ver mentorías" }
            : { href: "/contacto", etiqueta: "Hablemos" }
        }
        motivo={<Motivo />}
      />

      <Seccion id="sobre-mi" rotulo="Quién soy" titulo={contenido.sobreMi.titular}>
        <div className="max-w-3xl">
          <Parrafos parrafos={contenido.sobreMi.parrafos.slice(0, 1)} />
          <EnlaceBoton href="/sobre-mi" variante="secundario" className="mt-8">
            Conóceme
          </EnlaceBoton>
        </div>
      </Seccion>

      <Seccion
        id="lo-que-construyo"
        rotulo="Lo que construyo"
        titulo="Seis marcas, un mismo criterio"
        descripcion="Cada marca del ecosistema resuelve un tipo de problema. Todas las diseño y construyo yo."
      >
        <Ecosistema marcas={marcasDelEcosistema} />
      </Seccion>

      {mentorias.length > 0 ? (
        <Seccion
          id="mentorias"
          rotulo="Mentorías y consultoría"
          titulo="Aprende a usar la tecnología con criterio"
          descripcion="Una sesión puntual, un mes o tres meses de acompañamiento, según lo que necesites."
        >
          <BentoOfertas
            ofertas={mentorias}
            rutaBase="/mentorias"
            mostrarPendientes={conBorradores}
          />
        </Seccion>
      ) : null}

      {servicios.length > 0 ? (
        <Seccion
          id="servicios"
          rotulo="Servicios especializados"
          titulo="Cuando tu proyecto necesita algo a medida"
          descripcion="Trabajos especializados que hago personalmente."
        >
          <BentoOfertas
            ofertas={servicios}
            rutaBase="/servicios"
            mostrarPendientes={conBorradores}
          />
        </Seccion>
      ) : null}

      {contenido.preguntas.length > 0 ? (
        <Seccion id="preguntas" rotulo="Preguntas frecuentes" titulo="Lo que suelen preguntarme">
          <PreguntasFrecuentes preguntas={contenido.preguntas} />
        </Seccion>
      ) : null}

      <LlamadaFinal
        rotulo="Hablemos"
        titulo="¿En qué te puedo ayudar?"
        texto={CONTACTO.tiempoRespuesta}
      >
        <BotonesContacto marca={MARCA} />
      </LlamadaFinal>
    </>
  );
}
