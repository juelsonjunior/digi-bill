import { NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/service/firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";

// Inicializa o Stripe com a chave secreta
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16"
});

export async function POST(request) {
    try {
        // Verificar o token do usuário
        const authHeader = request.headers.get("authorization");
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json(
                { error: "Não autorizado" },
                { status: 401 }
            );
        }

        const token = authHeader.split(" ")[1];
        const body = await request.json();
        const { paymentMethodId, items, total, address } = body;

        if (!paymentMethodId || !items || !total) {
            return NextResponse.json(
                { error: "Dados do pagamento incompletos" },
                { status: 400 }
            );
        }

        // Criar o pedido no Stripe
        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(total * 100), // Stripe usa centavos
            currency: "brl",
            payment_method: paymentMethodId,
            confirm: true,
            return_url: "https://localhost:3000/dashboard/order/success",
            metadata: {
                address: JSON.stringify(address),
            },
        });

        // Salvar o pedido no Firebase
        const orderData = {
            userId: token,
            items: items,
            total: total,
            address: address,
            status: "paid",
            paymentIntentId: paymentIntent.id,
            createdAt: new Date().toISOString(),
        };

        console.log("Salvando pedido no Firebase:", orderData);
        const orderRef = await addDoc(collection(db, "orders"), orderData);
        console.log("Pedido salvo com ID:", orderRef.id);

        return NextResponse.json({
            success: true,
            paymentIntentId: paymentIntent.id,
            orderId: orderRef.id
        });
    } catch (error) {
        console.error("Erro ao processar pagamento:", error);
        return NextResponse.json(
            { error: error.message || "Erro ao processar pagamento" },
            { status: 500 }
        );
    }
}

export async function GET(request) {
    try {
        // Buscar todos os pedidos do Firebase ordenados por data
        const ordersQuery = query(
            collection(db, "orders"),
            orderBy("createdAt", "desc")
        );
        
        const querySnapshot = await getDocs(ordersQuery);
        const orders = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        console.log("Pedidos encontrados:", orders);
        return NextResponse.json(orders);
    } catch (error) {
        console.error("Erro ao buscar pedidos:", error);
        return NextResponse.json(
            { error: error.message || "Erro ao buscar pedidos" },
            { status: 500 }
        );
    }
} 