"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Loading } from "@/components/loading";
import { Button } from "@/components/ui/button";
import { CheckCircle } from "lucide-react";

export default function OrderSuccess() {
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const router = useRouter();
    const paymentIntentId = searchParams.get("payment_intent");

    useEffect(() => {
        if (paymentIntentId) {
            setLoading(false);
        }
    }, [paymentIntentId]);

    if (loading) {
        return <Loading className="h-screen" size="lg" />;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="max-w-2xl mx-auto text-center">
                <div className="mb-8">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
                </div>
                <h1 className="text-3xl font-bold mb-4">Pedido Realizado com Sucesso!</h1>
                <p className="text-gray-600 mb-8">
                    Obrigado por sua compra. Seu pedido foi processado com sucesso.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
                    <p className="text-green-800">
                        ID do Pedido: {paymentIntentId}
                    </p>
                </div>
                <div className="space-y-4">
                    <Button
                        onClick={() => router.push("/dashboard/order")}
                        className="bg-orange-500 hover:bg-orange-600"
                    >
                        Ver Meus Pedidos
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => router.push("/")}
                        className="ml-4"
                    >
                        Continuar Comprando
                    </Button>
                </div>
            </div>
        </div>
    );
} 