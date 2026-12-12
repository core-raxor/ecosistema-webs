import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";

/**
 * Tipografía de Raxor (SIL OFL): Instrument Serif en títulos (editorial, la tipografía es
 * la imagen), Geist para leer y Geist Mono para las anotaciones de diseño.
 */
const titulos = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--fuente-titulos",
  display: "swap",
});
const texto = Geist({ subsets: ["latin"], variable: "--fuente-texto", display: "swap" });
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});

export const clasesFuentes = `${titulos.variable} ${texto.variable} ${mono.variable}`;
