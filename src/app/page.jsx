"use client";
import { Ads } from "@/components/ads";
import { AutoCarousel } from "@/components/carousel";
import { FeaturedProduct } from "@/components/featuredProduct";
import { Products } from "@/components/products/products";
import { Main } from "@/components/template/main";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getAllProducts } from "@/service/db";
import { toast } from "sonner";

export default function Home() {
  const [products, setproducts] = useState([]);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const querySnapShot = await getAllProducts();
        console.log("teste", querySnapShot);

        if (querySnapShot instanceof Error) {
          toast(querySnapShot.message || querySnapShot.toString());
        } else {
          const productsList = querySnapShot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }));
          setproducts(productsList);
        }
      } catch (error) {
        toast(error.message || error.toString());
      } finally {
        setloading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return <p>Carregando produtos...</p>;
  }

  return (
    <Main>
      <div className="max-w-[1000px] mx-auto py-4 flex flex-col gap-10">
        <AutoCarousel />
        <div className="flex flex-col gap-6 w-full">
          <h1 className="text-lg font-bold text-center sm:text-left">
            Produtos populares
          </h1>
          <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <Products key={product.id} product={product} />
            ))}
          </div>

          <div className="flex justify-center items-center mt-10">
            <Link href={"/all-products"}>
              <Button
                variant="outline"
                className={
                  "rounded-sm text-xs px-10 py-5 cursor-pointer transition duration-300 ease-in-out"
                }
              >
                Ver mais
              </Button>
            </Link>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <h1 className="text-2xl font-bold text-center">
            Produtos em Destaque
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <FeaturedProduct
              img="/feature1.webp"
              title="Som incomparável"
              description="Experimente áudio cristalino com fones de ouvido premium"
            />
            <FeaturedProduct
              img="/feature2.webp"
              title="Fique conectado"
              description="Fones de ouvido compactos e elegantes para qualquer ocasião."
            />
            <FeaturedProduct
              img="/feature3.webp"
              title="Poder em cada pixel"
              description="Shop the latest laptops for work, gaming, and more."
            />
          </div>
        </div>
        <Ads />
      </div>
    </Main>
  );
}
