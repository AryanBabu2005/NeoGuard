import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Toaster } from "@/components/ui/sonner"
import { OCRProvider } from "@/context/ocr-context"
import ClientWrapper from "./client-wrapper"

import "./globals.css"

export const metadata: Metadata = {
  title: "NeoGuard AI | Neonatal Sepsis Detection", // This changes the browser tab text
  description: "Advanced AI-driven decision support system for neonatal sepsis risk assessment, developed by Aryan Babu.",
  icons: {
    icon: "/neoguard_logo.png", // This makes your new logo appear as the favicon
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ClientWrapper>
          <OCRProvider>
            {children}
          </OCRProvider>
        </ClientWrapper>
      </body>
    </html>
  )
}

