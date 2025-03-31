"use client";
import { GalleryVerticalEnd, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { login, register } from "@/service/auth";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/service/firebase";
import { useRouter } from "next/navigation";

export function LoginForm({ className, ...props }) {
  const [isSignMode, setIsSignMode] = useState(true);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email.trim() || !formData.password.trim()) {
      toast("Preencha todos os campos antes de continuar!");
      return;
    }
    setLoading(true);
    if (isSignMode) {
      try {
        await login(formData.email, formData.password);

        router.push("/");
        setFormData({ email: "", password: "" });
      } catch (error) {
        toast(error.message || error.toString());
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
        toast("Usuário registrado com sucesso");
        setFormData({ email: "", password: "" });
      } catch (error) {
        toast(error.message || error.toString());
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col items-center gap-2">
          <a href="#" className="flex flex-col items-center gap-2 font-medium">
            <div className="flex h-8 w-8 items-center justify-center rounded-md">
              <GalleryVerticalEnd className="size-6" />
            </div>
            <span className="sr-only">Acme Inc.</span>
          </a>
          <h1 className="text-xl font-bold">Bem vindo ao DigiBill.</h1>
          {isSignMode ? (
            <button
              className="text-center text-sm"
              onClick={() => setIsSignMode(false)}
            >
              Não tem uma conta?{" "}
              <a href="#" className="underline underline-offset-4">
                Cadastrar
              </a>
            </button>
          ) : (
            <button
              className="text-center text-sm"
              onClick={() => setIsSignMode(true)}
            >
              Já tem uma conta?{" "}
              <a href="#" className="underline underline-offset-4">
                Login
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
              required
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
          <div className="grid gap-2">
            <Label htmlFor="password">Senha</Label>
            <Input
              id="password"
              type="password"
              placeholder="******"
              required
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              style={{
                outline: "none",
                boxShadow: "none",
                WebkitAppearance: "none",
              }}
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <>
                <Loader2 className="animate-spin" />
                Processando
              </>
            ) : isSignMode ? (
              "Entrar"
            ) : (
              "Cadastrar"
            )}
          </Button>
        </form>
        {isSignMode ? (
          <>
            <div className="relative text-center text-sm after:absolute after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t after:border-border">
              <span className="relative z-10 bg-background px-2 text-muted-foreground">
                Ou
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-1">
              <Button variant="outline" className="w-full">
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
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
