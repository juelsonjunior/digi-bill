"use client";
import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { IconUser } from "@tabler/icons-react";
import { Button } from "./ui/button";

export function AuthModal() {
  const [isSignMode, setIsSignMode] = useState(true);
  const [formData, setFormData] = useState({ email: "", password: "" });

  useEffect(() => {
    setFormData({ email: "", password: "" });
  }, [isSignMode]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    console.log(formData);
  };
  return (
    <div className="">
      <Dialog>
        <DialogTrigger asChild>
          <button className="flex items-center gap-2 cursor-pointer">
            <IconUser stroke={1} size={20} />
            <span className="text-sm">Conta</span>
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{isSignMode ? "Login" : "Cadastro"}</DialogTitle>
            <DialogDescription>
              {isSignMode
                ? "Faça login, para desfrutar de 100% das funcionalidades do sistema."
                : "Cadstre-se para fazer parte do sistema"}
            </DialogDescription>
          </DialogHeader>
          <form className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="email" className="text-right">
                Email
              </Label>
              <Input
                type="email"
                id="email"
                placeholder="Usuario Teste"
                className="col-span-3 text-xs"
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
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="password" className="text-right">
                Senha
              </Label>
              <Input
                type="password"
                id="password"
                placeholder="usuario@gmail.com"
                className="col-span-3 text-xs"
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
          </form>
          <DialogFooter className="flex items-center justify-center gap-5">
            {isSignMode ? (
              <p>
                Ainda não tem conta?{" "}
                <button
                  className="text-orange-500 cursor-pointer"
                  onClick={() => setIsSignMode(false)}
                >
                  Cadastre-se
                </button>
              </p>
            ) : (
              <p>
                Já tem uma conta?{" "}
                <button
                  className="text-orange-500 cursor-pointer"
                  onClick={() => setIsSignMode(true)}
                >
                  Login
                </button>
              </p>
            )}

            <Button type="submit">{isSignMode ? "Entrar" : "Cadastrar"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
