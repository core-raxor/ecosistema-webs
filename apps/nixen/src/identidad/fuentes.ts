import { Chakra_Petch, IBM_Plex_Mono, Inter } from "next/font/google";

/**
 * Tipografía de Nixen (SIL OFL): Chakra Petch en títulos (angular, "máquina que trabaja"),
 * Inter para leer e IBM Plex Mono para registros y cifras.
 */
const titulos = Chakra_Petch({
  subsets: ["latin"],
  weight: ["600"],
  variable: "--fuente-titulos",
  display: "swap",
});
const texto = Inter({ subsets: ["latin"], variable: "--fuente-texto", display: "swap" });
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});

export const clasesFuentes = `${titulos.variable} ${texto.variable} ${mono.variable}`;
