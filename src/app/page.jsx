import { AutoCarousel } from "@/components/carousel";
import { Products } from "@/components/products";
import { Main } from "@/components/template/main";

export default function Home() {
  return (
    <Main>
      <div className="max-w-[1000px] mx-auto py-4 flex flex-col gap-10">
        <AutoCarousel />
        <Products />
      </div>
    </Main>
  );
}
