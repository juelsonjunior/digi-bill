"use client";
import { DetailsProduct } from "@/components/products/detailsProducts";
import { Products } from "@/components/products/products";
import { SkeletonProducts } from "@/components/products/skeletonProduct";
import { useProducById } from "@/hooks/useProductById";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/service/firebase";

export default function DetailsProducts() {
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loadingRelated, setLoadingRelated] = useState(true);
  const params = useParams();
  const { productData } = useProducById({ idProduct: params.id });

  useEffect(() => {
    const fetchRelatedProducts = async () => {
      if (!productData?.category) {
        console.log("Categoria não encontrada:", productData);
        return;
      }

      try {
        setLoadingRelated(true);
        console.log("Buscando produtos da categoria:", productData.category);

        // Busca todos os produtos
        const productsRef = collection(db, "products");
        const querySnapshot = await getDocs(productsRef);

        // Filtra os produtos da mesma categoria, excluindo o produto atual
        const products = querySnapshot.docs
          .map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
          .filter((product) =>
            product.id !== params.id && // Remove o produto atual
            product.category === productData.category // Mantém apenas produtos da mesma categoria
          )
          .slice(0, 4); // Limita a 4 produtos

        console.log("Produtos relacionados encontrados:", products.length);
        setRelatedProducts(products);
      } catch (error) {
        console.error("Erro ao buscar produtos relacionados:", error);
      } finally {
        setLoadingRelated(false);
      }
    };

    if (productData) {
      fetchRelatedProducts();
    }
  }, [productData, params.id]);

  return (
    <div className="flex flex-col gap-5">
      <DetailsProduct product={productData} />

      <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-bold text-center">Produtos relacionados</h1>

        {loadingRelated ? (
          <SkeletonProducts />
        ) : relatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map((product) => (
              <Products key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500">Nenhum produto relacionado encontrado</p>
        )}
      </div>
    </div>
  );
}
