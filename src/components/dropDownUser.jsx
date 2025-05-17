"use client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import {
  IconLogout,
  IconSettings,
  IconShoppingBag,
  IconShoppingCart,
} from "@tabler/icons-react";
import { useAuthUser } from "@/hooks/useAuthUser";
import { logout } from "@/service/auth";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { ProfileUser } from "./profile";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/service/firebase";

export function DropDownUser() {
  const { user, updateUser } = useAuthUser();
  const [loading, setLoading] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const fetchUserData = async () => {
    if (user?.uid) {
      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          const userData = userSnap.data();
          updateUser({ ...user, ...userData }); // Atualiza o estado global
        }
      } catch (error) {
        console.error("Erro ao buscar dados do usuário:", error);
      }
    }
  };

  const handleCloseProfile = () => {
    setShowProfile(false);
    fetchUserData(); // Revalida os dados ao fechar o modal
  };

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout(); // Chama a função de logout importada
      toast.success("Você saiu com sucesso!");
    } catch (error) {
      console.error("Erro ao sair:", error);
      toast.error("Erro ao sair. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="cursor-pointer">
              <AvatarImage
                src="https://github.com/shadcn.png"
              />
              <AvatarFallback></AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            <DropdownMenuLabel className="flex items-center gap-3">
              <Avatar className="cursor-pointer">
                <AvatarImage
                  src="https://github.com/shadcn.png"
                />
                <AvatarFallback></AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-xs font-bold">{user?.name || ""}</span>
                <span className="text-xs">
                  {user?.email || "Email usuário"}
                </span>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              <DropdownMenuItem
                className="cursor-pointer"
                onClick={() => setShowProfile(true)}
              >
                <IconSettings stroke={1} />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <IconShoppingBag stroke={1} />
                <Link href="/orders">
                <span>Pedidos</span>
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer">
                <IconShoppingCart stroke={1} />
                <Link href="/cart">
                  <span>Carrinho</span>
                </Link>
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              className="cursor-pointer"
              onClick={() => handleLogout()}
            >
              <IconLogout stroke={1} />
              <span disabled={loading} className="flex">
                {loading ? (
                  <>
                    <Loader2 className="animate-spin" />
                    Processando
                  </>
                ) : (
                  "Sair"
                )}
              </span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      {showProfile && <ProfileUser onClose={handleCloseProfile} />}
    </>
  );
}
