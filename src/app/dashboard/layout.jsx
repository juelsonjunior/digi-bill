import {
  Calendar,
  Home,
  Inbox,
  Settings,
  Users,
  ShoppingCart,
  BarChart,
  Tag,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarFooter,
} from "@/components/ui/sidebar";
import Link from "next/link";

const items = [
  {
    title: "Usuários",
    url: "#",
    icon: Users,
  },
  {
    title: "Produtos",
    url: "#",
    icon: Tag, 
  },
  {
    title: "Categorias",
    url: "#",
    icon: Calendar, 
  },
  {
    title: "Pedidos",
    url: "#",
    icon: ShoppingCart,
  },
  {
    title: "Relatório de venda",
    url: "#",
    icon: BarChart, 
  },
  {
    title: "Definições",
    url: "#",
    icon: Settings,
  },
];

export default function Layout({ children }) {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          {/* Empresa */}
          <SidebarGroup>
            <SidebarGroupLabel>Painel administrativo</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <a href="#">
                      <Home />
                      <span>Home</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>

          {/* Plataforma */}
          <SidebarGroup>
            <SidebarGroupLabel>Platform</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link href={item.url}>
                        <item.icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>

        {/* Footer com Avatar */}
        <SidebarFooter>
          <div className="flex items-center gap-2 p-2">
            <img
              src="https://github.com/shadcn.png"
              alt="User Avatar"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="text-sm font-medium text-white">shadcn</p>
              <p className="text-xs text-gray-400">m@example.com</p>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1 p-4">{children}</main>
    </SidebarProvider>
  );
}
