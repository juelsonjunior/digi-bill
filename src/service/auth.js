import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";

export const login = async (email, password) => {
  try {
    const credentialUser = await signInWithEmailAndPassword(auth, email, password);
    const user = credentialUser.user;

    // Verifica se o usuário é admin no Firestore
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      const userData = userSnap.data();
      return { ...user, isAdmin: userData.isAdmin || false }; // Retorna o usuário com a propriedade isAdmin
    } else {
      throw new Error("Usuário não encontrado no banco de dados.");
    }
  } catch (error) {
    console.error("Erro login", error);
    throw new Error("Erro ao logar usuário.");
  }
};

export const loginWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // Verifica se o usuário já existe no Firestore
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      // Cria o documento do usuário no Firestore
      await setDoc(userRef, {
        email: user.email,
        name: user.displayName || "Usuário",
        photoURL: user.photoURL || null,
        isAdmin: false,
        createdAt: new Date(),
      });
    }

    return user; // Retorna o usuário autenticado
  } catch (error) {
    console.error("Erro loginWithGoogle", error);
    throw new Error("Erro ao logar usuário com Google.");
  }
};

export const register = async (email, password) => {
  try {
    const credentialUser = await createUserWithEmailAndPassword(auth, email, password);
    const user = credentialUser.user;

    // Cria o documento do usuário no Firestore
    const userRef = doc(db, "users", user.uid);
    await setDoc(userRef, {
      email: user.email,
      name: user.displayName || "Usuário",
      photoURL: user.photoURL || null,
      isAdmin: false, // Define como não admin por padrão
      createdAt: new Date(),
    });

    return { ...user, isAdmin: false }; // Retorna o usuário com a propriedade isAdmin
  } catch (error) {
    console.error("Erro register", error);
    throw new Error("Erro ao registrar usuário.");
  }
};

export const resendPassword = async (email) => {
  try {
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    console.error("Erro resendPassword", error);
    throw new Error("Erro ao redefinir a senha.");
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Erro logout", error);
    throw new Error("Erro ao deslogar usuário.");
  }
};
