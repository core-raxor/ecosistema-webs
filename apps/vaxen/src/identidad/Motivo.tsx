/**
 * Motivo visual de Vaxen: una conversación que se condensa en una ficha de prospecto.
 * Los mensajes aparecen en orden y al final llega la ficha: lo que vende Vaxen.
 *
 * Solo HTML y CSS (solo transform y opacity). Decorativo: aria-hidden.
 * Sin el verde ni los iconos de WhatsApp: el canal se nombra en texto y se alterna
 * (Web / WhatsApp) en cada vuelta.
 * La conversación es ilustrativa y lo dice ("Conversación de ejemplo").
 */

import { ContenedorMotivo } from "@ecosistema/diseno";

const MENSAJES = [
  { de: "cliente", texto: "Hola, ¿hacen envíos a Quito?" },
  { de: "bot", texto: "¡Hola! Sí, llegan en 48 horas. ¿Te paso los precios?" },
  { de: "cliente", texto: "Sí, porfa. Soy Ana." },
  { de: "bot", texto: "Listo, Ana. Te los envío ahora mismo." },
] as const;

const FICHA = [
  ["Nombre", "Ana"],
  ["Interés", "Precios de envío"],
  ["Ciudad", "Quito"],
  ["Canal", "WhatsApp"],
] as const;

export function Motivo() {
  return (
    <ContenedorMotivo className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      <div className="absolute inset-0 bg-[radial-gradient(55%_50%_at_75%_80%,rgb(255_138_91/0.13),transparent_70%)]" />

      <div className="absolute inset-x-4 inset-y-4 flex items-center justify-center lg:inset-x-auto lg:top-auto lg:right-[5%] lg:bottom-[5%] lg:h-[36svh] lg:w-[min(40rem,50%)] lg:justify-end">
        <div className="relative w-[19rem] sm:w-[21rem]">
          {/* Chat */}
          <div className="rounded-2xl border border-borde-fuerte bg-superficie p-3 sm:p-4">
            <div className="flex items-center gap-2 border-b border-borde pb-2.5">
              <span className="vaxen-en-linea size-2 rounded-full bg-acento" />
              {/* El canal se alterna en cada vuelta: mismo asistente, dos canales */}
              <p className="relative h-4 flex-1 font-mono text-[10px] tracking-[0.16em] text-texto-tenue uppercase">
                <span className="vaxen-canal-web absolute inset-0">Asistente · Web</span>
                <span className="vaxen-canal-wa absolute inset-0">Asistente · WhatsApp</span>
              </p>
            </div>
            <ul className="mt-3 space-y-2 text-[13px] leading-snug">
              {MENSAJES.map((m, i) => (
                <li
                  key={m.texto}
                  className={`vaxen-paso-${i + 1} ${i === 3 ? "hidden sm:flex" : "flex"} ${m.de === "cliente" ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={
                      m.de === "cliente"
                        ? "max-w-[80%] rounded-2xl rounded-br-sm bg-superficie-alta px-3 py-2 text-texto"
                        : "max-w-[80%] rounded-2xl rounded-bl-sm border border-acento/30 bg-acento/10 px-3 py-2 text-texto"
                    }
                  >
                    {m.texto}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Ficha de prospecto */}
          <div className="vaxen-paso-5 absolute -bottom-6 -left-4 w-44 rounded-xl border border-acento/50 bg-superficie-alta p-3 shadow-[0_18px_40px_-12px_rgb(0_0_0/0.7)] sm:-left-36 sm:w-52 lg:-left-60">
            <p className="font-mono text-[10px] tracking-[0.16em] text-acento uppercase">
              Prospecto nuevo
            </p>
            <dl className="mt-2 space-y-1 text-[12px]">
              {FICHA.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-3">
                  <dt className="text-texto-tenue">{k}</dt>
                  <dd className="text-texto">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="absolute -top-6 right-0 font-mono text-[10px] tracking-[0.16em] text-texto-tenue uppercase">
            Conversación de ejemplo
          </p>
        </div>
      </div>
    </ContenedorMotivo>
  );
}
