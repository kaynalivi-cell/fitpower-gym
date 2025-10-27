import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "FitPower Gym - Transforme Seu Corpo",
  description: "A melhor academia da cidade com equipamentos de última geração",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  )
}
