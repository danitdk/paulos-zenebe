import type { Metadata, Viewport } from "next"
import { Archivo, Geist_Mono, Instrument_Sans } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

/* Archivo carries a width axis, which lets display type run slightly expanded.
   That industrial-signage character is the brand's typographic signature. */
const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  axes: ["wdth"],
  display: "swap",
})

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Paulos Zenebe Import and Export | Medical Equipment and Ethiopian Commodities",
    template: "%s | Paulos Zenebe",
  },
  description:
    "Family-owned Ethiopian importer of medical equipment and supplies, and exporter of home-grown oilseeds, pulses and spices. Based in Addis Ababa.",
  keywords: [
    "medical equipment Ethiopia",
    "hospital equipment supplier Addis Ababa",
    "Ethiopian sesame seed exporter",
    "oilseeds pulses spices export",
    "patient monitor Ethiopia",
    "Paulos Zenebe",
  ],
  openGraph: {
    title: "Paulos Zenebe Import and Export",
    description:
      "Medical equipment for Ethiopia's hospitals. Oilseeds, pulses and spices for the world.",
    locale: "en_ET",
    type: "website",
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#1c1e1a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        archivo.variable,
        instrument.variable,
        geistMono.variable
      )}
    >
      <body className="grain">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
