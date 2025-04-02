"use client";
import { GalleryVerticalEnd, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import {
  login,
  loginWithGoogle,
  register,
  resendPassword,
} from "@/service/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/service/firebase";
import { useRouter } from "next/navigation";
import {
  IconArrowNarrowLeft,
  IconBrandBebo,
  IconEye,
  IconEyeOff,
} from "@tabler/icons-react";
import Link from "next/link";

export function LoginForm({ className, ...props }) {
  const [isSignMode, setIsSignMode] = useState(true);
  const [isResendPasswordMode, setIsResendPasswordMode] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (isResendPasswordMode) {
      try {
        await resendPassword(formData.email);
        toast.success("Email de redefinição enviado!");
        setFormData({ email: "" });
      } catch (error) {
        toast.error(error.message || error.toString());
      } finally {
        setLoading(false);
      }
      return;
    }
    if (isSignMode) {
      try {
        await login(formData.email, formData.password);

        router.push("/");
        setFormData({ email: "", password: "" });
      } catch (error) {
        toast.error(error.message || error.toString());
      } finally {
        setLoading(false);
      }
    } else {
      try {
        const user = await register(formData.email, formData.password);

        if (user) {
          await setDoc(doc(db, "users", user.uid), {
            email: user.email,
            isAdmin: false,
            createdAt: new Date(),
          });
        }
        toast.success("Usuário registrado com sucesso");
        setFormData({ email: "", password: "" });
      } catch (error) {
        toast.error(error.message || error.toString());
      } finally {
        setLoading(false);
      }
    }
  };

  const handleLoginWhithGoogle = async () => {
    try {
      await loginWithGoogle();
      router.push("/");
    } catch (error) {
      toast.error(error.message || error.toString());
    }
  };

  const togglePasswordVisibility = (e) => {
    e.preventDefault();
    setShowPassword(!showPassword);
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md">
            <Link href="/">
              <IconBrandBebo stroke={2} className="size-6" />
            </Link>
          </div>
          <span className="sr-only">Acme Inc.</span>

          <h1 className="text-xl font-bold">
            {isResendPasswordMode
              ? "Redefinir Senha"
              : "Bem vindo ao DigiBill."}
          </h1>
          {!isResendPasswordMode && (
            <button
              className="text-center text-sm"
              onClick={() => setIsSignMode(!isSignMode)}
            >
              {isSignMode ? "Não tem uma conta? " : "Já tem uma conta? "}
              <a
                href="#"
                className="hover:underline font-medium underline-offset-4"
              >
                {isSignMode ? "Cadastrar" : "Login"}
              </a>
            </button>
          )}
        </div>
        <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="usuario@gmail.com"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              style={{
                outline: "none",
                boxShadow: "none",
                WebkitAppearance: "none",
              }}
            />
          </div>
          {!isResendPasswordMode && (
            <div className="grid gap-2">
              <div className="flex justify-between">
                <Label htmlFor="password">Senha</Label>
                {isSignMode && (
                  <Label
                    htmlFor="resendPassword"
                    className="hover:underline cursor-pointer"
                    onClick={() => setIsResendPasswordMode(true)}
                  >
                    Redefinir senha
                  </Label>
                )}
              </div>
              <div className="flex gap-2">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="******"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  style={{
                    outline: "none",
                    boxShadow: "none",
                    WebkitAppearance: "none",
                  }}
                />
                <button
                  onClick={togglePasswordVisibility}
                  className="cursor-pointer"
                >
                  {showPassword ? (
                    <IconEye stroke={1} />
                  ) : (
                    <IconEyeOff stroke={1} />
                  )}
                </button>
              </div>
            </div>
          )}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Processando
              </>
            ) : isResendPasswordMode ? (
              "Enviar link de redefinição"
            ) : isSignMode ? (
              "Entrar"
            ) : (
              "Cadastrar"
            )}
          </Button>
        </form>
        {!isResendPasswordMode && (
          <>
            {isSignMode && (
              <>
                <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
                  <span className="relative z-10 bg-background px-2 text-muted-foreground">
                    Ou
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-1">
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleLoginWhithGoogle}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path
                        d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                        fill="currentColor"
                      />
                    </svg>
                    Continuar com o Google
                  </Button>
                </div>
              </>
            )}
          </>
        )}

        {isResendPasswordMode && (
          <div className="flex justify-center items-center">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsResendPasswordMode(false)}
            >
              <IconArrowNarrowLeft stroke={1} />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
