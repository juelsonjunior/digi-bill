"use client";
import { useState } from "react";
import { IconUser, IconMenu2, IconX } from "@tabler/icons-react";
import { NavLink } from "./navlink";
import { ToggleTheme } from "../theme/toggle-theme";
import { SearchBar } from "../search";
import { Button } from "@/components/ui/button";
import { AuthModal } from "../AuthModal";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="relative w-full">
      {/* NAVBAR PRINCIPAL */}
      <div className="flex justify-between items-center py-4 max-w-[1000px] mx-auto relative z-50">
        {/* LOGO (Sempre visível) */}
        <h1 className="text-2xl font-bold text-black dark:text-white">
          <span className="text-orange-500">D</span>igiBill
        </h1>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex justify-between gap-10">
          <NavLink href="/" text="Inicio" />
          <NavLink href="/product" text="Loja" />
          <NavLink href="/about" text="Sobre Nós" />
          <NavLink href="/contact" text="Contactos" />
        </div>

        {/* ÍCONES DIREITA (Desktop) */}
        <div className="hidden md:flex justify-between items-center gap-6">
          <div className="flex items-center gap-2 cursor-pointer">
            <SearchBar />
          </div>
          <button
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setIsModalOpen(true)}
          >
            <IconUser stroke={1} size={20} />
            <span className="text-sm">Conta</span>
          </button>
          <ToggleTheme />
        </div>

        {/* BOTÃO MENU HAMBÚRGUER*/}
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

      {/* MENU RESPONSIVO */}
      <div
        className={`fixed bg-black inset-0 bg-opacity-90 flex flex-col items-center justify-center gap-8 text-white text-lg transition-all duration-300 md:hidden ${
          menuOpen
            ? "opacity-100 visible z-[100]"
            : "opacity-0 invisible z-[-1]"
        }`}
      >
        {/* Logo e Botão de Fechar (Mantidos no topo) */}
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <h1 className="text-2xl font-bold">
            <span className="text-orange-500">D</span>igiBill
          </h1>
        </div>

        {/* Botão de Fechar no topo direito */}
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
          <Button
            variant="outline"
            className="rounded-full text-xs sm:text-sm px-4 py-2 cursor-pointer transition duration-300 ease-in-out"
            onClick={() => {
              setIsModalOpen(true), setMenuOpen(!menuOpen);
            }}
          >
            <IconUser stroke={1} size={24} />
            <span>Conta</span>
          </Button>
        </div>
      </div>
      <AuthModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
