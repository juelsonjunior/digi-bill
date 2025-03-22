import { Button } from "@/components/ui/button";

export function FeaturedProduct() {
  return (
    <div className="relative bg-gray-500 p-6 sm:p-8 md:p-10 h-[300px] sm:h-[350px] md:h-[400px] flex items-end">
      <div className="w-full bg-black/50 p-4 sm:p-6 rounded-lg transition-transform duration-300 hover:-translate-y-2">
        <h4 className="text-white text-lg sm:text-xl font-semibold">
          produto em destaque
        </h4>
        <p className="text-white text-sm sm:text-base">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sunt tempore
          non sit id dolorem, a velit commodi! Iure.
        </p>
        <div className="mt-3">
          <Button className="px-4 sm:px-6 py-3 sm:py-4 rounded-md text-sm shadow-lg cursor-pointer transition duration-300 ease-in-out">
            Compra já
          </Button>
        </div>
      </div>
    </div>
  );
}
