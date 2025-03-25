import { Button } from "@/components/ui/button";
import Image from "next/image";

export function FeaturedProduct({ img, title, description }) {
  return (
    <div className="relative h-[300px] sm:h-[350px] md:h-[400px] overflow-hidden rounded-lg">
      {/* Imagem de fundo */}
      <Image
        src={img}
        alt={title}
        layout="fill"
        objectFit="cover"
        className="absolute inset-0 w-full h-full"
      />

      {/* Conteúdo sobre a imagem */}
      <div className="relative z-10 bg-black/50 p-6 sm:p-8 h-full flex flex-col justify-end">
        <div className="hover:-translate-y-10 ease-in-out duration-300">
          <h4 className="text-white text-lg sm:text-xl font-semibold">{title}</h4>
          <p className="text-white text-sm sm:text-base">{description}</p>
          <div className="mt-4">
            <Button className="bg-orange-500 hover:bg-orange-600 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-md text-sm shadow-lg transition duration-300">
              Compra já
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
