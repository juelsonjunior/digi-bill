"use client";
import { ThemeProvider } from "@/components/theme/theme.provider";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/cart";
import { Main } from "@/components/template/main";
import { usePathname } from "next/navigation";
import { useAuthUser } from "@/hooks/useAuthUser";
import { Loading } from "./loading";

export default function ClientLayout({ children }) {
  const routeName = usePathname();
  const { loading } = useAuthUser();
  const isLoginPage = routeName === "/login";
  const isDashBoardPage = routeName.startsWith("/dashboard"); // Verifica se a rota começa com "/dashboard"

  // Exibe apenas o componente de loading enquanto o estado do usuário está carregando
  if (loading) {
    return <Loading className="h-screen" size="lg" />;
  }

  // Se for uma página do dashboard, renderiza apenas o children
  if (isDashBoardPage) {
    return children;
  }

  // Caso contrário, aplica o layout global
  return (
    <CartProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {isLoginPage ? children : <Main>{children}</Main>}
        <Toaster position="top-center" richColors />
      </ThemeProvider>
    </CartProvider>
  );
}
