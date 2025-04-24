"use client";
import { ThemeProvider } from "@/components/theme/theme.provider";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/cart";
import { Main } from "@/components/template/main";
import { usePathname } from "next/navigation";

export default function ClientLayout({ children }) {
  const routeName = usePathname();

  const isLoginPage = routeName === "/login";
  const isDashBoardPage = routeName === "/dashboard";

  if (isDashBoardPage) {
    return children;
  }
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
