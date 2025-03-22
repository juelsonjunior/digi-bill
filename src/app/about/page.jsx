import {
  IconDiscountFilled,
  IconHeadphonesFilled,
  IconShieldCheckFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import Image from "next/image";

export default function About() {
  const benefits = [
    {
      id: 1,
      title: "Entrega Rápida",
      description: "Receba seu produto em até 48 horas.",
      icon: (
        <IconTruckFilled
          size={30}
          className="text-orange-500"
        />
      ),
    },
    {
      id: 2,
      title: "Suporte 24/7",
      description: "Atendimento disponível a qualquer momento.",
      icon: (
        <IconHeadphonesFilled
          size={30}
          className="text-orange-500"
        />
      ),
    },
    {
      id: 3,
      title: "Qualidade Garantida",
      description: "Produtos testados e com certificação.",
      icon: (
        <IconShieldCheckFilled
          size={30}
          className="text-orange-500"
        />
      ),
    },
    {
      id: 4,
      title: "Ofertas Exclusivas",
      description: "Descontos especiais para membros.",
      icon: (
        <IconDiscountFilled
          size={30}
          className="text-orange-500"
        />
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      {/* Seção Superior */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Texto Principal */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Sobre Nós
          </h1>
          <p className="text-lg leading-relaxed text-gray-700 dark:text-gray-300 text-justify">
            Bem-vindo à nossa loja! Aqui, você encontra os melhores produtos com
            qualidade garantida, preços acessíveis e uma experiência de compra
            excepcional. Nosso compromisso é oferecer suporte contínuo e garantir
            sua satisfação. Acreditamos em oferecer valor real, excelência e
            atenção ao cliente.
          </p>
        </div>

        {/* Imagem */}
        <div className="flex-1 max-w-[300px]">
          <Image
            src="https://fakeimg.pl/300x300/"
            alt="Imagem representativa da loja"
            width={300}
            height={300}
            className="rounded-lg object-cover shadow-lg"
          />
        </div>
      </div>

      {/* Seção de Benefícios */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {benefits.map((benefit) => (
          <div
            key={benefit.id}
            className="bg-gray-100 dark:bg-gray-900 px-8 py-3 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center border"
          >
            <div className="flex justify-center mb-3">{benefit.icon}</div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              {benefit.title}
            </h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {benefit.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
