"use client";

import { createContext, useEffect, useState } from "react";
import { useAuthUser } from "@/hooks/useAuthUser";
import { db } from "@/service/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { toast } from "sonner";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [productList, setProductList] = useState([]);
  const { user } = useAuthUser();

  useEffect(() => {
    const loadProductCartFb = async () => {
      if (!user) {
        setProductList([]);
        return;
      }

      const cartRef = doc(db, "cart", user.uid);
      const cartSnap = await getDoc(cartRef);

      if (cartSnap.exists()) {
        const products = cartSnap.data().products || [];
        setProductList(
          products.map((product) => ({
            ...product,
            subtotal: (product.price || 0) * (product.quantity || 0),
          }))
        );
      } else {
        setProductList([]);
      }
    };

    loadProductCartFb();
  }, [user]);

  const saveProductInFb = async (updatedCart) => {
    if (!user || !Array.isArray(updatedCart)) return;

    const cleanCart = updatedCart.map((product) =>
      Object.fromEntries(Object.entries(product).filter(([_, v]) => v !== undefined))
    );

    await setDoc(doc(db, "cart", user.uid), { products: cleanCart }, { merge: true });
  };

  const addProductCart = (productData) => {
    if (!user) return toast.error("Faça login");
    if (!productData?.title || !productData?.price) {
      console.error("Erro: Dados do produto inválidos", productData);
      return;
    }

    setProductList((prevList = []) => {
      const existingProduct = prevList.find((p) => p.title === productData.title);
      let newList;

      if (existingProduct) {
        toast.success("Foi adicionado mais uma unidade ao produto");
        newList = prevList.map((p) =>
          p.title === productData.title
            ? { ...p, quantity: p.quantity + 1, subtotal: (p.price || 0) * (p.quantity + 1) }
            : p
        );
      } else {
        toast.success("Produto adicionado ao carrinho");
        newList = [...prevList, { ...productData, quantity: 1, subtotal: productData.price }];
      }

      saveProductInFb(newList);
      return newList;
    });
  };

  const upQuantityProduct = (productTitle, status) => {
    setProductList((prevList) => {
      const updatedList = prevList
        .map((product) => {
          if (product.title === productTitle) {
            const newQuantity = status === "increment" ? product.quantity + 1 : product.quantity - 1;
            return { ...product, quantity: newQuantity, subtotal: (product.price || 0) * newQuantity };
          }
          return product;
        })
        .filter((product) => product.quantity > 0);
      saveProductInFb(updatedList);
      return updatedList;
    });
  };

  const delProductCart = (idProduct) => {
    setProductList((prevList) => {
      const updatedList = prevList.filter((product) => product.id !== idProduct);
      saveProductInFb(updatedList);
      return updatedList;
    });
  };

  const calcProductCart = () => {
    return productList.reduce((acc, product) => acc + (product.subtotal || 0), 0);
  };

  return (
    <CartContext.Provider value={{ addProductCart, upQuantityProduct, delProductCart, productList, calcProductCart }}>
      {children}
    </CartContext.Provider>
  );
};
