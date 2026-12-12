import { ImageResponse } from "next/og";
import { TEMA } from "@/identidad/tema";
import { contenido, ficha } from "@/sitio";

export const alt = `${ficha.nombre} · ${ficha.vende}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen para compartir en redes, con los colores de la marca. */
export default function Imagen() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: `radial-gradient(70% 60% at 80% 100%, ${TEMA.acento}33, ${TEMA.fondo} 70%)`,
        color: TEMA.texto,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{ fontSize: 28, letterSpacing: 6, color: TEMA.acento, textTransform: "uppercase" }}
        >
          {ficha.vende}
        </div>
        <div style={{ fontSize: 120, fontWeight: 700, marginTop: 12 }}>{ficha.nombre}</div>
        <div style={{ fontSize: 38, color: TEMA.textoSuave, marginTop: 8, maxWidth: 900 }}>
          {contenido.lema}
        </div>
      </div>
      <div
        style={{ display: "flex", height: 4, width: 240, background: TEMA.acento, borderRadius: 2 }}
      />
    </div>,
    size,
  );
}
