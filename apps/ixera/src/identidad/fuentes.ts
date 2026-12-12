import { Archivo, JetBrains_Mono } from "next/font/google";

/**
 * Tipografía de Ixera (ambas SIL OFL, servidas desde la propia web por next/font):
 * - Archivo, variable con eje de ancho: los títulos usan su versión expandida
 *   (arquitectónica, de "centro de mando"); el texto, su ancho normal. Un solo archivo.
 * - JetBrains Mono para cifras y rótulos del HUD.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--fuente-texto",
  display: "swap",
});

// No se precarga: no participa en el primer pintado y así no compite con la fuente de títulos.
export const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});

/** Clases que activan las variables de fuente en <html>. */
export const clasesFuentes = `${archivo.variable} ${mono.variable}`;
