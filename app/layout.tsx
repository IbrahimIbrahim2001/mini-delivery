import { Cairo } from "next/font/google"

import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"
import { NuqsAdapter } from "nuqs/adapters/next"

const interHeading = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-heading",
})

const fontSans = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-sans",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      dir="rtl"
      lang="ar"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontSans.variable,
        interHeading.variable,
        "font-sans"
      )}
    >
      <body>
        <NuqsAdapter>
          <ThemeProvider>{children}</ThemeProvider>
        </NuqsAdapter>
        <Toaster />
      </body>
    </html>
  )
}
