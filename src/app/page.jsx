"use client";
import { Ads } from "@/components/ads";
import { AutoCarousel } from "@/components/carousel";
import { FeaturedProduct } from "@/components/featured/featuredProduct";
import { Products } from "@/components/products/products";
import { Main } from "@/components/template/main";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  const [qtdProducts] = useState(8);
  const [qtdfeaured] = useState(3);
  return (
    <Main>
      <div className="max-w-[1000px] mx-auto py-4 flex flex-col gap-10">
        <AutoCarousel />
        <div className="flex flex-col gap-6 w-full">
          <h1 className="text-lg font-bold text-center sm:text-left">
            Produtos populares
          </h1>
          <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(qtdProducts)].map((_, index) => (
              <Products key={index} />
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
            {[...Array(qtdfeaured)].map((_, index) => (
              <FeaturedProduct key={index} />
            ))}
          </div>
        </div>
        <Ads />
      </div>
    </Main>
  );
}
