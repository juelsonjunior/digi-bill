"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import {
  login,
  loginWithGoogle,
  register,
  resendPassword,
} from "@/service/auth";
import { useAuthUser } from "@/hooks/useAuthUser";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconEye, IconEyeOff, IconArrowNarrowLeft } from "@tabler/icons-react";

export function LoginForm({ className, ...props }) {
  const { updateUser } = useAuthUser(); // Hook para atualizar o estado do usuário
  const [isSignMode, setIsSignMode] = useState(true);
  const [isResendPasswordMode, setIsResendPasswordMode] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  // Atualiza os campos do formulário
  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submissão do formulário
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isResendPasswordMode) {
        await resendPassword(formData.email);
        toast.success("Email de redefinição enviado!");
        setFormData({ email: "" });
      } else if (isSignMode) {
        const user = await login(formData.email, formData.password);
        updateUser(user); // Atualiza o estado do usuário imediatamente
        toast.success("Login realizado com sucesso!");
        if (user.isAdmin) {
          router.push("/dashboard");
        } else {
          router.push("/");
        }
      } else {
        const user = await register(formData.email, formData.password);
        toast.success("Usuário registrado com sucesso!");
        updateUser(user); // Atualiza o estado do usuário imediatamente
      }
    } catch (error) {
      toast.error(error.message || "Erro ao processar a solicitação.");
    } finally {
      setLoading(false);
    }
  };

  // Login com Google
  const handleLoginWithGoogle = async () => {
    setLoading(true);
    try {
      const user = await loginWithGoogle();
      updateUser(user); // Atualiza o estado do usuário imediatamente
      toast.success("Login com Google realizado com sucesso!");
      if (user.isAdmin) {
        router.push("/dashboard");
      } else {
        router.push("/");
      }
    } catch (error) {
      toast.error(error.message || "Erro ao realizar login com Google.");
    } finally {
      setLoading(false);
    }
  };

  // Alternar visibilidade da senha
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={`flex flex-col gap-6 ${className}`} {...props}>
      <div className="flex flex-col items-center gap-2">
        <Link href="/">
          <h1 className="text-xl font-bold">DigiBill</h1>
        </Link>
        <h2 className="text-lg font-semibold">
          {isResendPasswordMode ? "Redefinir Senha" : "Bem-vindo ao DigiBill"}
        </h2>
        {!isResendPasswordMode && (
          <button
            className="text-sm text-blue-500 hover:underline"
            onClick={() => setIsSignMode(!isSignMode)}
          >
            {isSignMode
              ? "Não tem uma conta? Cadastrar"
              : "Já tem uma conta? Login"}
          </button>
        )}
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {/* Campo de Email */}
        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            name="email"
            placeholder="usuario@gmail.com"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>

        {/* Campo de Senha */}
        {!isResendPasswordMode && (
          <div className="grid gap-2">
            <div className="flex justify-between">
              <Label htmlFor="password">Senha</Label>
              {isSignMode && (
                <button
                  type="button"
                  className="text-sm text-blue-500 hover:underline"
                  onClick={() => setIsResendPasswordMode(true)}
                >
                  Esqueceu a senha?
                </button>
              )}
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="******"
                value={formData.password}
                onChange={handleInputChange}
                required={!isResendPasswordMode}
              />
              <button
                type="button"
                className="absolute right-2 top-2 text-gray-500"
                onClick={togglePasswordVisibility}
              >
                {showPassword ? <IconEye /> : <IconEyeOff />}
              </button>
            </div>
          </div>
        )}

        {/* Botão de Enviar */}
        <Button type="submit" className="w-full" disabled={loading}>
          {loading
            ? "Processando..."
            : isResendPasswordMode
            ? "Enviar Link"
            : isSignMode
            ? "Entrar"
            : "Cadastrar"}
        </Button>
      </form>

      {/* Login com Google */}
      {!isResendPasswordMode && isSignMode && (
        <div className="flex flex-col items-center gap-4">
          <span className="text-sm text-gray-500">Ou</span>
          <Button
            variant="outline"
            className="w-full cursor-pointer"
            onClick={handleLoginWithGoogle}
          >
            Continuar com Google
          </Button>
        </div>
      )}

      {/* Voltar da redefinição de senha */}
      {isResendPasswordMode && (
        <div className="flex justify-center">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setIsResendPasswordMode(false)}
          >
            <IconArrowNarrowLeft />
          </Button>
        </div>
      )}
    </div>
  );
}
