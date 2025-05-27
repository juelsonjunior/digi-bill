import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
} from "firebase/auth";
import { AUTH_ERRORS, AUTH_VALIDATIONS } from "@/constants/auth";
import { sendWelcomeEmail } from "./emailService";

// Funções auxiliares
const getErrorMessage = (code) => {
  switch (code) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
      return AUTH_ERRORS.INVALID_CREDENTIALS;
    case "auth/user-not-found":
      return AUTH_ERRORS.USER_NOT_FOUND;
    case "auth/email-already-in-use":
      return AUTH_ERRORS.EMAIL_IN_USE;
    case "auth/weak-password":
      return AUTH_ERRORS.WEAK_PASSWORD;
    case "auth/invalid-email":
      return AUTH_ERRORS.INVALID_EMAIL;
    case "auth/network-request-failed":
      return "Erro de conexão. Verifique sua internet e tente novamente.";
    case "auth/too-many-requests":
      return "Muitas tentativas. Tente novamente mais tarde.";
    case "auth/operation-not-allowed":
      return "Operação não permitida. Contate o administrador.";
    case "auth/user-disabled":
      return "Usuário desativado. Contate o administrador.";
    default:
      console.error("Erro de autenticação:", code);
      return AUTH_ERRORS.DEFAULT;
  }
};

const validateEmail = (email) => {
  if (!email) throw new Error(AUTH_ERRORS.INVALID_EMAIL);
  if (!AUTH_VALIDATIONS.EMAIL_REGEX.test(email)) {
    throw new Error(AUTH_ERRORS.INVALID_EMAIL);
  }
};

const validatePassword = (password) => {
  if (!password) throw new Error(AUTH_ERRORS.WEAK_PASSWORD);
  if (password.length < AUTH_VALIDATIONS.MIN_PASSWORD_LENGTH) {
    throw new Error(AUTH_ERRORS.WEAK_PASSWORD);
  }
};

// Funções principais
export const login = async (email, password) => {
  try {
    validateEmail(email);
    validatePassword(password);

    const credentialUser = await signInWithEmailAndPassword(auth, email, password);
    const user = credentialUser.user;

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      throw new Error(AUTH_ERRORS.USER_NOT_FOUND);
    }

    const userData = userSnap.data();
    return { ...user, isAdmin: userData.isAdmin || false };
  } catch (error) {
    throw new Error(getErrorMessage(error.code));
  }
};

export const loginWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email,
        name: user.displayName || "Usuário",
        isAdmin: false,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }

    return user;
  } catch (error) {
    throw new Error(getErrorMessage(error.code));
  }
};

export const register = async (email, password, name, isAdmin = false) => {
  try {
    validateEmail(email);
    validatePassword(password);
    if (!name) throw new Error("O nome é obrigatório");

    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Fazer logout imediatamente após criar o usuário
    await signOut(auth);

    const userDoc = {
      uid: user.uid,
      email: user.email,
      name,
      isAdmin: Boolean(isAdmin),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    };

    await setDoc(doc(db, "users", user.uid), userDoc);

    // Enviar email de boas-vindas
    try {
      await sendWelcomeEmail(email, name);
    } catch (emailError) {
      console.error("Erro ao enviar email de boas-vindas:", emailError);
      // Não interrompe o fluxo de registro se o email falhar
    }

    return userDoc;
  } catch (error) {
    console.error("Erro no registro:", error);
    throw new Error(getErrorMessage(error.code));
  }
};

export const resendPassword = async (email) => {
  try {
    validateEmail(email);
    await sendPasswordResetEmail(auth, email);
  } catch (error) {
    throw new Error(getErrorMessage(error.code));
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    throw new Error(getErrorMessage(error.code));
  }
};
