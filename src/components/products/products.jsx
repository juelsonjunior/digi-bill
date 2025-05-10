"use client";
import { IconStarFilled } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { formatPrice, formatTitleProduct } from "@/utils/productFormatters";
import { shortDescription } from "@/utils/shortDescription";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

export function Products({ product }) {
  const [baseStarAvaliation] = useState(5);

  return (
    <div className="w-full max-w-[300px] rounded-lg flex flex-col">
      {/* Imagem */}
      <div className=" h-40 w-full rounded-lg flex items-center justify-center">
        {product.imageName ? (
          <Image
            src={`/products/${product.imageName}`}
            alt={product.title}
            width={100}
            height={100}
            className="w-36 h-36 object-cover drop-shadow-lg"
          />
        ) : (
          <ImageIcon className="h-16 w-16 text-muted-foreground" />
        )}
      </div>

      {/* Informações do Produto */}
      <div className="mt-3 flex-1">
        <h4 className="font-bold text-md text-gray-900 dark:text-white">
          {formatTitleProduct(product.title)}
        </h4>
        <p className="text-xs text-gray-600 dark:text-gray-300">
          {shortDescription(product.description)}
        </p>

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
                {[...Array(Math.max(0, Math.min(Number(product.avaliation) || 0, 5)))].map((_, index) => (
                  <IconStarFilled
                    key={index}
                    size={15}
                    className="text-yellow-500"
                  />
                ))}
              </div>
              <div className="absolute flex">
                {[...Array(Math.max(0, Math.min(Number(baseStarAvaliation) || 0, 5)))].map((_, index) => (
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
      </div>

      {/* Preço e Botão */}
      <div className="flex justify-between items-center mt-3">
        <p className="font-bold text-lg text-gray-900 dark:text-white">
          {formatPrice(product.price)}
        </p>
        <Link href={`/product/${product.id}`}>
          <Button
            variant="outline"
            className="rounded-full text-xs sm:text-sm px-4 py-2 cursor-pointer transition duration-300 ease-in-out"
          >
            Comprar
          </Button>
        </Link>
      </div>
    </div>
  );
}
