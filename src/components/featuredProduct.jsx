"use client";
import { useState } from "react";
import { CardFeatured } from "./cardFeatured";

export function FeaturedProduct() {
  const [qtdFeatured] = useState(3);
  return (
    <div className="">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {[...Array(qtdFeatured)].map((_, index) => (
          <CardFeatured
            key={index}
            title="Stay Connected"
            description="Compact and stylish earphones for every occasion."
          />
        ))}
      </div>
    </div>
  );
}
