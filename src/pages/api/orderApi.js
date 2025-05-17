import { NextResponse } from "next/server";
import Stripe from "stripe";
import { db } from "@/service/firebase";
import { collection, addDoc, getDocs, query, orderBy, doc, getDoc } from "firebase/firestore";

// Inicializa o Stripe com a chave secreta
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2023-10-16"
});

export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            // Verificar o token do usuário
            const authHeader = req.headers.authorization;
            if (!authHeader || !authHeader.startsWith("Bearer ")) {
                return res.status(401).json({ error: "Não autorizado" });
            }

            const token = authHeader.split(" ")[1];
            const { paymentMethodId, items, total, address, userEmail } = req.body;

            if (!paymentMethodId || !items || !total) {
                return res.status(400).json({ error: "Dados do pagamento incompletos" });
            }

            // Criar o pedido no Stripe
            const paymentIntent = await stripe.paymentIntents.create({
                amount: Math.round(total * 100), // Stripe usa centavos
                currency: "brl",
                payment_method: paymentMethodId,
                confirm: true,
                return_url: "https://localhost:3000/checkout/success",
                metadata: {
                    address: JSON.stringify(address),
                },
            });

            // Salvar o pedido no Firebase
            const orderData = {
                userId: token,
                userEmail: userEmail,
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

            return res.status(200).json({
                success: true,
                paymentIntentId: paymentIntent.id,
                orderId: orderRef.id
            });
        } catch (error) {
            console.error("Erro ao processar pagamento:", error);
            return res.status(500).json({ error: error.message || "Erro ao processar pagamento" });
        }
    } else if (req.method === 'GET') {
        try {
            console.log("Iniciando busca de pedidos...");
            
            // Buscar todos os pedidos do Firebase ordenados por data
            const ordersQuery = query(
                collection(db, "orders"),
                orderBy("createdAt", "desc")
            );
            
            const querySnapshot = await getDocs(ordersQuery);
            console.log(`Encontrados ${querySnapshot.docs.length} pedidos`);

            const orders = [];
            
            for (const doc of querySnapshot.docs) {
                try {
                    const orderData = doc.data();
                    console.log("Dados do pedido:", orderData);

                    // Buscar dados do usuário
                    if (orderData.userId) {
                        console.log("Buscando usuário com ID:", orderData.userId);
                        const userDoc = await getDoc(doc(db, "users", orderData.userId));
                        
                        if (userDoc.exists()) {
                            const userData = userDoc.data();
                            console.log("Dados do usuário encontrados:", userData);
                            orders.push({
                                id: doc.id,
                                ...orderData,
                                userEmail: userData.email || 'Email não encontrado'
                            });
                        } else {
                            console.log("Usuário não encontrado para o ID:", orderData.userId);
                            orders.push({
                                id: doc.id,
                                ...orderData,
                                userEmail: 'Usuário não encontrado'
                            });
                        }
                    } else {
                        console.log("Pedido sem userId:", doc.id);
                        orders.push({
                            id: doc.id,
                            ...orderData,
                            userEmail: 'ID do usuário não encontrado'
                        });
                    }
                } catch (error) {
                    console.error(`Erro ao processar pedido ${doc.id}:`, error);
                    orders.push({
                        id: doc.id,
                        ...doc.data(),
                        userEmail: 'Erro ao buscar usuário'
                    });
                }
            }

            console.log("Pedidos processados:", orders);
            return res.status(200).json(orders);
        } catch (error) {
            console.error("Erro ao buscar pedidos:", error);
            return res.status(500).json({ 
                error: error.message || "Erro ao buscar pedidos",
                details: error.stack
            });
        }
    } else {
        return res.status(405).json({ error: "Método não permitido" });
    }
} 