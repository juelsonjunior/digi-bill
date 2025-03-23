import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/config/firebaseConfig";

export async function signUp(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    return {
      success: true,
      message: `Usuário criado com sucesso: ${userCredential.user.email}`,
    };
  } catch (error) {
    return { success: false, message: error.code };
  }
}

export async function SignIn(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    return {
      success: true,
      message: `Login bem-sucedido: ${userCredential.user.email}`,
    };
  } catch (error) {
    return { success: false, message: error.code };
  }
}

export async function SignInWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    const userCredential = await signInWithPopup(auth, provider);

    return {
      success: true,
      message: `Login com Google bem-sucedido: ${userCredential.user.email}`,
    };
  } catch (error) {
    return { success: false, message: error.code };
  }
}

async function LogoutSystem() {
  try {
    await signOut(auth);
    setUser(null);
    return { success: true, message: "Logout bem-sucedido." };
  } catch (error) {
    return { success: false, message: error.code };
  }
}
