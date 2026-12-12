import { Geist, Geist_Mono, Unbounded } from "next/font/google";

/**
 * Tipografía de Aelor (SIL OFL): Unbounded en títulos (amplia y redondeada, de producto
 * digital), Geist para leer y Geist Mono para cotas y anotaciones.
 */
const titulos = Unbounded({ subsets: ["latin"], variable: "--fuente-titulos", display: "swap" });
const texto = Geist({ subsets: ["latin"], variable: "--fuente-texto", display: "swap" });
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});

export const clasesFuentes = `${titulos.variable} ${texto.variable} ${mono.variable}`;
