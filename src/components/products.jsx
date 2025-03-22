import { CardProduct } from "./cardProducts";

export function Products() {
  return (
    <div className="h-full w-full max-w-xs md:max-w-none">
      <CardProduct
        title="Bose QuietComfort 45"
        description="The Bose QuietComfort 45 headp"
        avaliationNumber={4.5}
        avaliationStar={3}
        price={2000}
      />
    </div>
  );
}
