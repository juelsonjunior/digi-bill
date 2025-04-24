"use client";

import { useState, useEffect } from "react";
import { auth } from "@/service/firebase";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/service/firebase";

export function useAuthUser() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (user) => {
      if (user) {
        try {
          // Consulta o Firestore para verificar se o usuário é admin
          const userRef = doc(db, "users", user.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            const userData = userSnap.data();
            setUser({
              uid: user.uid,
              email: user.email,
              name: user.displayName || "Usuário",
              photoURL: user.photoURL || null,
              isAdmin: userData.isAdmin || false, // Verifica diretamente no Firestore
            });
          } else {
            console.error("Usuário não encontrado no Firestore.");
            setUser(null);
          }
        } catch (error) {
          console.error("Erro ao consultar o Firestore:", error);
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateUser = (userData) => {
    setUser(userData);
    setLoading(false);
  };

  return { user, loading, updateUser };
}
