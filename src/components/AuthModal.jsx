import { SignIn, SignInWithGoogle, signUp } from "@/utils/authUser";
import { translateMsgFirebase } from "@/utils/translateMsgFirebase";
import React, { useState } from "react";
import { toast } from "sonner";

export function AuthModal({ isOpen, onClose }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [signUpData, setSignUpData] = useState({ email: "", password: "" });

  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  const handleSignUpChange = (e) => {
    setSignUpData({ ...signUpData, [e.target.name]: e.target.value });
  };

  const handleSignUpSubmit = async (e) => {
    e.preventDefault();
    const response = await signUp(signUpData.email, signUpData.password);
    if (response.success) {
      setSignUpData({ email: "", password: "" });
      toast.success(response.message); // Exibe mensagem de sucesso
    } else {
      const translateMsg = translateMsgFirebase(response.message);
      toast.error(translateMsg); // Exibe mensagem de erro
    }
  };

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    const response = await SignIn(loginData.email, loginData.password);
    if (response.success) {
      setLoginData({ email: "", password: "" });
      toast.success(response.message); // Exibe mensagem de sucesso
    } else {
      const translateMsg = translateMsgFirebase(response.message);
      toast.error(translateMsg); // Exibe mensagem de erro
    }
  };

  if (!isOpen) return null; // Não renderizar o modal se não estiver aberto

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="relative bg-gray-100 dark:bg-gray-900 p-8 rounded-lg w-full max-w-sm">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 cursor-pointer"
        >
          X
        </button>

        <h2 className="text-2xl font-bold mb-2">
          {isSignUp ? "Criar Conta" : "Entrar"}
        </h2>
        <p className="mb-4">
          {isSignUp
            ? "Crie uma conta para acessar nossos serviços."
            : "Faça login para acessar sua conta."}
        </p>

        {!isSignUp && (
          <button
            type="button"
            onClick={SignInWithGoogle}
            className="w-full flex items-center justify-center gap-2 p-2 mb-4 rounded-sm shadow-lg cursor-pointer hover:bg-gray-200/15  ease-in-out duration-300"
          >
            <img
              src="https://www.google.com/images/icons/product/googlemail-32.png"
              alt="Ícone do Google"
              className="w-5 h-5"
            />
            Entrar com o Google
          </button>
        )}

        {/* Formulário de Login */}
        {!isSignUp && (
          <form onSubmit={handleSignInSubmit} className="space-y-4">
            <div className="flex flex-col gap-2">
              <label className="text-sm">Email</label>
              <input
                type="email"
                name="email"
                value={loginData.email}
                onChange={handleLoginChange}
                placeholder="Digite seu email"
                className="w-full border border-gray-700 bg-transparent rounded-sm p-2 focus:outline-none text-xs focus:shadow-md"
                required
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm">Senha</label>
              <input
                type="password"
                name="password"
                value={loginData.password}
                onChange={handleLoginChange}
                placeholder="Digite sua senha"
                className="w-full border border-gray-700 bg-transparent rounded-sm p-2 focus:outline-none text-xs focus:shadow-md"
                required
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-black dark:bg-white dark:text-black text-white px-8 py-2 rounded-md cursor-pointer"
              >
                Entrar
              </button>
            </div>
          </form>
        )}

        {/* Formulário de Cadastro */}
        {isSignUp && (
          <form onSubmit={handleSignUpSubmit} className="space-y-4">
            <div className="flex flex-col">
              <label className="text-sm">Email</label>
              <input
                type="email"
                name="email"
                value={signUpData.email}
                onChange={handleSignUpChange}
                placeholder="Digite seu email"
                className="w-full border border-gray-700 bg-transparent rounded-sm p-2 focus:outline-none text-xs focus:shadow-md"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm">Senha</label>
              <input
                type="password"
                name="password"
                value={signUpData.password}
                onChange={handleSignUpChange}
                placeholder="Digite sua senha"
                className="w-full border border-gray-700 bg-transparent rounded-sm p-2 focus:outline-none text-xs focus:shadow-md"
                required
              />
            </div>

            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-black dark:bg-white dark:text-black text-white px-8 py-2 rounded-md cursor-pointer"
              >
                Cadastrar
              </button>
            </div>
          </form>
        )}

        <p className="mt-4 text-center text-sm text-gray-500">
          {isSignUp ? "Já tem uma conta?" : "Não tem uma conta?"}
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-black dark:text-white font-medium ml-2 hover:underline"
          >
            {isSignUp ? "Entrar" : "Cadastrar-se"}
          </button>
        </p>
      </div>
    </div>
  );
}
