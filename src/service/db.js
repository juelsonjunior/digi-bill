import { db } from "./firebase";
import { collection, getDocs, query, orderBy, limit } from "firebase/firestore";

export const getAllProducts = async (qtdProducts) => {
  try {
    let q;
    const productsCollection = collection(db, "products");
    if (qtdProducts) {
       q = query(
        productsCollection,
        orderBy("title", "desc"),
        limit(qtdProducts)
      );
    } else {
       q = query(productsCollection, orderBy("title", "desc"));
    }

    const querySnapshot = await getDocs(q);

    return querySnapshot;
  } catch (error) {
    return error;
  }
};
