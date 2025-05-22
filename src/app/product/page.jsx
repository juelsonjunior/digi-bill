"use client";
import { Products } from "@/components/products/products";
import { SkeletonProducts } from "@/components/products/skeletonProduct";
import { useProducts } from "@/hooks/useProducts";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export default function AllProducts() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const { loading, products, nextPage, prevPage, currentPage, hasNext, categories } =
    useProducts({ qtdProducts: 8, category: selectedCategory });

  const handleCategoryChange = (value) => {
    setSelectedCategory(value === "all" ? null : value);
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-center">Todos produtos</h1>

      <div className="flex justify-center">
        <Select onValueChange={handleCategoryChange} value={selectedCategory || "all"}>
          <SelectTrigger className="w-[200px]">
            <SelectValue placeholder="Selecione uma categoria" />
          </SelectTrigger>
          <SelectContent className="max-h-[300px] overflow-y-auto">
            <SelectItem value="all">Todas as categorias</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category.id} value={category.id}>
                {category.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {loading && products.length === 0 ? (
        <SkeletonProducts />
      ) : products.length > 0 ? (
        <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <Products key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 py-8">
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Nenhum produto encontrado nesta categoria
          </p>
          <Button
            variant="outline"
            onClick={() => setSelectedCategory(null)}
            className="rounded-full"
          >
            Ver todas as categorias
          </Button>
        </div>
      )}
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={() => {
                prevPage();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={
                currentPage === 0 ? "pointer-events-none opacity-50" : ""
              }
            />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              {currentPage + 1}
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={() => {
                nextPage();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className={!hasNext ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
