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

  // Carregar produtos do carrinho do Firebase
  useEffect(() => {
    const loadProductCartFb = async () => {
      if (!user) {
        setProductList([]);
        return;
      }

      try {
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
      } catch (error) {
        console.error("Erro ao carregar o carrinho do Firebase:", error);
        toast.error("Erro ao carregar o carrinho.");
      }
    };

    loadProductCartFb();
  }, [user]);

  // Salvar produtos no Firebase
  const saveProductInFb = async (updatedCart) => {
    if (!user || !Array.isArray(updatedCart)) return;

    try {
      const cleanCart = updatedCart.map((product) =>
        Object.fromEntries(Object.entries(product).filter(([_, v]) => v !== undefined))
      );

      await setDoc(doc(db, "cart", user.uid), { products: cleanCart }, { merge: true });
    } catch (error) {
      console.error("Erro ao salvar o carrinho no Firebase:", error);
      toast.error("Erro ao salvar o carrinho.");
    }
  };

  // Adicionar produto ao carrinho
  const addProductCart = (productData) => {
    if (!user) {
      toast.error("Faça login para adicionar produtos ao carrinho.");
      return;
    }

    if (!productData?.title || !productData?.price) {
      console.error("Erro: Dados do produto inválidos", productData);
      toast.error("Dados do produto inválidos. Verifique as informações.");
      return;
    }

    setProductList((prevList = []) => {
      const existingProduct = prevList.find((p) => p.title === productData.title);
      let newList;

      if (existingProduct) {
        newList = prevList.map((p) =>
          p.title === productData.title
            ? { ...p, quantity: p.quantity + 1, subtotal: (p.price || 0) * (p.quantity + 1) }
            : p
        );
        toast.success("Foi adicionada mais uma unidade ao produto.");
      } else {
        newList = [...prevList, { ...productData, quantity: 1, subtotal: productData.price }];
        toast.success("Produto adicionado ao carrinho.");
      }

      saveProductInFb(newList);
      return newList;
    });
  };

  // Atualizar quantidade do produto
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
        .filter((product) => product.quantity > 0); // Remove produtos com quantidade 0
      saveProductInFb(updatedList);
      return updatedList;
    });
  };

  // Remover produto do carrinho
  const delProductCart = (idProduct) => {
    setProductList((prevList) => {
      const updatedList = prevList.filter((product) => product.id !== idProduct);
      saveProductInFb(updatedList);
      return updatedList;
    });
  };

  // Calcular total do carrinho
  const calcProductCart = () => {
    return productList.reduce((acc, product) => acc + (product.subtotal || 0), 0);
  };

  // Limpar carrinho
  const clearCart = async () => {
    if (!user) return;

    try {
      await setDoc(doc(db, "cart", user.uid), { products: [] });
      setProductList([]);
      //toast.success("Carrinho limpo com sucesso!");
    } catch (error) {
      console.error("Erro ao limpar o carrinho:", error);
      toast.error("Erro ao limpar o carrinho.");
    }
  };

  return (
    <CartContext.Provider
      value={{
        addProductCart,
        upQuantityProduct,
        delProductCart,
        productList,
        calcProductCart,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
