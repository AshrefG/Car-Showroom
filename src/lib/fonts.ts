import { Archivo, IBM_Plex_Mono } from "next/font/google";

/**
 * Type system.
 * Display + body: Archivo, a grotesque with an engineering temperament,
 * close in spirit to BMW's proprietary type without imitating it.
 * Mono: IBM Plex Mono for figures, specs and telemetry.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-plex-mono",
  display: "swap",
  weight: ["400", "500"],
});
