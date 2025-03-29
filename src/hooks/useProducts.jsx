"use client";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import { getAllProducts } from "@/service/db";

export function useProducts({ qtdProducts }) {
  const [products, setproducts] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const productsList = await getAllProducts(qtdProducts);
        setproducts(productsList || []);
        
      } catch (error) {
        toast(error.message || error.toString());
      } finally {
        setloading(false);
      }
    };
    fetchProducts();
  }, [qtdProducts]);

  return { products, loading };
}
