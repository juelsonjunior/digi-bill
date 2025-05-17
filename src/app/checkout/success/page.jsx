"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useAuthUser } from "@/hooks/useAuthUser";
import { Loading } from "@/components/loading";
import Link from "next/link";

export default function CheckoutSuccess() {
    const searchParams = useSearchParams();
    const { user } = useAuthUser();
    const [loading, setLoading] = useState(true);
    const [orderDetails, setOrderDetails] = useState(null);

    useEffect(() => {
        const paymentIntentId = searchParams.get("payment_intent");

        if (paymentIntentId) {
            // Aqui você pode buscar os detalhes do pedido se necessário
            setLoading(false);
        }
    }, [searchParams]);

    if (loading) {
        return <Loading className="h-screen" size="lg" />;
    }

    return (
        <div className="container mx-auto px-4 py-16 text-center">
            <div className="max-w-2xl mx-auto bg-black border p-8 rounded-lg shadow-lg">
                <div className="mb-6">
                    <svg
                        className="w-16 h-16 text-white mx-auto bg-green-500 rounded-full p-2"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M5 13l4 4L19 7"
                        />
                    </svg>
                </div>
                <h1 className="text-2xl font-bold mb-4">Pedido Realizado com Sucesso!</h1>
                <p className="text-white mb-6">
                    Obrigado por sua compra! Seu pedido foi processado com sucesso.
                </p>
                <div className="space-y-4">
                    <Link
                        href="/orders"
                        className="inline-block bg-orange-500 text-white px-6 py-3 rounded-lg hover:bg-orange-600 transition-colors"
                    >
                        Ver Meus Pedidos
                    </Link>
                    <div>
                        <Link
                            href="/"
                            className="text-orange-500 hover:text-orange-600"
                        >
                            Continuar Comprando
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
} 