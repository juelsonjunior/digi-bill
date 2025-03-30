"use client";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/cart";
import { useProducById } from "@/hooks/useProductById";
import { formatTitleProduct } from "@/utils/formatTitleProducts";
import { IconStarFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";

export function DetailsProduct({ product }) {
  const [baseStarAvaliation] = useState(5);
  const { productData } = useProducById({ idProduct: product?.id });
  const { addProductCart } = useContext(CartContext);

  if (!product) {
    return <p>Carregando dados do produto.</p>;
  }

  const addCart = () => {
    //console.log("dadaos do produto", productData);
    if (productData) {
      addProductCart(productData);
    } else {
      console.log("Não existe nehum produto");
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex flex-col items-center md:w-1/3 gap-3">
        <Image
          src="https://fakeimg.pl/300x300/"
          alt="Imagem do Produto"
          width={300}
          height={200}
          className="rounded-md object-cover"
        />
        <div className="flex gap-3">
          <Image
            src="https://fakeimg.pl/300x300/"
            alt="Imagem do Produto"
            width={50}
            height={50}
            className="rounded-md object-cover"
          />
          <Image
            src="https://fakeimg.pl/300x300/"
            alt="Imagem do Produto"
            width={50}
            height={50}
            className="rounded-md object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col md:w-2/3">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
          {formatTitleProduct(product.title)}
        </h3>

        {/* Avaliação */}
        <div className="relative">
          <div className="flex gap-2 mt-2">
            <span className="text-sm text-gray-700 dark:text-gray-300">
              {product.avaliation < 5
                ? `${product.avaliation}.5`
                : `${product.avaliation}.0`}
            </span>
            <div className="relative  flex items-center justify-between">
              <div className="absolute z-10 flex">
                {[...Array(Math.min(product.avaliation, 5))].map((_, index) => (
                  <IconStarFilled
                    key={index}
                    size={15}
                    className="text-yellow-500"
                  />
                ))}
              </div>
              <div className="absolute flex">
                {[...Array(baseStarAvaliation)].map((_, index) => (
                  <IconStarFilled
                    key={index}
                    size={15}
                    className="text-yellow-200"
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Descrição */}
        <p className="mt-4 text-gray-600 dark:text-gray-300 text-justify">
          {product.description}
        </p>

        {/* Preços */}
        <div className="mt-4 flex items-baseline gap-4">
          <span className="text-2xl font-bold text-gray-800 dark:text-white">
            {product.price}kz
          </span>
          <span className="text-lg line-through text-gray-500">500kz</span>
        </div>

        {/* Botões de ação */}
        <div className="mt-6 flex gap-4 flex-col sm:flex-row md:flex-row lg:flex-row">
          <Button
            variant="outline"
            className="rounded-full text-sm px-6 py-2 cursor-pointer transition duration-300 ease-in-out"
            onClick={addCart}
          >
            Adicionar ao carinho
          </Button>
          <Link href="/cart">
            <Button className="rounded-full text-sm px-6 py-2 transition duration-300 ease-in-out">
              Comprar já
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
