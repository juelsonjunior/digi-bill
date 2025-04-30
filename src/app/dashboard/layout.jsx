"use client";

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
import {
  BarChart,
  Calendar,
  Home,
  Settings,
  ShoppingCart,
  Tag,
  Users,
} from "lucide-react";

const items = [
  { title: "Usuários", url: "/dashboard/users", icon: Users },
  { title: "Produtos", url: "/dashboard/products", icon: Tag },
  { title: "Categorias", url: "/dashboard/category", icon: Calendar },
  { title: "Pedidos", url: "/dashboard/order", icon: ShoppingCart },
  {
    title: "Relatório de venda",
    url: "/dashboard/sales-report",
    icon: BarChart,
  },
  { title: "Definições", url: "/dashboard/config", icon: Settings },
];

export default function Layout({ children }) {
  const { user, loading } = useAuthUser();
  const router = useRouter();

  if (loading) {
    return <p>Carregando...</p>;
  }

  if (!user?.isAdmin) {
    router.push("/");
    return null;
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarGroup>
            <SidebarGroupLabel>Painel administrativo</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton asChild>
                    <Link href="/dashboard">
                      <Home />
                      <span>Home</span>
                    </Link>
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
        <SidebarFooter>
          <div className="flex items-center gap-2 p-2">
            <img
              src="https://github.com/shadcn.png"
              alt="User Avatar"
              className="w-10 h-10 rounded-full"
            />
            <div>
              <p className="text-sm font-medium text-white">
                {user?.name || "Admin"}
              </p>
              <p className="text-xs text-gray-400">
                {user?.email || "admin@example.com"}
              </p>
            </div>
          </div>
        </SidebarFooter>
      </Sidebar>
      <main className="flex-1 p-4">{children}</main>
    </SidebarProvider>
  );
}
