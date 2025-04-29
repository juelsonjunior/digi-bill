"use client";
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

import { useAuthUser } from "@/hooks/useAuthUser";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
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
  const { user, loading } = useAuthUser();
  const router = useRouter();

  console.log("Estado do usuário:", user);
  console.log("Estado de carregamento:", loading);
  if (loading) {
    return <p>Carregando...</p>; // Exibe um estado de carregamento enquanto valida o usuário
  }

  if (!user.isAdmin || !user) {
    console.log(
      "Acesso negado. Você não tem permissão para acessar esta página."
    );
    router.push("/"); // Redireciona para a página inicial se o usuário não for admin
    return null; // Retorna null para evitar renderização adicional
  }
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
              <p className="text-sm font-medium text-white">
                {user.name || "Admin"}
              </p>
              <p className="text-xs text-gray-400">{user.email || "Admin"}</p>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1 p-4">{children}</main>
    </SidebarProvider>
  );
}
