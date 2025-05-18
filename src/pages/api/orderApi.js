import { NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/service/firebase";
import { collection, addDoc, getDocs, query, orderBy } from "firebase/firestore";

// Inicializa o Stripe com a chave secreta
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16"
});

export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({ error: "Não autorizado" });
            }

            const token = authHeader.split(" ")[1];
            const { paymentMethodId, items, total, address, userEmail } = req.body;

            if (!paymentMethodId || !items || !total) {
                return res.status(400).json({ error: "Dados do pagamento incompletos" });
            }

            // Criar pagamento no Stripe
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

            // Salvar pedido no Firebase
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

            return res.status(200).json({
                success: true,
                paymentIntentId: paymentIntent.id,
                orderId: orderRef.id
            });
        } catch (error) {
            console.error("Erro ao processar pagamento:", error);
            return res.status(500).json({ error: error.message || "Erro ao processar pagamento" });
        }
    } 
    
    if (req.method === 'GET') {
        try {
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({ error: "Não autorizado" });
            }

            const token = authHeader.split(" ")[1];
            const isAdmin = req.query.isAdmin === 'true';

            // Buscar pedidos ordenados por data
            const ordersQuery = query(
                collection(db, "orders"),
                orderBy("createdAt", "desc")
            );
            
            const querySnapshot = await getDocs(ordersQuery);
            let orders = querySnapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            // Se não for admin, filtra apenas os pedidos do usuário
            if (!isAdmin) {
                orders = orders.filter(order => order.userId === token);
            }

            return res.status(200).json(orders);
        } catch (error) {
            console.error("Erro ao buscar pedidos:", error);
            return res.status(500).json({ 
                error: error.message || "Erro ao buscar pedidos"
            });
        }
    }

    return res.status(405).json({ error: "Método não permitido" });
} 