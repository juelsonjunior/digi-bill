import { db } from "./firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";

export const getAllProducts = async (qtdProducts) => {
  try {
    const productsCollection = collection(db, "products");
    const q = query(productsCollection, orderBy("title", "desc"), limit(qtdProducts))
    const querySnapshot = await getDocs(q);

    return querySnapshot;

  } catch (error) {
    return error;
  }
};