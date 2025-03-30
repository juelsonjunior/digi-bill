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

export default function Cart() {
  const { productList, delProductCart, upQuantityProduct, calcProductCart } =
    useContext(CartContext);
  const [totalPrice, setTotalPrice] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    const resultSum = calcProductCart();
    setTotalPrice(resultSum);
  }, [productList]);
  return (
    <div className="">
      {loading ? (
        <div className="flex justify-center items-center w-full flex-col">
          <p className="font-semibold text-2xl">Carregando carrinho...</p>
        </div>
      ) : productList.length > 0 ? (
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold mb-6">Seu Carinho</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Lista de produtos */}
            <div className="col-span-2 rounded-lg p-6 shadow-sm">
              <div className="grid grid-cols-5 gap-4 border-b pb-3">
                <h4 className="col-span-2 font-semibold">Detalhes</h4>
                <h4 className="font-semibold text-center">Preço</h4>
                <h4 className="font-semibold text-center">Quantidade</h4>
                <h4 className="font-semibold text-center">Subtotal</h4>
              </div>

              {/* Produto 1 */}
              {productList.map((product) => (
                <div
                  className="grid grid-cols-5 items-center py-4 border-b"
                  key={product.id}
                >
                  <div className="col-span-2 flex items-center">
                    {/* <Image
                      src={null}
                      width={70}
                      height={70}
                      alt="Camera"
                      className="rounded-lg"
                    /> */}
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
                  <p className="text-center">{product.price}Kz</p>
                  <div className="flex justify-center items-center">
                    <button
                      onClick={() =>
                        upQuantityProduct(product.title, "decrement")
                      }
                    >
                      <IconArrowNarrowLeft
                        stroke={1}
                        className="cursor-pointer"
                      />
                    </button>
                    <p className="px-4">{product.quantity}</p>
                    <button
                      onClick={() =>
                        upQuantityProduct(product.title, "increment")
                      }
                    >
                      <IconArrowNarrowRight
                        stroke={1}
                        className="cursor-pointer"
                      />
                    </button>
                  </div>
                  <p className="text-center">{product.subtotal}Kz</p>
                </div>
              ))}

              {/* Botão de continuar comprando */}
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

              <div className="mb-4">
                <label className="block text-gray-600 text-sm mb-2">
                  SELECIONAR ENDEREÇO
                </label>
                <button className="border rounded-lg w-full p-2 text-left">
                  Selecionar →
                </button>
              </div>

              <div className="mb-4">
                <label className="block text-gray-600 text-sm mb-2">
                  CUPOM
                </label>
                <div className="flex">
                  <input
                    type="text"
                    placeholder="Cupom"
                    className="border rounded-l-lg w-full p-2"
                  />
                  <button className="bg-orange-500 text-white rounded-r-lg px-4">
                    Aplicar
                  </button>
                </div>
              </div>

              {/* Detalhes do preço */}
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <p>Preço</p>
                  <p>5399.98Kz</p>
                </div>
                <div className="flex justify-between">
                  <p>Shipping Fee</p>
                  <p className="text-green-500">Free</p>
                </div>
              </div>

              <div className="flex justify-between font-bold text-lg mt-4">
                <p>Total</p>
                <p>{totalPrice}Kz</p>
              </div>

              <button className="w-full bg-orange-500 text-white py-3 rounded-lg mt-4 cursor-pointer">
                Finalizar compra
              </button>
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
