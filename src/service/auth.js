import { getDoc } from "firebase/firestore";
import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

export const login = async (email, passowrd) => {
  try {
    const credencialUser = await signInWithEmailAndPassword(
      auth,
      email,
      passowrd
    );
    return credencialUser.user;
  } catch (error) {
    console.log("Erro login", error);
    throw new Error("Erro ao logar usuário.");
  }
};

export const register = async (email, password) => {
  try {
    const credencialUser = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    return credencialUser.user;
  } catch (error) {
    console.log("Erro register", error);
    throw new Error("Erro ao registrar usuário.");
  }
};

export const isUserAdmin = async () => {
  try {
    const user = auth.currentUser;
    if (user) {
      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        return userDoc.data()?.idAdmin || false;
      }
      return false;
    }
  } catch (error) {
    console.log("Erro isUserOn", error);
    throw new Error("Erro ao verificar admin.");
  }
};

export const resendPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.log("Erro resendPassword", error);
    throw new Error("Erro ao redefinir a senha.");
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.log("Erro logou", error);
    throw new Error("Erro ao deslogar usuário.");
  }
};
