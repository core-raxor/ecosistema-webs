import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";

/**
 * Tipografía de Dextor (SIL OFL): IBM Plex Sans variable; los títulos usan su versión
 * condensada (densidad de dato), el texto su ancho normal. IBM Plex Mono para cifras tabulares.
 */
const texto = IBM_Plex_Sans({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--fuente-texto",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});

export const clasesFuentes = `${texto.variable} ${mono.variable}`;
