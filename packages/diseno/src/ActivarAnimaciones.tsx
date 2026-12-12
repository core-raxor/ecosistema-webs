"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Activa las animaciones por capa de la página (va una sola vez, dentro de la navegación):
 *
 * - Entradas: todo elemento con `data-revelar` aparece (opacity + transform, en CSS) la primera
 *   vez que entra en pantalla. Lo que ya está a la vista al cargar se marca visible
 *   antes de activar el sistema, así nunca parpadea ni retrasa el primer pintado.
 * - Barra: `data-desplazado` en <html> cuando la página bajó más de 48 px.
 *
 * Sin JavaScript o con movimiento reducido, todo se ve en su lugar desde el inicio.
 * Usa IntersectionObserver: no escucha el scroll de forma continua.
 */
export function ActivarAnimaciones() {
  const ruta = usePathname();

  // Barra: un centinela invisible de 48 px al inicio de la página.
  useEffect(() => {
    const raiz = document.documentElement;
    const centinela = document.createElement("div");
    centinela.setAttribute("aria-hidden", "true");
    centinela.style.cssText =
      "position:absolute;top:0;left:0;width:1px;height:48px;pointer-events:none";
    document.body.prepend(centinela);
    const observador = new IntersectionObserver(([e]) => {
      raiz.dataset.desplazado = e && !e.isIntersecting ? "si" : "no";
    });
    observador.observe(centinela);
    return () => {
      observador.disconnect();
      centinela.remove();
    };
  }, []);

  // Entradas: se recalcula en cada página (la navegación entre páginas no recarga).
  useEffect(() => {
    const raiz = document.documentElement;
    const pendientes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-revelar]:not([data-visible])"),
    );
    const alto = window.innerHeight;
    for (const el of pendientes) {
      const caja = el.getBoundingClientRect();
      if (caja.top < alto && caja.bottom > 0) el.dataset.visible = "si";
    }
    raiz.dataset.revelar = "si";

    const observador = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.visible = "si";
          observador.unobserve(e.target);
        }
      },
      // Aparece cuando su borde superior pasa el 85 % de la pantalla (vale también para
      // elementos más altos que la pantalla, donde un umbral por área nunca se cumpliría).
      { rootMargin: "0px 0px -15% 0px" },
    );
    for (const el of pendientes) if (!el.dataset.visible) observador.observe(el);
    return () => observador.disconnect();
  }, [ruta]);

  return null;
}
