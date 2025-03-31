"use client";
import { DetailsProduct } from "@/components/products/detailsProducts";
import { Products } from "@/components/products/products";
import { SkeletonProducts } from "@/components/products/skeletonProduct";
import { useProducById } from "@/hooks/useProductById";
import { useProducts } from "@/hooks/useProducts";
import { useParams } from "next/navigation";

export default function DetailsProducts() {
  const { loading, products } = useProducts({ qtdProducts: 4 });
  const params = useParams();
  const { productData } = useProducById({ idProduct: params.id });

  return (
    <div className="flex flex-col gap-5">
      <DetailsProduct product={productData} />

      <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-bold text-center">Produtos relacionado</h1>

        {loading ? (
          <SkeletonProducts />
        ) : (
          <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <Products key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
