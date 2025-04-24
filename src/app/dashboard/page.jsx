"use client";

import { useAuthUser } from "@/hooks/useAuthUser";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function HomeDashBoard() {
  const { user, loading } = useAuthUser();
  const router = useRouter();

  console.log("Estado do usuário:", user);
  console.log("Estado de carregamento:", loading);
  if (loading) {
    return <p>Carregando...</p>; // Exibe um estado de carregamento enquanto valida o usuário
  }

  if (!user.isAdmin || !user) {
    console.log(
      "Acesso negado. Você não tem permissão para acessar esta página."
    );
    router.push("/"); // Redireciona para a página inicial se o usuário não for admin
    return null; // Retorna null para evitar renderização adicional
  }

  return (
    <div>
      <h1>Área do Administrador</h1>
      <p>Bem-vindo, {user.name || "Admin"}!</p>
    </div>
  );
}
