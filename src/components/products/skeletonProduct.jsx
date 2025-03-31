import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonProducts() {
  return (
    <div className="grid grid-cols-1 place-items-center md:place-items-start sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {[...Array(4)].map((_, index) => (
        <div
          key={index}
          className="w-full max-w-[300px] rounded-lg flex flex-col"
        >
          {/* Imagem */}
          <Skeleton className="h-40 w-full rounded-lg" />

          {/* Informações do Produto */}
          <div className="mt-3 flex-1">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full mt-2" />
            <Skeleton className="h-4 w-5/6 mt-2" />

            {/* Avaliação */}
            <div className="flex gap-2 mt-3">
              <Skeleton className="h-4 w-8" />
              <Skeleton className="h-4 w-20" />
            </div>
          </div>

          {/* Preço e Botão */}
          <div className="flex justify-between items-center mt-3">
            <Skeleton className="h-6 w-16" />
            <Skeleton className="h-8 w-24 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
