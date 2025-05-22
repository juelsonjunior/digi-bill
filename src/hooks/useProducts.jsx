"use client";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { getAllProducts } from "@/service/db";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/service/firebase";

export function useProducts({ qtdProducts = 5, category = null }) {
  const [products, setproducts] = useState([]);
  const [loading, setloading] = useState(true);
  const [lastDocStack, setLastDocStack] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasNext, setHasNext] = useState(true);
  const [categories, setCategories] = useState([]);

  const fetchCategories = async () => {
    try {
      const categoriesRef = collection(db, "categories");
      const querySnapshot = await getDocs(categoriesRef);
      const categoriesList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setCategories(categoriesList);
    } catch (error) {
      console.error("Erro ao buscar categorias:", error);
      toast.error("Erro ao carregar categorias");
    }
  };

  const fetchProducts = async (pageIndex = 0) => {
    setloading(true);
    try {
      const lastDoc = pageIndex === 0 ? null : lastDocStack[pageIndex - 1];
      const res = await getAllProducts(qtdProducts, lastDoc, category);

      // Filtra os produtos por categoria se uma categoria estiver selecionada
      const filteredProducts = category
        ? res.products.filter(product => product.category === category)
        : res.products;

      setproducts(filteredProducts);
      setHasNext(filteredProducts.length === qtdProducts ? !!res.lastDoc : false);

      setLastDocStack((prev) => {
        const newStack = [...prev];
        if (res.lastDoc && !newStack[pageIndex]) {
          newStack[pageIndex] = res.lastDoc;
        }
        return newStack;
      });
    } catch (error) {
      toast.error(error.message || "Erro ao carregar produtos");
    } finally {
      setloading(false);
    }
  };

  useEffect(() => {
    fetchProducts(currentPage);
    fetchCategories();
  }, [currentPage, qtdProducts, category]);

  const nextPage = () => {
    if (hasNext) setCurrentPage((prev) => prev + 1);
  };

  const prevPage = () => {
    if (currentPage > 0) setCurrentPage((prev) => prev - 1);
  };

  const resetPagination = () => {
    setproducts([]);
    setLastDocStack([]);
    setCurrentPage(0);
    fetchProducts(0);
  };

  return {
    products,
    loading,
    nextPage,
    prevPage,
    currentPage,
    hasNext,
    resetPagination,
    categories,
  };
}
