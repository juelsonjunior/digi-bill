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
  Menu,
  HomeIcon,
} from "lucide-react";
import { logout } from "@/service/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Loading } from "@/components/loading";
import { Suspense, useEffect, useState } from "react";

const items = [
  { title: "Home", url: "/dashboard/", icon: HomeIcon },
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

function DashboardContent({ children }) {
  const { user, loading } = useAuthUser();
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user?.isAdmin) {
      router.push("/");
    }
  }, [user, loading, router]);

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
    return null;
  }

  const MenuItems = () => (
    <div className="flex flex-col h-full bg-background">
      <div className="p-4">
        <h2 className="text-lg font-semibold mb-4">Menu</h2>
        <nav className="space-y-2">
          {items.map((item) => (
            <Link
              key={item.url}
              href={item.url}
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center px-4 py-2 text-sm rounded-md hover:bg-accent"
            >
              <item.icon className="mr-2 h-4 w-4" />
              {item.title}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-4 border-t">
        <div className="flex items-center gap-2 mb-4">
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
    </div>
  );

  return (
    <div className="min-h-screen">
      <SidebarProvider>
        <div className="md:hidden fixed top-4 left-4 z-[100]">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Overlay para fechar o menu ao clicar fora */}
        {isMenuOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-[90] md:hidden"
            onClick={() => setIsMenuOpen(false)}
          />
        )}

        <div
          className={`
            fixed md:relative
            top-0 left-0
            h-full w-[280px]
            bg-background
            transform transition-transform duration-200 ease-in-out
            z-[95]
            ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            md:translate-x-0
          `}
        >
          <MenuItems />
        </div>

        <main className="flex-1 p-4 md:ml-0">
          {children}
        </main>
      </SidebarProvider>
    </div>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<Loading className="h-screen" size="lg" />}>
      <DashboardContent>{children}</DashboardContent>
    </Suspense>
  );
}
