"use client"

import { SidebarMenuSubButton } from "@/components/ui/sidebar"

import { SidebarMenuSubItem } from "@/components/ui/sidebar"

import { SidebarMenuSub } from "@/components/ui/sidebar"

import * as React from "react"
import {
  Home,
  Inbox,
  Truck,
  Thermometer,
  FileText,
  ClipboardList,
  Users,
  Cog,
  BarChart2,
  LogOut,
  ChevronDown,
  Car,
  Package,
  Download,
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { useUserRole } from "@/components/user-role-context"

// Sample data for navigation
const navItems = {
  admin: [
    {
      title: "Navegação",
      items: [
        { title: "Visão Geral", href: "/dashboard", icon: Home },
        {
          title: "Recebimento",
          icon: Inbox,
          subItems: [
            { title: "Descarga", href: "/dashboard/recebimento/descarga", icon: Download },
            { title: "Kit Festa", href: "/dashboard/recebimento/kit-festa", icon: Package },
          ],
        },
        { title: "Status dos Veículos", href: "/dashboard/status/list", icon: Truck },
        { title: "Temperatura", href: "/dashboard/temperatura/list", icon: Thermometer },
        { title: "Relatório Diário", href: "/dashboard/relatorio-diario", icon: FileText },
        { title: "Ocorrências", href: "/dashboard/status/ocorrencia/list", icon: ClipboardList },
        { title: "ROV", href: "/dashboard/rov", icon: Car },
      ],
    },
    {
      title: "Administração",
      items: [
        { title: "Gerenciar Usuários", href: "/dashboard/admin", icon: Users },
        { title: "Configurações do Sistema", href: "/dashboard/admin/settings", icon: Cog },
      ],
    },
    {
      title: "KPIs",
      items: [{ title: "KPIs", href: "/dashboard/kpi", icon: BarChart2 }],
    },
  ],
  motorista: [
    {
      title: "Navegação",
      items: [
        { title: "Visão Geral", href: "/dashboard", icon: Home },
        { title: "Minhas Ocorrências", href: "/dashboard/status/ocorrencia/list", icon: ClipboardList },
        { title: "Meus Veículos", href: "/dashboard/motorista/vehicles", icon: Truck },
      ],
    },
  ],
  recebimento: [
    {
      title: "Navegação",
      items: [
        { title: "Visão Geral", href: "/dashboard", icon: Home },
        { title: "Descarga", href: "/dashboard/recebimento/descarga", icon: Download },
        { title: "Kit Festa", href: "/dashboard/recebimento/kit-festa", icon: Package },
        { title: "Status dos Veículos", href: "/dashboard/status/list", icon: Truck },
        { title: "Temperatura", href: "/dashboard/temperatura/list", icon: Thermometer },
        { title: "Relatório Diário", href: "/dashboard/relatorio-diario", icon: FileText },
        { title: "Ocorrências", href: "/dashboard/status/ocorrencia/list", icon: ClipboardList },
        { title: "ROV", href: "/dashboard/rov", icon: Car },
      ],
    },
  ],
  expedicao: [
    {
      title: "Navegação",
      items: [
        { title: "Visão Geral", href: "/dashboard", icon: Home },
        { title: "Status dos Veículos", href: "/dashboard/status/list", icon: Truck },
        { title: "Temperatura", href: "/dashboard/temperatura/list", icon: Thermometer },
        { title: "Relatório Diário", href: "/dashboard/relatorio-diario", icon: FileText },
        { title: "Ocorrências", href: "/dashboard/status/ocorrencia/list", icon: ClipboardList },
        { title: "ROV", href: "/dashboard/rov", icon: Car },
      ],
    },
  ],
}

export function AppRightSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { open, setOpen, isMobile } = useSidebar()
  const { role, user } = useUserRole()

  const closeTimerRef = React.useRef<NodeJS.Timeout | null>(null)
  const AUTO_CLOSE_DELAY = 5000 // 5 seconds

  const startCloseTimer = React.useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
    }
    closeTimerRef.current = setTimeout(() => {
      if (open) {
        // Only close if it's still open
        setOpen(false)
      }
    }, AUTO_CLOSE_DELAY)
  }, [open, setOpen])

  const resetCloseTimer = React.useCallback(() => {
    if (open) {
      // Only reset if it's open
      startCloseTimer()
    }
  }, [open, startCloseTimer])

  React.useEffect(() => {
    if (open) {
      startCloseTimer()
    } else {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current)
      }
    }
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current)
      }
    }
  }, [open, startCloseTimer])

  const currentNavItems = role ? navItems[role as keyof typeof navItems] : []

  return (
    <Sidebar {...props} side="right" collapsible="offcanvas">
      <SidebarHeader className="p-4 bg-(--sidebar-background)">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Menu</h2>
          {/* Optional: Add a close button for mobile or desktop */}
        </div>
        <SidebarInput
          id="search"
          placeholder="Buscar..."
          className="mt-4 bg-(--sidebar-accent) text-(--sidebar-foreground) placeholder:text-(--sidebar-foreground) focus-visible:ring-(--sidebar-ring)"
        />
      </SidebarHeader>
      <SidebarContent
        className="flex-1 overflow-y-auto p-2"
        onMouseMove={resetCloseTimer}
        onMouseDown={resetCloseTimer}
      >
        {currentNavItems.map((group, groupIndex) => (
          <SidebarGroup key={groupIndex}>
            <SidebarGroupLabel className="text-(--sidebar-foreground)">{group.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map((item, itemIndex) =>
                  item.subItems ? (
                    <Collapsible key={itemIndex} className="group/collapsible">
                      <SidebarMenuItem>
                        <CollapsibleTrigger asChild>
                          <SidebarMenuButton className="text-(--sidebar-foreground) hover:bg-(--sidebar-accent) data-[active=true]:bg-(--sidebar-accent)">
                            <item.icon className="text-(--sidebar-foreground)" />
                            <span>{item.title}</span>
                            <ChevronDown className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180 text-(--sidebar-foreground)" />
                          </SidebarMenuButton>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.subItems.map((subItem, subItemIndex) => (
                              <SidebarMenuSubItem key={subItemIndex}>
                                <SidebarMenuSubButton
                                  asChild
                                  className="text-(--sidebar-foreground) hover:bg-(--sidebar-accent) data-[active=true]:bg-(--sidebar-accent)"
                                >
                                  <a href={subItem.href}>
                                    {subItem.icon && <subItem.icon className="text-(--sidebar-foreground)" />}
                                    <span>{subItem.title}</span>
                                  </a>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  ) : (
                    <SidebarMenuItem key={itemIndex}>
                      <SidebarMenuButton
                        asChild
                        className="text-(--sidebar-foreground) hover:bg-(--sidebar-accent) data-[active=true]:bg-(--sidebar-accent)"
                      >
                        <a href={item.href}>
                          <item.icon className="text-(--sidebar-foreground)" />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ),
                )}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="p-2 border-t border-(--sidebar-border)">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="text-(--sidebar-foreground) hover:bg-(--sidebar-accent)">
              <a
                href="#"
                onClick={() => {
                  /* handle logout */
                }}
              >
                <LogOut className="text-(--sidebar-foreground)" />
                <span>Sair</span>
              </a>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail className="bg-(--sidebar-background) hover:after:bg-(--sidebar-accent)" />
    </Sidebar>
  )
}
