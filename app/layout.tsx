import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css" // Garanta que este caminho esteja correto
import ClientLayout from "./client_layout" // Importa o Client Component

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Recebimento & Expedição",
  description: "Sistema de Gerenciamento de Recebimento e Expedição de Veículos",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      {/* O ClientLayout é renderizado aqui, passando os children para ele */}
      <ClientLayout>{children}</ClientLayout>
    </html>
  )
}
