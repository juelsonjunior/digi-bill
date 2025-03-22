"use client";
import { DetailsProduct } from "@/components/products/detailsProducts";
import { Products } from "@/components/products/products";
import { useState } from "react";

export default function DetailsProducts() {
  const [qtdProducts] = useState(4);

  return (
    <div className="flex flex-col gap-5">
      <DetailsProduct />

      <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-bold text-center">Produtos relacionado</h1>
        <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[...Array(qtdProducts)].map((_, index) => (
            <Products key={index} />
          ))}
        </div>
      </div>
    </div>
  );
}
