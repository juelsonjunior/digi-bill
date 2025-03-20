"use client";
import { Ads } from "@/components/ads";
import { AutoCarousel } from "@/components/carousel";
import { FeaturedProduct } from "@/components/featuredProduct";
import { Products } from "@/components/products";
import { Main } from "@/components/template/main";
import { useState } from "react";

export default function Home() {
  const [qtdProducts] = useState(8);
  return (
    <Main>
      <div className="max-w-[1000px] mx-auto py-4 flex flex-col gap-10">
        <AutoCarousel />
        <div className="flex flex-col gap-6">
          <h1 className="text-lg font-bold">Produtos populares</h1>
          <div className="grid grid-cols-4 gap-4">
            {[...Array(qtdProducts)].map((_, index) => (
              <Products key={index} />
            ))}
          </div>

          <div className="flex justify-center items-center mt-10">
            <button className="border border-gray-400 flex transition duration-300 hover:bg-gray-400/20 px-10 py-2 cursor-pointer rounded-sm text-gray-500">
              Ver mais
            </button>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <h1 className="text-2xl font-bold text-center">
            Produtos em Destaque
          </h1>
          <FeaturedProduct />
        </div>
        <Ads />
      </div>
    </Main>
  );
}
