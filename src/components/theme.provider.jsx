"use client"; // Isso garante que o componente seja renderizado no lado do cliente

import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeProvider({ children, ...props }) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <>{children}</>; // Evita o erro de hidratação

  return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
