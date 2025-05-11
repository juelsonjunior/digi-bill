"use client";
import { ThemeProvider } from "@/components/theme/theme.provider";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/cart";
import { Main } from "@/components/template/main";
import { usePathname } from "next/navigation";
import { useAuthUser } from "@/hooks/useAuthUser";
import { Loading } from "./loading";
import { Suspense } from "react";

function ClientLayoutContent({ children }) {
  const routeName = usePathname();
  const { loading, user } = useAuthUser();
  const isLoginPage = routeName === "/login";
  const isDashBoardPage = routeName.startsWith("/dashboard");

  if (loading) {
    return <Loading className="h-screen" size="lg" />;
  }

  return (
    <CartProvider>
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {isLoginPage ? (
          children
        ) : isDashBoardPage ? (
          children
        ) : (
          <Main>{children}</Main>
        )}
        <Toaster position="top-center" richColors />
      </ThemeProvider>
    </CartProvider>
  );
}

export default function ClientLayout({ children }) {
  return (
    <Suspense fallback={<Loading className="h-screen" size="lg" />}>
      <ClientLayoutContent>{children}</ClientLayoutContent>
    </Suspense>
  );
}
