import { ThemeProvider } from "@/components/theme/theme.provider";
import "./globals.css";

export const metadata = {
  title: "DigiBill",
  description: "Ecommece de venda de produtos variados",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
