import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import { Playfair_Display, Plus_Jakarta_Sans, Spline_Sans_Mono } from "next/font/google"
import "./globals.css"
import "./portfolio.css"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", weight: ["600", "700"] })
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" })
const splineMono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-spline-mono", weight: ["400", "500"] })

export const metadata: Metadata = {
  title: "Oliver Martinez | Software Engineer Portfolio",
  description: "Software engineering, mobile and web projects, QA, and research by Oliver Martinez.",
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#061426",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable} ${splineMono.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
