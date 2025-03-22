"use client";
import { IconStarFilled } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Products() {
  return (
    <div className="w-full max-w-[300px] rounded-lg flex flex-col">
      {/* Imagem */}
      <div className="bg-gray-100 dark:bg-gray-900 h-40 w-full rounded-lg"></div>

      {/* Informações do Produto */}
      <div className="mt-3 flex-1">
        <h4 className="font-bold text-lg sm:text-xl text-gray-900 dark:text-white">
          Nome produto
        </h4>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          teste de descrição do produto mano
        </p>

        {/* Avaliação */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm text-gray-700 dark:text-gray-300">3.5</span>
          <div className="flex gap-1">
            <IconStarFilled size={15} className="text-yellow-500" />
            <IconStarFilled size={15} className="text-yellow-500" />
            <IconStarFilled size={15} className="text-yellow-500" />
          </div>
        </div>
      </div>

      {/* Preço e Botão */}
      <div className="flex justify-between items-center mt-3">
        <p className="font-bold text-lg text-gray-900 dark:text-white">
          1000Kz
        </p>
        <Link href="/product/78">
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
