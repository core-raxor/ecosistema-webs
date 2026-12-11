import { Bricolage_Grotesque, Geist_Mono, Inter } from "next/font/google";

/**
 * Tipografía de Vaxen (SIL OFL): Bricolage Grotesque en títulos (cercana, con carácter,
 * conversacional), Inter para leer y Geist Mono para detalles.
 */
const titulos = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--fuente-titulos",
  display: "swap",
});
const texto = Inter({ subsets: ["latin"], variable: "--fuente-texto", display: "swap" });
const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--fuente-mono",
  display: "swap",
  preload: false,
});

export const clasesFuentes = `${titulos.variable} ${texto.variable} ${mono.variable}`;
