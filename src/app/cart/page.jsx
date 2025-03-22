import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function Cart() {
  return (
    <div className="">
      <div className="container mx-auto px-4 md:px-8">
        <h2 className="text-3xl font-bold mb-6">
          Seu Carinho
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Lista de produtos */}
          <div className="col-span-2 rounded-lg p-6 shadow-sm">
            <div className="grid grid-cols-5 gap-4 border-b pb-3">
              <h4 className="col-span-2 font-semibold">Detalhes do produto</h4>
              <h4 className="font-semibold text-center">Preço</h4>
              <h4 className="font-semibold text-center">Quantidade</h4>
              <h4 className="font-semibold text-center">Subtotal</h4>
            </div>

            {/* Produto 1 */}
            <div className="grid grid-cols-5 items-center py-4 border-b">
              <div className="col-span-2 flex items-center">
                <Image
                  src="/images/camera.jpg"
                  width={70}
                  height={70}
                  alt="Camera"
                  className="rounded-lg"
                />
                <div className="ml-4">
                  <p className="font-medium">Canon EOS R5</p>
                  <button className="text-orange-500 text-sm">Remover</button>
                </div>
              </div>
              <p className="text-center">$3899.99</p>
              <div className="flex justify-center items-center">
                <button>
                  <ChevronLeft className="text-gray-500" size={20} />
                </button>
                <p className="px-4">1</p>
                <button>
                  <ChevronRight className="text-gray-500" size={20} />
                </button>
              </div>
              <p className="text-center">$3899.99</p>
            </div>

            {/* Botão de continuar comprando */}
            <div className="mt-4">
              <Link href="/product">
                <button className="text-orange-500 text-sm flex items-center">
                  ← Continuar comprando
                </button>
              </Link>
            </div>
          </div>

          {/* Resumo do pedido */}
          <div className="rounded-lg p-6 shadow-sm">
            <h4 className="font-semibold text-lg mb-4">Order Summary</h4>

            <div className="mb-4">
              <label className="block text-gray-600 text-sm mb-2">
                SELECT ADDRESS
              </label>
              <button className="border rounded-lg w-full p-2 text-left">
                Select Address →
              </button>
            </div>

            <div className="mb-4">
              <label className="block text-gray-600 text-sm mb-2">
                PROMO CODE
              </label>
              <div className="flex">
                <input
                  type="text"
                  placeholder="Enter promo code"
                  className="border rounded-l-lg w-full p-2"
                />
                <button className="bg-orange-500 text-white rounded-r-lg px-4">
                  Apply
                </button>
              </div>
            </div>

            {/* Detalhes do preço */}
            <div className="border-t pt-4">
              <div className="flex justify-between">
                <p>Price</p>
                <p>$5399.98</p>
              </div>
              <div className="flex justify-between">
                <p>Shipping Fee</p>
                <p className="text-green-500">Free</p>
              </div>
              <div className="flex justify-between">
                <p>Tax (2%)</p>
                <p>$107</p>
              </div>
            </div>

            <div className="flex justify-between font-bold text-lg mt-4">
              <p>Total</p>
              <p>$5506.98</p>
            </div>

            <button className="w-full bg-orange-500 text-white py-3 rounded-lg mt-4">
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
