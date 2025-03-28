import { db } from "./firebase";
import { collection, getDocs } from "firebase/firestore";

export const getAllProducts = async () => {
  try {
    const productsCollection = collection(db, "products");
    const querySnapshot = await getDocs(productsCollection);

    return querySnapshot;

  } catch (error) {
    return error;
  }
};