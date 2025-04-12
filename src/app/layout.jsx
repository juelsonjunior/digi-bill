import "./globals.css";
import ClientLayout from "@/components/clientLayout";

export const metadata = {
  title: "DigiBill",
  description: "Ecommece de venda de produtos variados",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
