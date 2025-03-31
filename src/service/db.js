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
  setDoc,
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
    console.log("Error getAllProducts: ",error);
    throw new Error("Erro ao listar todos produtos");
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
    console.log("Error getProductById: ",error);
    throw new Error("Erro ao listar produto por id");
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
    console.log("Error searchProduct:",error);
    throw new Error("Erro ao pesquisar produto");
  }
};

export const registerUser = async (idUser, userData) => {
  try {
    const userRef = doc(db, "users", idUser);
    const userSnap = await getDoc(userRef);

    if (userSnap.exists()) {
      return { success: false, message: "Usuário já cadastrado!" };
    }

    const userRegisted = await setDoc(doc(db, "users", idUser), {
      email: userData.email,
      createdAt: new Date(),
    });
    return userRegisted;
  } catch (error) {
    console.log("Error registerUser: ",error);
    throw new Error("Erro ao registrar usuário");
  }
};
