"use client";
import { ThemeProvider } from "@/components/theme/theme.provider";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/cart";
import { Main } from "@/components/template/main";
import { usePathname } from "next/navigation";
import LoadingLogin from "@/components/loadingLogin";
import { useAuthUser } from "@/hooks/useAuthUser";

export default function ClientLayout({ children }) {
  const routeName = usePathname();
  const { loading: userLoading } = useAuthUser(); // Verifica o estado de carregamento do usuário

  const isLoginPage = routeName === "/login";
  const isDashBoardPage = routeName.startsWith("/dashboard"); // Verifica se a rota começa com "/dashboard"

  // Exibe apenas o componente de loading enquanto o estado do usuário está carregando
  if (userLoading) {
    return <LoadingLogin />;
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
