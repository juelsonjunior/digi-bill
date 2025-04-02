"use client";
import { useAuthUser } from "@/hooks/useAuthUser";
import { db } from "@/service/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { createContext, use, useEffect, useState } from "react";
import { toast } from "sonner";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [productList, setProductList] = useState([]);
  const { user } = useAuthUser();

  const loadProductCartFb = async () => {
    if (!user) {
      setProductList([]);
      return;
    }

    const cartRef = doc(db, "cart", user.uid);
    const cartSnap = await getDoc(cartRef);

    if (cartSnap.exists() && Array.isArray(cartSnap.data().products)) {
      const products = cartSnap.data().products.map((product) => ({
        ...product,
        subtotal: product.price * product.quantity || 0,
      }));

      setProductList(products);
    } else {
      setProductList([]);
    }
  };

  useEffect(() => {
    loadProductCartFb();
  }, [user]);

  const saveProductInFb = async (updatedCart) => {
    if (!user) return;
    if (!user || !Array.isArray(updatedCart)) return;

    const cleanCart = updatedCart.map(
      (product) =>
        product
          ? Object.fromEntries(
              Object.entries(product).filter(([_, v]) => v !== undefined)
            )
          : {} // Se `product` for `undefined`, retorna um objeto vazio para evitar erro
    );

    const cartRef = doc(db, "cart", user.uid);
    await setDoc(cartRef, { products: cleanCart }, { merge: true });
  };

  const addProductCart = (productData) => {
    if (!user) {
      toast.error("Faça login");
      return;
    }

    if (!productData || !productData.title || !productData.price) {
      console.error("Erro: Dados do produto inválidos", productData);
      toast.error("Erro ao adicionar produto. Tente novamente.");
      return;
    }

    setProductList((prevList = []) => {
      const existProduct = prevList.some(
        (product) => product.title == productData.title
      );

      let newList;

      if (!existProduct) {
        toast.success("Produto adicionado ao carrinho");
        newList = [
          ...prevList,
          { ...productData, quantity: 1, subtotal: productData.price },
        ];
      } else {
        toast.success("Foi adicionado mais uma unidade ao produto");
        newList = prevList.map((product) => {
          product.title === productData.title
            ? {
                ...product,
                quantity: product.quantity + 1,
                subtotal: (product.price || 0) * (product.quantity + 1),
              }
            : product;
        });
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
            let newQuantity =
              status == "increment"
                ? product.quantity + 1
                : product.quantity - 1;

            return {
              ...product,
              quantity: newQuantity,
              subtotal: (product.price || 0) * newQuantity,
            };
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
      const updatedList = prevList.filter((product) => product.id != idProduct);
      saveProductInFb(updatedList);
      return updatedList;
    });
  };

  const calcProductCart = () => {
    if (!Array.isArray(productList) || productList.length === 0) return 0;

    return productList
      .filter((product) => product && product.subtotal !== undefined)
      .reduce((acumulator, product) => acumulator + (product.subtotal || 0), 0);
  };
  return (
    <CartContext.Provider
      value={{
        addProductCart,
        upQuantityProduct,
        delProductCart,
        productList,
        calcProductCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
