"use client";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/cart";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useProducById } from "@/hooks/useProductById";
import { formatTitleProduct, formatPrice } from "@/utils/productFormatters";
import { IconStarFilled } from "@tabler/icons-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageIcon } from "lucide-react";
import axios from 'axios';

export function DetailsProduct({ product }) {
  const [baseStarAvaliation] = useState(5);
  const [categoryName, setCategoryName] = useState("");
  const { productData } = useProducById({ idProduct: product?.id });
  const { addProductCart } = useContext(CartContext);
  const { user } = useAuthUser();
  const router = useRouter();

  useEffect(() => {
    const fetchCategoryName = async () => {
      try {
        const response = await axios.get('/api/categories');
        const category = response.data.find(cat => cat.id === product?.category);
        setCategoryName(category ? category.name : "Categoria não encontrada");
      } catch (error) {
        console.error("Erro ao buscar categoria:", error);
        setCategoryName("Erro ao carregar categoria");
      }
    };

    if (product?.category) {
      fetchCategoryName();
    }
  }, [product?.category]);

  const addCart = (typeButton) => {
    if (!productData) return toast.error("Erro ao inserir produto no carrinho");
    if (!user) return toast.error("Faça login");

    addProductCart(productData);
    if (typeButton === "buyNow") router.push("/cart");
  };

  if (!product) {
    return (
      <div className="flex flex-col md:flex-row gap-8">
        <div className="flex flex-col items-center md:w-1/3 gap-3">
          <Skeleton className="h-[300px] w-[300px] rounded-md" />
        </div>
        <div className="flex flex-col md:w-2/3 gap-4">
          <Skeleton className="h-6 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-10 w-[150px]" />
          <div className="flex gap-4">
            <Skeleton className="h-10 w-[120px] rounded-full" />
            <Skeleton className="h-10 w-[120px] rounded-full" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row gap-8">
      <div className="flex flex-col items-center md:w-1/3 gap-3 justify-center">
        {product.imageName ? (
          <Image
            src={`/products/${product.imageName}`}
            alt={product.title}
            width={100}
            height={100}
            className="w-full h-full object-cover"
          />
        ) : (
          <ImageIcon className="h-16 w-16 text-muted-foreground" />
        )}
      </div>

      <div className="flex flex-col md:w-2/3 gap-4">
        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
          {formatTitleProduct(product.title)}
        </h3>

        {/* Avaliação */}
        <div className="flex gap-2 mt-2">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {product.avaliation < 5
              ? `${product.avaliation}.5`
              : `${product.avaliation}.0`}
          </span>
          <div className="relative flex items-center">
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

        {/* Descrição */}
        <p className="text-gray-600 dark:text-gray-300 text-justify">
          {product.description}
        </p>

        {/* Preços */}
        <div className="flex items-baseline gap-4">
          <span className="text-2xl font-bold text-gray-800 dark:text-white">
            {formatPrice(product.price)}
          </span>
        </div>
        <div className="flex items-baseline gap-4">
          <span className="text-sm text-gray-800 dark:text-white">
            Categoria: {categoryName}
          </span>
        </div>

        {/* Botões de ação */}
        <div className="flex gap-4 flex-col sm:flex-row">
          <Button
            variant="outline"
            className="rounded-full text-sm px-6 py-2 cursor-pointer"
            onClick={() => addCart("addCart")}
          >
            Adicionar ao carrinho
          </Button>
          <Button
            className="rounded-full text-sm px-6 py-2"
            onClick={() => addCart("buyNow")}
          >
            Comprar já
          </Button>
        </div>
      </div>
    </div>
  );
}
