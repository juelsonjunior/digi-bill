"use client";
import { auth, db } from "@/service/firebase";
import { doc, getDoc } from "firebase/firestore";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function useAuthUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (!user) {
        setUser(null);
        return;
      }
      try {
        const userRef = doc(db, "users", user.uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
          setUser(userSnap.data());
          console.log("Dados do usuario logado:", userSnap.data());
        } else {
          toast("Usuario não logado");
        }
        
      } catch (error) {
        toast("Erro ao buscar usuário");
      }
    });

    return () => unsubscribe();
  }, []);

  return { user };
}
