"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { cx, orden } from "./utilidades";

export type EnlaceNav = { href: string; etiqueta: string };

/** Menú desplegable para móvil: accesible con teclado, se cierra con Escape. */
export function MenuMovil({
  enlaces,
  accion,
}: {
  enlaces: readonly EnlaceNav[];
  accion: EnlaceNav;
}) {
  const [abierto, setAbierto] = useState(false);
  // El botón de acción va al final; si un enlace apunta al mismo sitio, no se repite.
  const lista = [...enlaces.filter((e) => e.href !== accion.href), accion];
  const id = useId();
  const boton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const alPulsar = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAbierto(false);
        boton.current?.focus();
      }
    };
    document.addEventListener("keydown", alPulsar);
    return () => document.removeEventListener("keydown", alPulsar);
  }, [abierto]);

  return (
    <div className="md:hidden">
      <button
        ref={boton}
        type="button"
        aria-expanded={abierto}
        aria-controls={id}
        onClick={() => setAbierto((a) => !a)}
        className="inline-flex size-11 items-center justify-center rounded-full border border-borde-fuerte"
      >
        <span className="solo-lector">{abierto ? "Cerrar menú" : "Abrir menú"}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5">
          <path
            d={abierto ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <div
        id={id}
        hidden={!abierto}
        className="menu-movil vidrio absolute inset-x-4 top-[calc(100%+0.5rem)] rounded-2xl p-3"
      >
        <ul className="flex flex-col">
          {lista.map((e, i) => (
            <li key={e.href} className="menu-enlace" style={orden(i)}>
              <Link
                href={e.href}
                onClick={() => setAbierto(false)}
                className={cx(
                  "block rounded-xl px-4 py-3 text-base",
                  i === lista.length - 1
                    ? "mt-1 bg-acento font-semibold text-sobre-acento"
                    : "hover:bg-superficie-alta",
                )}
              >
                {e.etiqueta}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
