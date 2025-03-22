"use client";
import { Products } from "@/components/products/products";
import { useState } from "react";

export default function AllProducts() {
  const [qtdProducts] = useState(12);
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-center">Todos produtos</h1>
      <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[...Array(qtdProducts)].map((_, index) => (
          <Products key={index} />
        ))}
      </div>
    </div>
  );
}
