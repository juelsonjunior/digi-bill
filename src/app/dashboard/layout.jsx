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
  LogOut,
} from "lucide-react";
import { logout } from "@/service/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/loading";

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

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Você saiu com sucesso!");
      router.push("/login");
    } catch (error) {
      console.error("Erro ao sair:", error);
      toast.error("Erro ao sair. Tente novamente.");
    }
  };

  if (loading) {
    return <Loading className="h-screen" size="lg" />;
  }

  if (!user?.isAdmin) {
    router.push("/");
    return null;
  }

  return (
    <div className="min-h-screen">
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

            <SidebarFooter>
              <div className="flex flex-col gap-2 p-2">
                <div className="flex items-center gap-2">
                  <img
                    src="https://github.com/shadcn.png"
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium">
                      {user?.name || "Admin"}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {user?.email || "admin@example.com"}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
                  onClick={handleLogout}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  Sair
                </Button>
              </div>
            </SidebarFooter>
          </SidebarContent>
        </Sidebar>
        <main className="flex-1 p-4">{children}</main>
      </SidebarProvider>
    </div>
  );
}
