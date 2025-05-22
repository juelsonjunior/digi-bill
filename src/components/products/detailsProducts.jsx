"use client";
import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/cart";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useProducById } from "@/hooks/useProductById";
import { formatTitleProduct, formatPrice } from "@/utils/productFormatters";
import { StarRating } from "@/components/ui/star-rating";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useContext, useState, useEffect } from "react";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { ImageIcon } from "lucide-react";
import { doc, updateDoc, collection, getDocs } from "firebase/firestore";
import { db } from "@/service/firebase";

export function DetailsProduct({ product }) {
  const [categoryName, setCategoryName] = useState("");
  const [localProduct, setLocalProduct] = useState(null);
  const { productData } = useProducById({ idProduct: product?.id });
  const { addProductCart } = useContext(CartContext);
  const { user } = useAuthUser();
  const router = useRouter();

  useEffect(() => {
    if (product) {
      setLocalProduct(product);
    }
  }, [product]);

  const handleRatingChange = async (newRating) => {
    if (!user) {
      toast.error("Faça login para avaliar o produto");
      return;
    }

    if (!localProduct) return;

    try {
      const productRef = doc(db, "products", localProduct.id);
      await updateDoc(productRef, {
        avaliation: newRating
      });

      // Atualiza o estado local
      setLocalProduct(prev => ({
        ...prev,
        avaliation: newRating
      }));

      toast.success("Avaliação registrada com sucesso!");
    } catch (error) {
      console.error("Erro ao atualizar avaliação:", error);
      toast.error("Erro ao registrar avaliação");
    }
  };

  useEffect(() => {
    const fetchCategoryName = async () => {
      try {
        const categoriesRef = collection(db, "categories");
        const querySnapshot = await getDocs(categoriesRef);
        const category = querySnapshot.docs
          .map(doc => ({ id: doc.id, ...doc.data() }))
          .find(cat => cat.id === localProduct?.category);
        setCategoryName(category ? category.name : "Categoria não encontrada");
      } catch (error) {
        console.error("Erro ao buscar categoria:", error);
        setCategoryName("Erro ao carregar categoria");
        toast.error("Erro ao carregar categoria");
      }
    };

    if (localProduct?.category) {
      fetchCategoryName();
    }
  }, [localProduct?.category]);

  const addCart = (typeButton) => {
    if (!localProduct) {
      toast.error("Erro ao inserir produto no carrinho");
      return;
    }
    if (!user) {
      toast.error("Faça login");
      return;
    }

    addProductCart(localProduct);
    if (typeButton === "buyNow") router.push("/cart");
  };

  if (!localProduct) {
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
        {localProduct.imageName ? (
          <Image
            src={`/products/${localProduct.imageName}`}
            alt={localProduct.title}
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
          {formatTitleProduct(localProduct.title)}
        </h3>

        {/* Avaliação */}
        <div className="flex gap-2 mt-2">
          <span className="text-sm text-gray-700 dark:text-gray-300">
            {localProduct.avaliation < 5
              ? `${localProduct.avaliation}.5`
              : `${localProduct.avaliation}.0`}
          </span>
          <StarRating
            initialRating={localProduct.avaliation}
            onRatingChange={handleRatingChange}
            interactive={true}
          />
        </div>

        {/* Descrição */}
        <p className="text-gray-600 dark:text-gray-300 text-justify">
          {localProduct.description}
        </p>

        {/* Preços */}
        <div className="flex items-baseline gap-4">
          <span className="text-2xl font-bold text-gray-800 dark:text-white">
            {formatPrice(localProduct.price)}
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
