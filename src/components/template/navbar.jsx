import { NavLink } from "./navlink";
import { IconSearch } from "@tabler/icons-react";
import { IconUser } from "@tabler/icons-react";

export function Navbar() {
  return (
    <div className="flex justify-between items-center py-4 max-w-[1000px] mx-auto">
      <div>
        <h1 className="text-2xl font-bold"><span className="text-orange-500">D</span>igiBill</h1>
      </div>

      <div className="flex justify-between gap-10">
        <NavLink href="" text="Inicio" />
        <NavLink href="" text="Loja" />
        <NavLink href="" text="Sobre Nós" />
        <NavLink href="" text="Contactos" />
      </div>

      <div className="flex justify-between items-center gap-3">
        <IconSearch stroke={1} size={20} className="cursor-pointer" />
        <IconUser stroke={1} size={20} className="cursor-pointer" />
        <span className="cursor-pointer">Perfil</span>
      </div>
    </div>
  );
}
