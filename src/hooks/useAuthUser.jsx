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
    if (!userData) {
      setUser(null);
      if (pathname.startsWith("/dashboard")) {
        router.push("/login");
      }
      return;
    }

    const isAdmin = userData.isAdmin || false;
    setUser({ ...userData, isAdmin });

    // Redirecionamento baseado em permissões
    if (isAdmin) {
      if (!pathname.startsWith("/dashboard")) {
        router.push("/dashboard");
      }
    } else {
      if (pathname.startsWith("/dashboard")) {
        router.push("/");
      }
    }
  };

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        updateUserState(null);
        setLoading(false);
        return;
      }

      try {
        const userRef = doc(db, "users", user.uid);
        const unsubscribeUser = onSnapshot(userRef, (doc) => {
          if (doc.exists()) {
            updateUserState({ ...user, ...doc.data() });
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
  }, [pathname]);

  const updateUser = (newUserData) => {
    setUser(newUserData);
  };

  return { user, loading, updateUser };
};
