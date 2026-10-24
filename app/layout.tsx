import type { Metadata, Viewport } from "next"
import { Archivo, Geist_Mono, Instrument_Sans, Noto_Sans_Ethiopic } from "next/font/google"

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

/* Amharic only. The Latin faces carry no Ethiopic coverage, so without this
   the trading name falls back to whatever the operating system ships. */
const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  variable: "--font-noto-ethiopic",
  weight: ["400", "600"],
  display: "swap",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: {
    default: "Pole Import and Export | Ethiopian Coffee, Oilseeds and Medical Supply",
    template: "%s | Pole Import and Export",
  },
  description:
    "Ethiopian exporter of coffee and oilseeds, and importer of medical equipment, diagnostics and pharmaceuticals. Founded by Paulos Zenebe, based in Addis Ababa.",
  keywords: [
    "Ethiopian coffee exporter",
    "Yirgacheffe green coffee supplier",
    "medical equipment Ethiopia",
    "hospital equipment supplier Addis Ababa",
    "Ethiopian sesame seed exporter",
    "pharmaceutical importer Ethiopia",
    "Pole Import and Export",
    "Paulos Zenebe",
  ],
  openGraph: {
    title: "Pole Import and Export",
    description:
      "Coffee and oilseeds out. Medical equipment in. One Ethiopian company, both directions.",
    locale: "en_ET",
    type: "website",
  },
  icons: {
    icon: [
      { url: "/logo.png" },
      { url: "/logo.png", type: "image/png" },
    ],
    shortcut: ["/logo.png"],
    apple: [
      { url: "/logo.png", sizes: "180x180", type: "image/png" },
    ],
  },
  robots: { index: true, follow: true },
}

/* Light is the default theme, so the browser chrome matches it rather than the
   operating system. A reader who switches to dark does so deliberately. */
export const viewport: Viewport = {
  themeColor: "#fbfaf7",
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
        geistMono.variable,
        ethiopic.variable
      )}
    >
      <body className="grain">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
