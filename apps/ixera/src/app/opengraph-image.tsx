import { ImageResponse } from "next/og";
import { contenido, ficha } from "@/sitio";

export const alt = `${ficha.nombre} · ${ficha.vende}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagen para compartir en redes: identidad de Ixera (onda de voz sobre horizonte). */
export default function Imagen() {
  const barras = Array.from({ length: 48 }, (_, i) => {
    const x = i / 47;
    return Math.max(
      0.08,
      Math.sin(Math.PI * x) ** 1.4 * (0.55 + 0.45 * Math.abs(Math.sin(i * 1.7))),
    );
  });
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        background: "radial-gradient(60% 50% at 50% 75%, rgba(110,231,249,0.18), #05080b 70%)",
        color: "#eef6f8",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{ fontSize: 28, letterSpacing: 6, color: "#6ee7f9", textTransform: "uppercase" }}
        >
          {ficha.vende}
        </div>
        <div style={{ fontSize: 112, fontWeight: 700, marginTop: 12 }}>{ficha.nombre}</div>
        <div style={{ fontSize: 36, color: "#a7b6bd", marginTop: 8 }}>{contenido.lema}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 8, height: 140 }}>
        {barras.map((s, i) => (
          <div
            key={i}
            style={{
              width: 10,
              height: `${Math.round(s * 100)}%`,
              borderRadius: 5,
              background: "#6ee7f9",
              opacity: 0.35 + s * 0.65,
            }}
          />
        ))}
      </div>
    </div>,
    size,
  );
}
