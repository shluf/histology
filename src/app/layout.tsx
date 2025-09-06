import type { Metadata } from "next"
import { Fira_Sans } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { AuthSync } from "@/components/AuthSync"

const firaSans = Fira_Sans({ subsets: ["latin"], weight: ["400", "700"] })

export const metadata: Metadata = {
  title: "Histology - Sistem Ujian Digital",
  description: "Platform pembelajaran dan ujian histologi dengan teknologi AI",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id">
      <body className={firaSans.className}>
        <Providers>
          <AuthSync />
          {children}
        </Providers>
      </body>
    </html>
  )
}
