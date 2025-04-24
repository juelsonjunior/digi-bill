import Fuse from "fuse.js";
import { db } from "./firebase";
import {
  collection,
  getDocs,
  query,
  orderBy,
  limit,
  doc,
  getDoc,
  setDoc,
  startAfter,
} from "firebase/firestore";

export const getAllProducts = async (qtdProducts = 5, lastDoc = null) => {
  try {
    const productCollection = collection(db, "products");
    let q = query(
      productCollection,
      orderBy("title", "desc"),
      limit(qtdProducts)
    );

    if (lastDoc) {
      q = query(
        productCollection,
        orderBy("title", "desc"),
        startAfter(lastDoc),
        limit(qtdProducts)
      );
    }

    const querySnapshot = await getDocs(q);

    const productsList = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    const lastVisible = querySnapshot.docs[querySnapshot.docs.length - 1];
    return {
      products: productsList,
      lastDoc: lastVisible,
    };
  } catch (error) {
    console.log("Error getAllProducts: ", error);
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
    console.log("Error getProductById: ", error);
    throw new Error("Erro ao listar produto por id");
  }
};

export const searchProducts = async (searchParams) => {
  try {
    const productCollection = collection(db, "products");

    const q = query(productCollection);

    const querySnapshot = await getDocs(q);

    const products = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Configuração do Fuse.js
    const fuse = new Fuse(products, {
      keys: ["title"], // Campos a serem pesquisados
      threshold: 0.3,
    });

    // Realiza a busca
    const results = fuse.search(searchParams);


    return results.map((result) => result.item);
  } catch (error) {
    console.log("Error searchProduct:", error);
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
    console.log("Error registerUser: ", error);
    throw new Error("Erro ao registrar usuário");
  }
};
