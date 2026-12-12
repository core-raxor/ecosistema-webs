import {
  CONTACTO,
  correoDeMarca,
  enlaceCorreo,
  enlaceWhatsApp,
  mensajeWhatsApp,
  type Marca,
} from "@ecosistema/contenido/cliente";
import { EnlaceBoton } from "./Diseno";
import { IconoCorreo, IconoWhatsApp } from "./Iconos";
import { cx } from "./utilidades";

/** Botones de WhatsApp y correo (presentes en las 7 webs). */
export function BotonesContacto({
  marca,
  detalle,
  className,
}: {
  marca: Marca;
  /** Texto extra para el mensaje de WhatsApp, p. ej. el producto que mira. */
  detalle?: string;
  className?: string;
}) {
  return (
    <div className={cx("flex flex-wrap gap-3", className)}>
      <EnlaceBoton href={enlaceWhatsApp(mensajeWhatsApp(marca, detalle))} variante="primario">
        <IconoWhatsApp />
        Escríbeme por WhatsApp
      </EnlaceBoton>
      <EnlaceBoton href={enlaceCorreo(marca)} variante="secundario">
        <IconoCorreo />
        Escríbeme por correo
      </EnlaceBoton>
    </div>
  );
}

/** Datos de contacto en texto (para el pie y la página de contacto). */
export function DatosContacto({ marca }: { marca: Marca }) {
  return (
    <ul className="space-y-2 text-sm text-texto-suave">
      <li>
        <a
          className="inline-flex items-center gap-2 hover:text-texto"
          href={enlaceWhatsApp(mensajeWhatsApp(marca))}
          target="_blank"
          rel="noopener noreferrer"
        >
          <IconoWhatsApp className="size-4" /> {CONTACTO.whatsappVisible}
        </a>
      </li>
      <li>
        <a
          className="inline-flex items-center gap-2 break-all hover:text-texto"
          href={enlaceCorreo(marca)}
        >
          <IconoCorreo className="size-4" /> {correoDeMarca(marca)}
        </a>
      </li>
    </ul>
  );
}
