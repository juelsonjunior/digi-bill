"use client";
import { getProductById } from "@/service/db";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function useProducById({ idProduct = null }) {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!idProduct) return;

    const fetchProductById = async () => {
      setLoading(true);
      try {
        const product = await getProductById(idProduct);
        setProductData(product);
      } catch (error) {
        toast.error(error.message || "Erro ao buscar produto por ID");
      } finally {
        setLoading(false);
      }
    };
    fetchProductById();
  }, [idProduct]);
  return { loading, productData };
}
