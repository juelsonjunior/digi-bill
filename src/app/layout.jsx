import { ThemeProvider } from "@/components/theme/theme.provider";
import "./globals.css";
import { Toaster } from "sonner";
import { CartProvider } from "@/context/cart";

export const metadata = {
  title: "DigiBill",
  description: "Ecommece de venda de produtos variados",
};

export default function RootLayout({ children }) {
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
            {children}
            <Toaster position="top-center" richColors />
          </ThemeProvider>
        </CartProvider>
      </body>
    </html>
  );
}
