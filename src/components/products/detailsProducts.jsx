import { Button } from "@/components/ui/button";
import { IconStarFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

export function DetailsProduct() {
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
          Nome do produto
        </h3>

        {/* Avaliação */}
        <div className="flex items-center mt-2">
          <IconStarFilled size={18} className="text-yellow-500" />
          <IconStarFilled size={18} className="text-yellow-500" />
          <IconStarFilled size={18} className="text-yellow-500" />
          <IconStarFilled size={18} className="text-yellow-500" />
          <IconStarFilled size={18} className="text-gray-400" />
          <span className="ml-2 text-gray-600 dark:text-gray-300">(4.5)</span>
        </div>

        {/* Descrição */}
        <p className="mt-4 text-gray-600 dark:text-gray-300 text-justify">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit
          accusantium molestiae unde soluta saepe cumque natus beatae optio
          dolores maiores dolor nihil tempore assumenda mollitia, fugit est
          repellendus alias reiciendis. cumque natus beatae optio dolores
          maiores dolor nihil tempore assumenda mollitia, fugit est repellendus
          alias reiciendis.
        </p>

        {/* Preços */}
        <div className="mt-4 flex items-baseline gap-4">
          <span className="text-2xl font-bold text-gray-800 dark:text-white">
            1000kz
          </span>
          <span className="text-lg line-through text-gray-500">500kz</span>
        </div>

        {/* Botões de ação */}
        <div className="mt-6 flex gap-4 flex-col sm:flex-row md:flex-row lg:flex-row">
          <Link href="/cart">
            <Button
              variant="outline"
              className="rounded-full text-sm px-6 py-2 cursor-pointer transition duration-300 ease-in-out"
            >
              Adicionar ao carinho
            </Button>
          </Link>
          <Button className="rounded-full text-sm px-6 py-2 transition duration-300 ease-in-out">
            Comprar já
          </Button>
        </div>
      </div>
    </div>
  );
}
