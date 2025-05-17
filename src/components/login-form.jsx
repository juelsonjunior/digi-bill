"use client";

import { useState, Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  login,
  loginWithGoogle,
  register,
  resendPassword,
} from "@/service/auth";
import { AUTH_MESSAGES } from "@/constants/auth";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconEye, IconEyeOff, IconArrowNarrowLeft } from "@tabler/icons-react";
import { useAuthUser } from "@/hooks/useAuthUser";

function LoginFormContent() {
  const [isSignMode, setIsSignMode] = useState(true);
  const [isResendPasswordMode, setIsResendPasswordMode] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");
  const { user } = useAuthUser();

  // Redirecionar se já estiver logado
  useEffect(() => {
    if (user) {
      if (user.isAdmin) {
        router.push("/dashboard");
      } else if (callbackUrl) {
        router.push(callbackUrl);
      } else {
        router.push("/");
      }
    }
  }, [user, callbackUrl, router]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isResendPasswordMode) {
        await resendPassword(formData.email);
        toast.success("Email de redefinição enviado!");
        setFormData({ email: "" });
        setIsResendPasswordMode(false);
      } else if (isSignMode) {
        const user = await login(formData.email, formData.password);
        toast.success(AUTH_MESSAGES.LOGIN_SUCCESS);

        if (user.isAdmin) {
          router.push("/dashboard");
        } else if (callbackUrl) {
          router.push(callbackUrl);
        } else {
          router.push("/");
        }
      } else {
        const user = await register(formData.email, formData.password, formData.name);
        toast.success(AUTH_MESSAGES.REGISTER_SUCCESS);
        setIsSignMode(true);
        setFormData({ email: "", password: "", name: "" });
      }
    } catch (error) {
      console.error("Erro no formulário:", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginWithGoogle = async () => {
    setLoading(true);

    try {
      const user = await loginWithGoogle();
      toast.success(AUTH_MESSAGES.LOGIN_SUCCESS);

      if (user.isAdmin) {
        router.push("/dashboard");
      } else if (callbackUrl) {
        router.push(callbackUrl);
      } else {
        router.push("/");
      }
    } catch (error) {
      console.error("Erro no login com Google:", error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-center gap-2">
        <Link href="/">
          <h1 className="text-xl font-bold">DigiBill</h1>
        </Link>
        <h2 className="text-lg font-semibold">
          {isResendPasswordMode ? "Redefinir Senha" : "Bem-vindo ao DigiBill"}
        </h2>
        {!isResendPasswordMode && (
          <span className="">
            Ainda não tem conta? <span className="hover:underline cursor-pointer" onClick={() => setIsSignMode(!isSignMode)}>{isSignMode ? "Cadastrar" : "Login"}</span>
          </span>
        )}
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {!isResendPasswordMode && !isSignMode && (
          <div className="grid gap-2">
            <Label htmlFor="name">Nome</Label>
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Seu nome"
              value={formData.name || ""}
              onChange={handleInputChange}
              required
            />
          </div>
        )}

        <div className="grid gap-2">
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="usuario@gmail.com"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>

        {!isResendPasswordMode && (
          <>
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
                  name="password"
                  type={showPassword ? "text" : "password"}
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
          </>
        )}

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

export const LoginForm = () => {
  return (
    <Suspense fallback={
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <h1 className="text-xl font-bold">DigiBill</h1>
          <h2 className="text-lg font-semibold">Carregando...</h2>
        </div>
      </div>
    }>
      <LoginFormContent />
    </Suspense>
  );
};
