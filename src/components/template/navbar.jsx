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
    <nav className="fixed top-0 left-0 w-full bg-white dark:bg-black shadow-md z-50">
      <div className="flex items-center justify-between max-w-6xl mx-auto py-4 px-6">
        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold">
          <span className="text-orange-500">D</span>igiBill
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex gap-6">
          <NavLink href="/" text="Início" />
          <NavLink href="/product" text="Loja" />
          <NavLink href="/about" text="Sobre Nós" />
          <NavLink href="/contact" text="Contatos" />
        </div>

        {/* AÇÕES (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <SearchBar />
          {user ? <DropDownUser /> : (
            <Link href="/login" className="flex items-center gap-2">
              <IconUser size={20} />
              <span className="text-sm">Login</span>
            </Link>
          )}
          <ToggleTheme />
        </div>

        {/* BOTÃO MENU HAMBÚRGUER (Mobile) */}
        <div className="md:hidden flex items-center gap-3">
          {user ? <DropDownUser /> : (
            <Link href="/login" className="flex items-center gap-2">
              <IconUser size={20} />
              <span className="text-sm">Login</span>
            </Link>
          )}
          <Button variant="outline" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <IconX size={30} /> : <IconMenu2 size={30} />}
          </Button>
        </div>
      </div>

      {/* MENU MOBILE */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-90 flex flex-col items-center justify-center gap-8 text-white text-lg transition-transform transform md:hidden ${menuOpen ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* Botão Fechar */}
        <button className="absolute top-4 right-4" onClick={() => setMenuOpen(false)}>
          <IconX size={30} />
        </button>

        {/* Links */}
        <NavLink href="/" text="Início" />
        <NavLink href="/product" text="Loja" />
        <NavLink href="/about" text="Sobre Nós" />
        <NavLink href="/contact" text="Contatos" />
      </div>
    </nav>
  );
}
