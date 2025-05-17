"use client";

import Image from "next/image";
import Link from "next/link";
import { useContext, useEffect, useState } from "react";
import { CartContext } from "@/context/cart";
import {
  IconShoppingCartFilled,
  IconArrowNarrowLeft,
  IconArrowNarrowRight,
} from "@tabler/icons-react";
import { formatPrice } from "@/utils/productFormatters";

export default function Cart() {
  const { productList, delProductCart, upQuantityProduct, calcProductCart } =
    useContext(CartContext);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);

  // Simula carregamento inicial
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(timer); // Limpa o timer para evitar erros
  }, []);

  // Atualiza o preço total sempre que o carrinho muda
  useEffect(() => {
    setTotalPrice(calcProductCart());
  }, [productList, calcProductCart]);

  // Renderiza o conteúdo do carrinho
  const renderCartItems = () => {
    return productList.map((product) => {
      if (!product?.title) return null; // Ignora produtos inválidos

      return (
        <div
          className="grid grid-cols-5 items-center py-4 border-b"
          key={product.id || product.title}
        >
          {/* Detalhes do produto */}
          <div className="col-span-2 flex items-center">
            <div className="ml-4">
              <p className="font-medium">{product.title}</p>
              <button
                className="text-orange-500 text-sm cursor-pointer"
                onClick={() => delProductCart(product.id)}
              >
                Remover
              </button>
            </div>
          </div>

          {/* Preço */}
          <p className="text-center">{formatPrice(product.price || 0)}</p>

          {/* Quantidade */}
          <div className="flex justify-center items-center">
            <button
              onClick={() => upQuantityProduct(product.title, "decrement")}
              disabled={product.quantity <= 1} // Previne quantidade menor que 1
              className="cursor-pointer disabled:opacity-50"
            >
              <IconArrowNarrowLeft stroke={1} />
            </button>
            <p className="px-4">{product.quantity || 1}</p>
            <button
              onClick={() => upQuantityProduct(product.title, "increment")}
              className="cursor-pointer"
            >
              <IconArrowNarrowRight stroke={1} />
            </button>
          </div>

          {/* Subtotal */}
          <p className="text-center">{formatPrice(product.subtotal || 0)}Kz</p>
        </div>
      );
    });
  };

  return (
    <div>
      {loading ? (
        <div className="flex justify-center items-center w-full flex-col">
          <p className="font-semibold text-2xl">Carregando carrinho...</p>
        </div>
      ) : productList.length > 0 ? (
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold mb-6">Seu Carrinho</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Lista de produtos */}
            <div className="col-span-2 rounded-lg p-6 shadow-sm">
              <div className="grid grid-cols-5 gap-4 border-b pb-3">
                <h4 className="col-span-2 font-semibold">Detalhes</h4>
                <h4 className="font-semibold text-center">Preço</h4>
                <h4 className="font-semibold text-center">Quantidade</h4>
                <h4 className="font-semibold text-center">Subtotal</h4>
              </div>
              {renderCartItems()}
              <div className="mt-4">
                <Link href="/product">
                  <button className="text-orange-500 text-sm flex items-center cursor-pointer">
                    ← Continuar comprando
                  </button>
                </Link>
              </div>
            </div>

            {/* Resumo do pedido */}
            <div className="rounded-lg p-6 shadow-sm">
              <h4 className="font-semibold text-lg mb-4">Detalhes do pedido</h4>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <p>Preço</p>
                  <p>{formatPrice(totalPrice)}</p>
                </div>
                <div className="flex justify-between">
                  <p>Taxa de envio</p>
                  <p className="text-green-500">Grátis</p>
                </div>
              </div>
              <div className="flex justify-between font-bold text-lg mt-4">
                <p>Total</p>
                <p>{formatPrice(totalPrice)}</p>
              </div>
              <Link href="/checkout">
                <button className="w-full bg-orange-500 text-white py-3 rounded-lg mt-4 cursor-pointer">
                  Finalizar compra
                </button>
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center w-full flex-col">
          <IconShoppingCartFilled className="text-orange-500" size={200} />
          <p className="font-semibold text-3xl">O carrinho está vazio</p>
        </div>
      )}
    </div>
  );
}
