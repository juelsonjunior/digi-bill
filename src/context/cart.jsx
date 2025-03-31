"use client";
import { createContext, useEffect, useState } from "react";
import { toast } from "sonner";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [productList, setProductList] = useState([]);

  useEffect(() => {
    const storedCart = localStorage.getItem("cart");
    if (storedCart) {
      setProductList(JSON.parse(storedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.getItem("cart", JSON.stringify(productList));
  }, [productList]);

  const addProductCart = (productData) => {
    const existProduct = productList.some(
      (product) => product.title == productData.title
    );

    if (!existProduct) {
      toast.success("Produto adicionado ao carrinho");
      setProductList((prevList) => {
        const newList = [
          ...prevList,
          { ...productData, quantity: 1, subtotal: productData.price },
        ];
        localStorage.setItem("cart", JSON.stringify(newList));
        return newList;
      });
    } else {
      toast.success("Foi adicionado mais uma unidade ao produto");
      setProductList((prevList) => {
        const newList = prevList.map((product) =>
          product.title === productData.title
            ? {
                ...product,
                quantity: product.quantity + 1,
                subtotal: product.price * product.quantity,
              }
            : product
        );
        localStorage.setItem("cart", JSON.stringify(newList));
        return newList;
      });
    }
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
              subtotal: product.price * newQuantity,
            };
          }
          return product;
        })
        .filter((product) => product.quantity > 0);
      localStorage.setItem("cart", JSON.stringify(updatedList));
      return updatedList;
    });
  };

  const delProductCart = (idProduct) => {
    setProductList((prevList) => {
      const updatedList = prevList.filter((product) => product.id != idProduct);
      localStorage.setItem("cart", JSON.stringify(updatedList));
      return updatedList;
    });
  };

  const calcProductCart = () => {
    return productList
      .map((product) => product.subtotal)
      .reduce((acumulator, value) => acumulator + value, 0);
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
