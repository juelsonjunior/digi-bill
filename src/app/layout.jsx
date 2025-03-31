"use client";
import { ThemeProvider } from "@/components/theme/theme.provider";
import "./globals.css";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/cart";
import { Main } from "@/components/template/main";
import { usePathname } from "next/navigation";
import { metadata } from "./metadata";

export default function RootLayout({ children }) {
  const routeName = usePathname();

  const isLoginPage = routeName === "/login";
  return (
    <html lang="pt-br">
      <body>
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
      </body>
    </html>
  );
}
