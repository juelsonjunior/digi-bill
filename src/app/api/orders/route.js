import { NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/service/firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16"
});

export async function POST(request) {
    try {
        const authHeader = request.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json(
                { error: "Não autorizado" },
                { status: 401 }
            );
        }

        const token = authHeader.split(" ")[1];
        const { paymentMethodId, items, total, address, userEmail } = await request.json();

        if (!paymentMethodId || !items || !total) {
            return NextResponse.json(
                { error: "Dados do pagamento incompletos" },
                { status: 400 }
            );
        }

        const paymentIntent = await stripe.paymentIntents.create({
            amount: Math.round(total * 100),
            currency: "brl",
            payment_method: paymentMethodId,
            confirm: true,
            return_url: "https://localhost:3000/checkout/success",
            metadata: {
                address: JSON.stringify(address),
            },
        });

        const orderData = {
            userId: token,
            userEmail,
            items,
            total,
            address,
            status: "paid",
            paymentIntentId: paymentIntent.id,
            createdAt: new Date().toISOString(),
        };

        const orderRef = await addDoc(collection(db, "orders"), orderData);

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
        const authHeader = request.headers.get('authorization');
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return NextResponse.json(
                { error: "Não autorizado" },
                { status: 401 }
            );
        }

        const token = authHeader.split(" ")[1];
        const isAdmin = request.nextUrl.searchParams.get('isAdmin') === 'true';

        const ordersQuery = query(
            collection(db, "orders"),
            orderBy("createdAt", "desc")
        );
        
        const querySnapshot = await getDocs(ordersQuery);
        let orders = querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        }));

        if (!isAdmin) {
            orders = orders.filter(order => order.userId === token);
        }

        return NextResponse.json(orders);
    } catch (error) {
        console.error("Erro ao buscar pedidos:", error);
        return NextResponse.json(
            { error: error.message || "Erro ao buscar pedidos" },
            { status: 500 }
        );
    }
} 