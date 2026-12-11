"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Contenedor del motivo animado. Las animaciones (solo CSS) arrancan cuando la página ya
 * terminó de cargar y el navegador está libre, y se pausan cuando el motivo sale de pantalla.
 * Así no compiten con el primer pintado ni gastan batería fuera de vista.
 */
export function ActivarMotivo({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let visible = true;
    let listo = false;
    const aplicar = () => {
      el.dataset.animar = listo && visible ? "si" : "no";
    };
    const observador = new IntersectionObserver(([e]) => {
      visible = e?.isIntersecting ?? true;
      aplicar();
    });
    observador.observe(el);

    const arrancar = () => {
      listo = true;
      aplicar();
    };
    // requestIdleCallback no existe en Safari: allí se usa un temporizador.
    const enReposo = () => {
      if (typeof window.requestIdleCallback === "function") {
        window.requestIdleCallback(arrancar, { timeout: 2500 });
      } else {
        setTimeout(arrancar, 1200);
      }
    };
    if (document.readyState === "complete") enReposo();
    else window.addEventListener("load", enReposo, { once: true });

    return () => {
      observador.disconnect();
      window.removeEventListener("load", enReposo);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" data-animar="no" className={className}>
      {children}
    </div>
  );
}
