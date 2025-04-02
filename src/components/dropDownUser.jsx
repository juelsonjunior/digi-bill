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
  IconSettingsFilled,
  IconShoppingCartFilled,
} from "@tabler/icons-react";
import { useAuthUser } from "@/hooks/useAuthUser";
import { logout } from "@/service/auth";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

export function DropDownUser() {
  const { user } = useAuthUser();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
    } catch (error) {
      toast.error(error.message || error.toString());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Avatar className="cursor-pointer">
            <AvatarImage
              src={user?.photoURL ?? "https://github.com/shadcn.png"}
            />
            <AvatarFallback></AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          <DropdownMenuLabel className="flex items-center gap-3">
            <Avatar className="cursor-pointer">
              <AvatarImage
                src={user?.photoURL ?? "https://github.com/shadcn.png"}
              />
              <AvatarFallback></AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
              <span className="text-xs font-bold">
                {user?.name || "Nome do usuário"}
              </span>
              <span className="text-xs">{user?.email || "Email usuário"}</span>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem className="cursor-pointer">
              <IconSettingsFilled />
              <span>Perfil</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="cursor-pointer">
              <IconShoppingCartFilled />
              <Link href="/cart">
                <span>Carrinho</span>
              </Link>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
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
  );
}
