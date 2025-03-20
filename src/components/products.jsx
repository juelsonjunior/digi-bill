"use client";
import { useState } from "react";
import { CardProduct } from "./cardProducts";

export function Products() {
  const [qtdProd, setQtdProd] = useState(10);
  return (
    <div className="flex flex-col gap-5 h-full">
      <h1 className="text-lg font-bold">Produtos populares</h1>
      <div className="grid grid-cols-4 gap-4">
        {[...Array(qtdProd)].map((_, index) => (
          <CardProduct
            key={index}
            title="Bose QuietComfort 45"
            description="The Bose QuietComfort 45 headp"
            avaliationNumber={4.5}
            avaliationStar={3}
            price={2000}
          />
        ))}
      </div>
    </div>
  );
}
