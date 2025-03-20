"use client";
import { IconStarFilled } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

export function CardProduct({ title, description, avaliationNumber, avaliationStar, price }) {
  return (
    <div className="w-full max-w-[300px] shadow-md rounded-lg flex flex-col">
      {/* Imagem */}
      <div className="bg-[#EDF1F7] dark:bg-gray-700 h-40 w-full rounded-lg"></div>

      {/* Informações do Produto */}
      <div className="mt-3 flex-1">
        <h4 className="font-bold text-lg sm:text-xl text-gray-900 dark:text-white">{title}</h4>
        <p className="text-sm text-gray-600 dark:text-gray-300">{description}</p>

        {/* Avaliação */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm text-gray-700 dark:text-gray-300">{avaliationNumber}</span>
          <div className="flex gap-1">
            {[...Array(avaliationStar)].map((_, index) => (
              <IconStarFilled size={15} key={index} className="text-yellow-500" />
            ))}
          </div>
        </div>
      </div>

      {/* Preço e Botão */}
      <div className="flex justify-between items-center mt-3">
        <p className="font-bold text-lg text-gray-900 dark:text-white">{price}Kz</p>

        <Button
          variant="outline"
          className="rounded-full text-xs sm:text-sm px-4 py-2 cursor-pointer transition duration-300 ease-in-out hover:bg-gray-200 dark:hover:bg-gray-700"
        >
          Comprar
        </Button>
      </div>
    </div>
  );
}
