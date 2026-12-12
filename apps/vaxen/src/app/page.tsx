import { CONTACTO } from "@ecosistema/contenido";
import {
  BentoOfertas,
  BotonesContacto,
  HeroVenta,
  LlamadaFinal,
  ListaProceso,
  PreguntasFrecuentes,
  Seccion,
} from "@ecosistema/diseno";
import { DecoCierre, DecoTarjeta } from "@/identidad/Capas";
import { Motivo } from "@/identidad/Motivo";
import { MARCA, conBorradores, contenido, ficha, productos, servicios } from "@/sitio";

export default function Inicio() {
  const { secciones } = contenido;
  return (
    <>
      <HeroVenta
        rotulo={ficha.vende}
        referencia={contenido.referencia}
        titulo={contenido.hero.titulo}
        subtitulo={contenido.hero.subtitulo}
        accion={
          productos.length > 0
            ? { href: "/productos", etiqueta: "Ver productos" }
            : { href: "/contacto", etiqueta: "Hablemos" }
        }
        motivo={<Motivo />}
      />

      {productos.length > 0 ? (
        <Seccion
          id="productos"
          rotulo="Productos"
          titulo={secciones.productos.titulo}
          descripcion={secciones.productos.descripcion}
        >
          <BentoOfertas
            ofertas={productos}
            rutaBase="/productos"
            mostrarPendientes={conBorradores}
            decoracion={<DecoTarjeta />}
          />
        </Seccion>
      ) : null}

      {servicios.length > 0 ? (
        <Seccion
          id="servicios"
          rotulo="Servicios personalizados"
          titulo={secciones.servicios.titulo}
          descripcion={secciones.servicios.descripcion}
        >
          <BentoOfertas
            ofertas={servicios}
            rutaBase="/servicios"
            mostrarPendientes={conBorradores}
            decoracion={<DecoTarjeta />}
          />
        </Seccion>
      ) : null}

      {contenido.proceso.length > 0 ? (
        <Seccion id="proceso" rotulo="Cómo trabajamos" titulo={secciones.proceso.titulo}>
          <ListaProceso pasos={contenido.proceso} />
        </Seccion>
      ) : null}

      {contenido.preguntas.length > 0 ? (
        <Seccion id="preguntas" rotulo="Preguntas frecuentes" titulo={secciones.preguntas.titulo}>
          <PreguntasFrecuentes preguntas={contenido.preguntas} />
        </Seccion>
      ) : null}

      <LlamadaFinal
        rotulo="Hablemos"
        titulo={secciones.cierre.titulo}
        texto={CONTACTO.tiempoRespuesta}
        decoracion={<DecoCierre />}
      >
        <BotonesContacto marca={MARCA} />
      </LlamadaFinal>
    </>
  );
}
