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

export const getAllProducts = async (qtdProducts = 5, lastDoc = null, category = null) => {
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

    // Se não houver termo de busca, retorna os 5 produtos mais recentes
    if (!searchParams.trim()) {
      return products.slice(0, 5);
    }

    // Normaliza o termo de busca
    const normalizedSearch = searchParams.toLowerCase().trim();

    // Busca exata primeiro
    const exactMatches = products.filter(product => {
      const title = (product.title || '').toLowerCase();
      const name = (product.name || '').toLowerCase();
      return title === normalizedSearch || name === normalizedSearch;
    });

    // Busca parcial
    const partialMatches = products.filter(product => {
      const title = (product.title || '').toLowerCase();
      const name = (product.name || '').toLowerCase();
      
      // Verifica se o termo de busca está contido no título ou nome
      const containsSearch = title.includes(normalizedSearch) || name.includes(normalizedSearch);
      
      // Verifica se as palavras do termo de busca estão presentes
      const searchWords = normalizedSearch.split(' ');
      const hasAllWords = searchWords.every(word => 
        title.includes(word) || name.includes(word)
      );

      return containsSearch || hasAllWords;
    });

    // Remove duplicatas e combina os resultados
    const allMatches = [...exactMatches, ...partialMatches];
    const uniqueMatches = Array.from(new Map(allMatches.map(item => [item.id, item])).values());

    // Ordena os resultados por relevância
    return uniqueMatches.sort((a, b) => {
      const aTitle = (a.title || '').toLowerCase();
      const bTitle = (b.title || '').toLowerCase();
      
      // Prioriza resultados que começam com o termo de busca
      const aStartsWith = aTitle.startsWith(normalizedSearch);
      const bStartsWith = bTitle.startsWith(normalizedSearch);
      
      if (aStartsWith && !bStartsWith) return -1;
      if (!aStartsWith && bStartsWith) return 1;
      
      // Depois prioriza resultados que contêm o termo de busca
      const aContains = aTitle.includes(normalizedSearch);
      const bContains = bTitle.includes(normalizedSearch);
      
      if (aContains && !bContains) return -1;
      if (!aContains && bContains) return 1;
      
      // Por fim, ordena alfabeticamente
      return aTitle.localeCompare(bTitle);
    });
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
