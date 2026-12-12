"use client";

import {
  CAMPO_TRAMPA,
  CONTACTO,
  enlaceWhatsApp,
  mensajeWhatsApp,
  type Campo,
  type DefinicionFormulario,
  type Marca,
  type Opcion,
  type OrigenOferta,
} from "@ecosistema/contenido/cliente";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { claseBoton } from "./Diseno";
import { IconoWhatsApp } from "./Iconos";
import { cx } from "./utilidades";

type Estado =
  | { tipo: "inicial" }
  | { tipo: "enviando" }
  | { tipo: "exito"; solicitud: string }
  | { tipo: "error"; mensaje: string };

const PASOS = [
  "Reviso tu solicitud y te escribo.",
  "Te envío una propuesta a tu medida.",
  "Si avanzamos, recibes un enlace de pago seguro.",
];

const claseCampo =
  "w-full rounded-xl border border-borde-fuerte bg-fondo px-4 py-3 text-base text-texto placeholder:text-texto-tenue transition-colors focus:border-acento focus-visible:outline-2 focus-visible:outline-offset-1 aria-[invalid=true]:border-red-400";

/**
 * Formulario de las 7 webs. Se dibuja a partir de la definición compartida y envía a
 * `/api/formulario` (la firma y el envío al núcleo ocurren en el servidor).
 * Estados: inicial, enviando (carga), éxito y error, con errores junto a cada campo.
 */
