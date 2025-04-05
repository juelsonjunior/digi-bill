"use client";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { getAllProducts } from "@/service/db";

export function useProducts({ qtdProducts = 5 }) {
  const [products, setproducts] = useState([]);
  const [loading, setloading] = useState(true);
  const [lastDocStack, setLastDocStack] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const [hasNext, setHasNext] = useState(true);

  const fetchProducts = async (pageIndex = 0) => {
    setloading(true);
    try {
      const lastDoc = pageIndex === 0 ? null : lastDocStack[pageIndex - 1];
      const res = await getAllProducts(qtdProducts, lastDoc);

      setproducts(res.products);
      setHasNext(res.products.length === qtdProducts ? !!res.lastDoc : false);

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
  }, [currentPage, qtdProducts]);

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
  };
}
