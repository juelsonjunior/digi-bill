import { db } from "./firebase";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  where,
  doc,
  getDoc,
} from "firebase/firestore";

export const getAllProducts = async (qtdProducts) => {
  try {
    let q;
    const productCollection = collection(db, "products");
    if (qtdProducts) {
      q = query(
        productCollection,
        orderBy("title", "desc"),
        limit(qtdProducts)
      );
    } else {
      q = query(productCollection, orderBy("title", "desc"));
    }

    const querySnapshot = await getDocs(q);

    const productsList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return productsList;
  } catch (error) {
    return error;
  }
};

export const getProductById = async (idProducts) => {
  try {
    const productRef = doc(db, "products", idProducts);
    const querySnapshot = await getDoc(productRef);

    if (!querySnapshot.exists()) {
      return null;
    }

    return { id: querySnapshot.id, ...querySnapshot.data() };
  } catch (error) {
    return error;
  }
};

export const searchProducts = async (searcParams) => {
  try {
    const productCollection = collection(db, "products");

    const q = query(
      productCollection,
      where("title", ">=", searcParams),
      where("title", "<=", searcParams + "\uf8ff")
    );

    const querySnapshot = await getDocs(q);

    const resultSearch = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return resultSearch;
  } catch (error) {
    return error;
  }
};