export function Formulario({
  definicion,
  marca,
  opcionesOferta = {},
  valoresIniciales = {},
  accion = "/api/formulario",
}: {
  definicion: DefinicionFormulario;
  marca: Marca;
  /** Opciones de los campos `oferta`: { productos: [{ valor: slug, etiqueta: nombre }] }. */
  opcionesOferta?: Partial<Record<OrigenOferta, readonly Opcion[]>>;
  valoresIniciales?: Readonly<Record<string, string>>;
  accion?: string;
}) {
  const [estado, setEstado] = useState<Estado>({ tipo: "inicial" });
  const [errores, setErrores] = useState<Record<string, string>>({});
  const formulario = useRef<HTMLFormElement>(null);
  const exito = useRef<HTMLHeadingElement>(null);
  const idBase = useId();

  // Tras un error de validación, el foco va al primer campo con problema.
  useEffect(() => {
    const primero = Object.keys(errores)[0];
    if (!primero) return;
    const campo = formulario.current?.querySelector<HTMLElement>(`[name="${primero}"]`);
    campo?.focus();
  }, [errores]);

  // Tras el éxito, el foco va al mensaje de confirmación.
  useEffect(() => {
    if (estado.tipo === "exito") exito.current?.focus();
  }, [estado.tipo]);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado.tipo === "enviando") return;
    const datos = new FormData(e.currentTarget);

    const campos: Record<string, string> = {};
    for (const c of definicion.campos) campos[c.nombre] = String(datos.get(c.nombre) ?? "");
    const consentimiento = datos.get("consentimiento") === "on";

    // Validación mínima en el navegador; la completa la hace el servidor.
    const locales: Record<string, string> = {};
    for (const c of definicion.campos) {
      if (c.requerido && !campos[c.nombre]?.trim())
        locales[c.nombre] = "Este campo es obligatorio.";
    }
    if (!consentimiento) locales.consentimiento = "Debes aceptar el aviso de privacidad.";
    if (Object.keys(locales).length > 0) {
      setErrores(locales);
      return;
    }

    setErrores({});
    setEstado({ tipo: "enviando" });
    try {
      const respuesta = await fetch(accion, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formulario: definicion.id,
          campos,
          consentimiento: true,
          [CAMPO_TRAMPA]: String(datos.get(CAMPO_TRAMPA) ?? ""),
        }),
      });
      const r = (await respuesta.json().catch(() => ({}))) as {
        ok?: boolean;
        solicitud?: string;
        errores?: Record<string, string>;
        error?: string;
      };
      if (respuesta.ok && r.ok && r.solicitud) {
        setEstado({ tipo: "exito", solicitud: r.solicitud });
      } else if (r.errores) {
        setErrores(r.errores);
        setEstado({ tipo: "inicial" });
      } else {
        setEstado({
          tipo: "error",
          mensaje: r.error ?? "No pudimos enviar tu solicitud. Inténtalo de nuevo.",
        });
      }
    } catch {
      setEstado({
        tipo: "error",
        mensaje: "No hay conexión o el servidor no respondió. Inténtalo de nuevo.",
      });
    }
  }

  if (estado.tipo === "exito") {
    const mensaje = mensajeWhatsApp(marca, `Acabo de enviar la solicitud ${estado.solicitud}.`);
    return (
      <div
        className="formulario-exito rounded-3xl border border-acento/40 bg-superficie p-7 sm:p-9"
        role="status"
      >
        <p className="font-mono text-xs tracking-[0.18em] text-acento uppercase">
          Solicitud recibida
        </p>
        <h2
          ref={exito}
          tabIndex={-1}
          className="mt-3 text-2xl font-semibold focus-visible:outline-none"
        >
          Recibí tu solicitud
        </h2>
        <p className="mt-2 text-texto-suave">
          Número de solicitud:{" "}
          <span className="font-mono text-texto select-all">{estado.solicitud}</span>
        </p>
        <p className="mt-4 text-texto-suave">{CONTACTO.tiempoRespuesta}</p>
        <ol className="mt-6 space-y-3">
          {PASOS.map((paso, i) => (
            <li key={paso} className="flex gap-3 text-texto-suave">
              <span className="font-mono text-sm text-acento">
                {String(i + 1).padStart(2, "0")}
              </span>
              {paso}
            </li>
          ))}
        </ol>
        <a
          href={enlaceWhatsApp(mensaje)}
          target="_blank"
          rel="noopener noreferrer"
          className={claseBoton("primario", "mt-8")}
        >
          <IconoWhatsApp />
          Continuar por WhatsApp
        </a>
      </div>
    );
  }

  const enviando = estado.tipo === "enviando";

  return (
    <form ref={formulario} onSubmit={enviar} noValidate aria-busy={enviando} className="space-y-5">
      {definicion.campos.map((campo) => (
        <CampoFormulario
          key={campo.nombre}
          campo={campo}
          id={`${idBase}-${campo.nombre}`}
          error={errores[campo.nombre]}
          opciones={campo.tipo === "oferta" ? (opcionesOferta[campo.origen] ?? []) : undefined}
          valorInicial={valoresIniciales[campo.nombre]}
          deshabilitado={enviando}
        />
      ))}

      {/* Campo trampa: invisible para personas, los bots lo llenan. */}
      <div aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden">
        <label htmlFor={`${idBase}-${CAMPO_TRAMPA}`}>No llenar este campo</label>
        <input
          id={`${idBase}-${CAMPO_TRAMPA}`}
          name={CAMPO_TRAMPA}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id={`${idBase}-consentimiento`}
            name="consentimiento"
            type="checkbox"
            disabled={enviando}
            aria-invalid={errores.consentimiento ? true : undefined}
            aria-describedby={errores.consentimiento ? `${idBase}-consentimiento-error` : undefined}
            className="mt-1 size-5 shrink-0 accent-[var(--acento)]"
          />
          <label
            htmlFor={`${idBase}-consentimiento`}
            className="text-sm leading-relaxed text-texto-suave"
          >
            Acepto el{" "}
            <Link
              href="/aviso-de-privacidad"
              className="text-texto underline underline-offset-4 hover:text-acento"
            >
              aviso de privacidad
            </Link>{" "}
            y que me contacten sobre esta solicitud.
          </label>
        </div>
        {errores.consentimiento ? (
          <p id={`${idBase}-consentimiento-error`} className="mt-2 text-sm text-red-300">
            {errores.consentimiento}
          </p>
        ) : null}
      </div>

      {estado.tipo === "error" ? (
        <div
          role="alert"
          className="error-formulario rounded-2xl border border-red-400/40 bg-red-400/10 p-4 text-sm"
        >
          <p className="text-red-200">{estado.mensaje}</p>
          <a
            href={enlaceWhatsApp(mensajeWhatsApp(marca))}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 font-semibold text-texto underline underline-offset-4"
          >
            <IconoWhatsApp className="size-4" /> O escríbeme por WhatsApp
          </a>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button type="submit" disabled={enviando} className={claseBoton("primario")}>
          {enviando ? (
            <>
              Enviando
              <span aria-hidden="true" className="puntos-enviando inline-flex gap-0.5">
                <span>.</span>
                <span>.</span>
                <span>.</span>
              </span>
            </>
          ) : (
            definicion.boton
          )}
        </button>
        <p className="text-xs text-texto-tenue">{CONTACTO.fraseConfianza}</p>
      </div>
      <p className="solo-lector" aria-live="polite">
        {enviando ? "Enviando tu solicitud" : ""}
      </p>
    </form>
  );
}

function CampoFormulario({
  campo,
  id,
  error,
  opciones,
  valorInicial,
  deshabilitado,
}: {
  campo: Campo;
  id: string;
  error: string | undefined;
  opciones: readonly Opcion[] | undefined;
  valorInicial: string | undefined;
  deshabilitado: boolean;
}) {
  const idAyuda = campo.ayuda ? `${id}-ayuda` : undefined;
  const idError = error ? `${id}-error` : undefined;
  const describe = [idAyuda, idError].filter(Boolean).join(" ") || undefined;
  const comunes = {
    id,
    name: campo.nombre,
    required: campo.requerido,
    disabled: deshabilitado,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": describe,
    defaultValue: valorInicial,
  } as const;

  let control;
  switch (campo.tipo) {
    case "texto":
    case "correo":
    case "telefono":
      control = (
        <input
          {...comunes}
          type={campo.tipo === "correo" ? "email" : campo.tipo === "telefono" ? "tel" : "text"}
          inputMode={
            campo.tipo === "telefono" ? "tel" : campo.tipo === "correo" ? "email" : undefined
          }
          maxLength={campo.max}
          autoComplete={campo.autocompletar}
          className={claseCampo}
        />
      );
      break;
    case "area":
      control = (
        <textarea
          {...comunes}
          rows={5}
          maxLength={campo.max}
          className={cx(claseCampo, "resize-y")}
        />
      );
      break;
    case "seleccion":
    case "oferta": {
      const lista = campo.tipo === "seleccion" ? campo.opciones : (opciones ?? []);
      control = (
        <select
          {...comunes}
          defaultValue={valorInicial ?? ""}
          className={cx(
            claseCampo,
            "appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat",
          )}
        >
          <option value="" disabled={campo.requerido}>
            Elige una opción
          </option>
          {lista.map((o) => (
            <option key={o.valor} value={o.valor}>
              {o.etiqueta}
            </option>
          ))}
        </select>
      );
      break;
    }
  }

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium">
        {campo.etiqueta}
        {campo.requerido ? (
          <span aria-hidden="true" className="text-acento">
            {" "}
            *
          </span>
        ) : (
          <span className="text-texto-tenue"> (opcional)</span>
        )}
      </label>
      {control}
      {campo.ayuda ? (
        <p id={idAyuda} className="mt-1.5 text-xs text-texto-tenue">
          {campo.ayuda}
        </p>
      ) : null}
      {error ? (
        <p id={idError} className="error-campo mt-1.5 text-sm text-red-300">
          {error}
        </p>
      ) : null}
    </div>
  );
}
