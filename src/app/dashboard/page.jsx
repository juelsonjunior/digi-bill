"use client";

import { useAuthUser } from "@/hooks/useAuthUser";

export default function HomeDashBoard() {
  const { user, loading } = useAuthUser();

  console.log("Estado do usuário:", user);
  console.log("Estado de carregamento:", loading);
  if (loading) {
    return <p>Carregando...</p>; // Exibe um estado de carregamento enquanto valida o usuário
  }

  if (!user) {
    return <p>Usuário não encontrado ou não logado.</p>;
  }

  if (!user.isAdmin) {
    return <p>Acesso negado. Você não tem permissão para acessar esta página.</p>;
  }

  return (
    <div>
      <h1>Área do Administrador</h1>
      <p>Bem-vindo, {user.name || "Admin"}!</p>
    </div>
  );
}