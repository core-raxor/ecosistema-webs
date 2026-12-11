import { Fraunces, Geist_Mono, Inter } from "next/font/google";

/**
 * Tipografía de Kyrexis (SIL OFL): Fraunces en títulos (serif cálida, la más humana del
 * ecosistema), Inter para leer y Geist Mono para detalles.
 */
const titulos = Fraunces({ subsets: ["latin"], variable: "--fuente-titulos", display: "swap" });
const texto = Inter({ subsets: ["latin"], variable: "--fuente-texto", display: "swap" });
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});

export const clasesFuentes = `${titulos.variable} ${texto.variable} ${mono.variable}`;
