"use client";
import { useState } from "react";
import { IconMenu2, IconUser, IconX } from "@tabler/icons-react";
import { NavLink } from "./navlink";
import { ToggleTheme } from "../theme/toggle-theme";
import { Button } from "@/components/ui/button";
import { SearchBar } from "../search";
import { useAuthUser } from "@/hooks/useAuthUser";
import { DropDownUser } from "../dropDownUser";
import Link from "next/link";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuthUser();

  return (
    <div className="fixed top-0 left-0 z-50 bg-white dark:bg-black h-16 w-full">
      {/* NAVBAR DESKTOP */}
      <div className="flex justify-between items-center py-4 max-w-[1000px] mx-auto relative z-50">
        {/* LOGO */}
        <Link href="/">
          <h1 className="text-2xl font-bold cursor-pointer">
            <span className="text-orange-500">D</span>igiBill
          </h1>
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex justify-between gap-10">
          <NavLink href="/" text="Inicio" />
          <NavLink href="/product" text="Loja" />
          <NavLink href="/about" text="Sobre Nós" />
          <NavLink href="/contact" text="Contactos" />
        </div>

        {/* ÍCONES DIREITA (Desktop) */}
        <div className="hidden md:flex justify-between items-center gap-3">
          <div className="flex items-center gap-2 cursor-pointer">
            <SearchBar />
          </div>

          {!user ? (
            <Link href="/login">
              <button className="flex items-center gap-2 cursor-pointer">
                <IconUser stroke={1} size={20} />
                <span className="text-sm">Login</span>
              </button>
            </Link>
          ) : (
            <DropDownUser />
          )}

          <ToggleTheme />
        </div>

        {/* BOTÃO MENU HAMBÚRGUER */}
        <div
          className="md:hidden absolute top-5 right-6 z-[110] cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? (
            <Button variant="outline" className="cursor-pointer">
              <IconX size={30} />
            </Button>
          ) : (
            <Button variant="outline" className="cursor-pointer">
              <IconMenu2 size={30} />
            </Button>
          )}
        </div>
      </div>

      {/* MENU MOBILE */}
      <div
        className={`fixed bg-black inset-0 bg-opacity-90 flex flex-col items-center justify-center gap-8 text-white text-lg transition-all duration-300 md:hidden ${
          menuOpen
            ? "opacity-100 visible z-[100]"
            : "opacity-0 invisible z-[-1]"
        }`}
      >
        {/* Logo e Botão de Fechar */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <Link href="/">
            <h1 className="text-2xl font-bold cursor-pointer">
              <span className="text-orange-500">D</span>igiBill
            </h1>
          </Link>
        </div>

        <button
          className="absolute top-4 right-4 text-white cursor-pointer"
          onClick={() => setMenuOpen(false)}
        >
          <IconX size={30} />
        </button>

        {/* Opções do Menu */}
        <NavLink href="/" text="Inicio" />
        <NavLink href="/all-products" text="Loja" />
        <NavLink href="/about" text="Sobre Nós" />
        <NavLink href="/contact" text="Contactos" />

        {/* ÍCONES NO MENU MOBILE */}
        <div className="flex flex-col items-center justify-center gap-4 mt-6">
          <SearchBar />

          <Link href="/login">
            <button className="flex items-center gap-2 cursor-pointer">
              <IconUser stroke={1} size={20} />
              <span className="text-sm">Login</span>
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
