"use client";
import { getProductById } from "@/service/db";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export function useProducById({ idProduct = {} }) {
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!idProduct) return null;

    const fetchProductById = async () => {
      setLoading(true);
      try {
        const product = await getProductById(idProduct);
        setProductData(product);
        console.log("teste de produto", product);

        console.log("IdProduto use", idProduct);
      } catch (error) {
        toast(error.message || "Erro ao buscar produto por ID");
      } finally {
        setLoading(false);
      }
    };
    fetchProductById();
  }, [idProduct]);
  return { loading, productData };
}
