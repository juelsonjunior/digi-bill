import { Button } from "@/components/ui/button";

export function Ads() {
  return (
    <div className="relative w-full max-w-7xl mx-auto rounded-2xl overflow-hidden">
      <div className="relative w-full h-[250px] md:h-[350px] bg-gray-100 dark:bg-gray-900 flex items-center justify-center px-6 md:px-12">
        <div className="max-w-lg text-center flex flex-col items-center justify-center gap-4">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Level Up Your Gaming Experience
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-300 font-medium">
            From immersive sound to precise controls—everything you need to win
          </p>
          <Button className="px-6 py-3 rounded-md text-sm shadow-lg cursor-pointer transition duration-300 ease-in-out bg-primary hover:bg-opacity-90">
            Comprar agora
          </Button>
        </div>
      </div>
    </div>
  );
}
