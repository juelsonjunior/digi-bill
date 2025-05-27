"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { doc, onSnapshot } from "firebase/firestore";
import { auth, db } from "@/service/firebase";
import { AUTH_ERRORS } from "@/constants/auth";

export const useAuthUser = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  const updateUserState = (userData) => {
    //console.log("Dados do usuário recebidos:", userData); // Debug

    if (!userData) {
      setUser(null);
      // Só redireciona para o login se estiver tentando acessar área protegida
      if (pathname.startsWith("/dashboard") || pathname === "/checkout") {
        const currentPath = pathname + (searchParams.toString() ? `?${searchParams.toString()}` : "");
        router.push(`/login?callbackUrl=${encodeURIComponent(currentPath)}`);
      }
      return;
    }

    const isAdmin = userData.isAdmin || false;
    const userWithToken = {
      ...userData,
      isAdmin,
      token: userData.token || auth.currentUser?.accessToken // Garantir que o token está presente
    };

    //console.log("Usuário atualizado:", userWithToken); // Debug
    setUser(userWithToken);

    // Redirecionamento baseado em permissões apenas se não estiver na página de login
    if (pathname !== "/login") {
      if (isAdmin) {
        // Se for admin e estiver tentando acessar área não admin, redireciona para dashboard
        if (!pathname.startsWith("/dashboard")) {
          router.push("/dashboard");
        }
      } else {
        // Se não for admin e estiver tentando acessar área admin, redireciona para home
        if (pathname.startsWith("/dashboard")) {
          router.push("/");
        }
      }
    }
  };

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      //console.log("Estado de autenticação alterado:", user); // Debug

      if (!user) {
        updateUserState(null);
        setLoading(false);
        return;
      }

      try {
        const userRef = doc(db, "users", user.uid);
        const unsubscribeUser = onSnapshot(userRef, (doc) => {
          if (doc.exists()) {
            const userData = { ...user, ...doc.data() };
            console.log("Dados do Firestore:", userData); // Debug
            updateUserState(userData);
          } else {
            updateUserState(null);
          }
          setLoading(false);
        });

        return () => unsubscribeUser();
      } catch (error) {
        console.error("Erro ao buscar dados do usuário:", error);
        updateUserState(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, [pathname, searchParams]);

  const updateUser = (newUserData) => {
    setUser(newUserData);
  };

  return { user, loading, updateUser };
};
