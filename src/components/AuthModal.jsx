import React, { useState } from "react";
import { IconBrandGoogleFilled } from '@tabler/icons-react';

export function AuthModal({ isOpen, onClose }) {
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });

  // Atualiza os valores do formulário
  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  // Se o modal não estiver aberto, não renderiza nada
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="relative border bg-gray-100 dark:bg-gray-900 p-8 rounded-lg w-full max-w-sm">
        <button onClick={onClose} className="absolute top-4 right-4">
          X
        </button>
        <h2 className="text-2xl font-bold mb-5">
          {isSignUpMode ? "Criar Conta" : "Entrar"}
        </h2>

        {!isSignUpMode && (
          <button onClick={handleGoogleLogin} className="w-full p-2 mb-4 bg-gray-300/10 rounded-sm flex justify-center items-center gap-1 cursor-pointer">
            <IconBrandGoogleFilled size={20} className="text-orange-500"/>
            <span>Login com Google</span>
          </button>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mt-10">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="py-2 px-3 outline-none border border-black dark:border-gray-300 rounded-sm text-sm"
            required
          />
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Senha"
            className="py-2 px-3 outline-none border border-black dark:border-gray-300 rounded-sm text-sm"
            required
          />
          <div className="flex justify-center mt-4">
            <button
              type="submit"
              className="bg-black text-white dark:bg-white dark:text-black px-10 py-2 rounded cursor-pointer"
            >
              {isSignUpMode ? "Cadastrar" : "Entrar"}
            </button>
          </div>
        </form>

        <p className="mt-4 text-center">
          {isSignUpMode ? "Já tem uma conta?" : "Não tem uma conta?"}
          <button
            onClick={() => setIsSignUpMode(!isSignUpMode)}
            className="ml-2 underline"
          >
            {isSignUpMode ? "Entrar" : "Cadastrar-se"}
          </button>
        </p>
      </div>
    </div>
  );
}
