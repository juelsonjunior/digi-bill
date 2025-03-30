import { setDoc } from "firebase/firestore";
import { db } from "./firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export const login = (email, passowrd) => {};

export const register = async (email, password) => {
  try {
    const credencialUser = createUserWithEmailAndPassword(db, email, password);
    return credencialUser.user;
  } catch (error) {
    return error;
  }
};

export const logout = () => {};
