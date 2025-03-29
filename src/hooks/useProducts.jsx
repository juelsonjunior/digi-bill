"use client";
import { toast } from "sonner";
import { useEffect, useRef, useState } from "react";
import { getAllProducts } from "@/service/db";

export function useProducts({ qtdProducts }) {
  const [products, setproducts] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let querySnapShot;
        
        if (qtdProducts) {
          querySnapShot = await getAllProducts();
        }
        querySnapShot = await getAllProducts(qtdProducts);
        
        if (querySnapShot instanceof Error) {
          toast(querySnapShot.message || querySnapShot.toString());
        } else {
          const productsList = querySnapShot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setproducts(productsList);
        }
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
