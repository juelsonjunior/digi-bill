import Image from "next/image";

export default function AddAddress() {
  return (
    <div className="py-8 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg shadow-md p-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-700 mb-6">
              Adicionar endereço de entrega
            </h2>
            <form>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Nome completo"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="mb-4">
                <input
                  type="text"
                  placeholder="Número de telefone"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="mb-4">
                <textarea
                  placeholder="Endereço (Area e Rua)"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  rows={3}
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Cidade/Distrito"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="text"
                  placeholder="Estado"
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-3 rounded-lg mt-6 text-lg hover:bg-orange-600"
              >
                Salvar endereço
              </button>
            </form>
          </div>

          <div className="hidden md:flex items-center justify-center">
            <Image
              src="/address.png"
              width={400}
              height={400}
              alt="Ilustração de localização"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
