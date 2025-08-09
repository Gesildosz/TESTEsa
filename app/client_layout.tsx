"use client" // Esta linha DEVE ser a primeira no arquivo

import type React from "react"
import { Inter } from "next/font/google" // Importe 'Inter' se for usado aqui, caso contrário, remova
import { cn } from "@/lib/utils"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppRightSidebar } from "@/components/app-right-sidebar"
import { UserRoleProvider, useUserRole } from "@/components/user-role-context"
import { Toaster } from "@/components/ui/toaster"
import { RoleSelectionOverlay } from "@/components/role-selection-overlay"

const inter = Inter({ subsets: ["latin"] }) // Defina 'inter' aqui se for usado no body className

// Este é o componente que contém a lógica de cliente e usa useUserRole
function ClientLayoutContent({ children }: { children: React.ReactNode }) {
  const { role } = useUserRole() // Este hook agora está corretamente dentro de um Client Component

  // Definindo um valor padrão para defaultOpen, já que não podemos ler cookies diretamente aqui.
  const defaultOpen = true // Ou false, dependendo do comportamento inicial desejado

  return (
    <SidebarProvider
      defaultOpen={defaultOpen}
      style={
        {
          // Variáveis CSS personalizadas para o tema da sidebar
          "--sidebar-background": "220 80% 20%", // Azul forte
          "--sidebar-foreground": "90 60% 70%", // Verde cana para texto
          "--sidebar-primary": "90 60% 70%", // Verde cana para elementos primários
          "--sidebar-primary-foreground": "220 80% 20%", // Azul forte para texto em primário
          "--sidebar-accent": "220 80% 30%", // Azul ligeiramente mais claro para hover/active
          "--sidebar-accent-foreground": "90 60% 70%", // Texto verde cana em destaque
          "--sidebar-border": "220 80% 35%", // Cor da borda
          "--sidebar-ring": "90 60% 70%", // Verde cana para anéis de foco
        } as React.CSSProperties
      }
    >
      <AppRightSidebar /> {/* AppRightSidebar está dentro de SidebarProvider */}
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" /> {/* SidebarTrigger geralmente vai aqui */}
          {/* Você pode adicionar outro conteúdo de cabeçalho aqui, por exemplo, um título ou informações do usuário */}
        </header>
        {role ? children : null} {/* Renderiza o conteúdo da página apenas se um perfil for definido */}
      </SidebarInset>
      <RoleSelectionOverlay /> {/* O Overlay é sempre renderizado para gerenciar o acesso */}
    </SidebarProvider>
  )
}

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <body className={cn("min-h-screen bg-background font-sans antialiased", inter.className)}>
      <UserRoleProvider>
        {" "}
        {/* UserRoleProvider envolve ClientLayoutContent */}
        <ClientLayoutContent>{children}</ClientLayoutContent>
      </UserRoleProvider>
      <Toaster />
    </body>
  )
}
