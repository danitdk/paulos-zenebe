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
    "Ethiopian oilseeds exporter",
    "medical equipment Ethiopia",
    "hospital equipment supplier Addis Ababa",
    "diagnostic kits and pharmaceuticals Ethiopia",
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

/* Light Mode is enforced site-wide so mobile OS Dark Mode never inverts surfaces. */
export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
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
        "light antialiased",
        archivo.variable,
        instrument.variable,
        geistMono.variable,
        ethiopic.variable
      )}
      style={{ colorScheme: "light only" }}
    >
      <head>
        <meta name="color-scheme" content="light only" />
      </head>
      <body className="grain min-h-screen bg-[#ffffff] text-[#0f172a]">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
