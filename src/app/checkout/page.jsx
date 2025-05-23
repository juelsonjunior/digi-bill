"use client";

import { useContext, useState, useEffect } from "react";
import { CartContext } from "@/context/cart";
import { formatPrice } from "@/utils/productFormatters";
import { loadStripe } from "@stripe/stripe-js";
import {
    Elements,
    CardElement,
    useStripe,
    useElements,
} from "@stripe/react-stripe-js";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useRouter } from "next/navigation";
import { Loading } from "@/components/loading";
import { toast } from "sonner";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/service/firebase";

// Substitua pela sua chave pública do Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

const CheckoutForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);
    const { productList, calcProductCart, clearCart } = useContext(CartContext);
    const { user, loading } = useAuthUser();
    const router = useRouter();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        address: "",
        city: "",
        phone: "",
    });
    const [userAddresses, setUserAddresses] = useState([]);
    const [selectedAddress, setSelectedAddress] = useState(null);

    // Carregar endereços do usuário
    useEffect(() => {
        const loadUserAddresses = async () => {
            if (user?.uid) {
                try {
                    const addressRef = doc(db, "addresses", user.uid);
                    const addressSnap = await getDoc(addressRef);

                    if (addressSnap.exists()) {
                        const addressData = addressSnap.data();
                        setUserAddresses([addressData]);
                        setSelectedAddress(addressData);

                        // Preencher o formData com o endereço selecionado
                        setFormData(prev => ({
                            ...prev,
                            address: addressData.neighborhood || "",
                            city: addressData.city || "",
                            phone: addressData.phone || "",
                        }));
                    }
                } catch (error) {
                    console.error("Erro ao carregar endereços:", error);
                    toast.error("Erro ao carregar endereços");
                }
            }
        };

        loadUserAddresses();
    }, [user?.uid]);

    // Verificar se há produtos no carrinho
    useEffect(() => {
        if (!loading && (productList.length === 0 || calcProductCart() === 0)) {
            // Não redirecionar se estiver na página de sucesso
            if (!window.location.pathname.includes('/checkout/success')) {
                toast.error("Adicione produtos ao carrinho antes de finalizar a compra");
                router.push("/product");
            }
        }
    }, [productList, calcProductCart, loading, router]);

    // Preencher dados do usuário automaticamente
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                name: user.name || "",
                email: user.email || "",
            }));
        }
    }, [user]);

    // Redirecionar se não estiver logado
    useEffect(() => {
        if (!loading && !user) {
            router.push("/login?callbackUrl=/checkout");
        }
    }, [user, loading, router]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setProcessing(true);
        setError(null);

        console.log("Estado do usuário:", user); // Debug
        console.log("Token do usuário:", user?.token); // Debug

        if (!stripe || !elements) {
            setError("Erro ao inicializar o Stripe");
            setProcessing(false);
            return;
        }

        // Verificar se o usuário está logado
        if (!user) {
            setError("Você precisa estar logado para finalizar a compra");
            setProcessing(false);
            return;
        }

        // Verificar se o usuário tem os dados necessários
        if (!user.email || !user.name) {
            setError("Dados do usuário incompletos");
            setProcessing(false);
            return;
        }

        try {
            const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
                type: "card",
                card: elements.getElement(CardElement),
                billing_details: {
                    name: formData.name,
                    email: formData.email,
                    address: {
                        line1: formData.address,
                        city: formData.city,
                        phone: formData.phone,
                    },
                },
            });

            if (stripeError) {
                setError(stripeError.message);
                setProcessing(false);
                return;
            }

            // Enviar para nossa API
            const response = await fetch("/api/orderApi", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${user.token}`
                },
                body: JSON.stringify({
                    paymentMethodId: paymentMethod.id,
                    items: productList,
                    total: calcProductCart(),
                    address: {
                        street: formData.address,
                        city: formData.city,
                        phone: formData.phone,
                    },
                    userEmail: user.email
                }),
            });

            if (!response.ok) {
                const errorData = await response.text();
                console.error("Erro na resposta da API:", errorData);
                throw new Error("Erro ao processar pagamento. Por favor, tente novamente.");
            }

            const data = await response.json();

            if (data.error) {
                throw new Error(data.error);
            }

            // Redirecionar para a página de sucesso usando window.location
            window.location.href = `/checkout/success?payment_intent=${data.paymentIntentId}`;
        } catch (error) {
            console.error("Erro no checkout:", error);
            setError(error.message || "Erro ao processar pagamento. Por favor, tente novamente.");
            setProcessing(false);
        }
    };

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleAddressChange = (address) => {
        setSelectedAddress(address);
        setFormData(prev => ({
            ...prev,
            address: address.neighborhood || "",
            city: address.city || "",
            phone: address.phone || "",
        }));
    };

    if (loading) {
        return <Loading className="h-screen" size="lg" />;
    }

    if (!user) {
        return null; // Não renderiza nada enquanto redireciona
    }

    return (
        <form onSubmit={handleSubmit} className="max-w-2xl mx-auto p-6">
            <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Informações Pessoais</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="block mb-2">Nome Completo</label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded text-white cursor-not-allowed"
                            required
                            readOnly
                            disabled
                        />
                    </div>
                    <div>
                        <label className="block mb-2">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full p-2 border rounded text-white cursor-not-allowed"
                            required
                            readOnly
                            disabled
                        />
                    </div>
                </div>
            </div>

            <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Endereço</h2>
                <div className="grid grid-cols-1 gap-4">
                    {userAddresses.length > 0 ? (
                        <div>
                            <label className="block mb-2">Selecione seu endereço</label>
                            <select
                                value={selectedAddress ? JSON.stringify(selectedAddress) : ""}
                                onChange={(e) => handleAddressChange(JSON.parse(e.target.value))}
                                className="w-full p-2 border rounded"
                                required
                            >
                                <option value="">Selecione um endereço</option>
                                {userAddresses.map((address, index) => (
                                    <option key={index} value={JSON.stringify(address)}>
                                        {address.neighborhood}, {address.city}
                                    </option>
                                ))}
                            </select>
                        </div>
                    ) : (
                        <div className="text-red-500">
                            Você precisa cadastrar um endereço no seu perfil antes de finalizar a compra.
                        </div>
                    )}
                </div>
            </div>

            <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Informações de Pagamento</h2>
                <div className="p-4 border rounded">
                    <CardElement
                        options={{
                            style: {
                                base: {
                                    fontSize: "16px",
                                    color: "#424770",
                                    "::placeholder": {
                                        color: "#aab7c4",
                                    },
                                },
                                invalid: {
                                    color: "#9e2146",
                                },
                            },
                        }}
                    />
                </div>
            </div>

            {error && (
                <div className="text-red-500 mb-4">
                    {error}
                </div>
            )}

            <div className="mb-6">
                <h2 className="text-2xl font-bold mb-4">Resumo do Pedido</h2>
                <div className="border-t pt-4">
                    {productList.map((product) => (
                        <div key={product.id} className="flex justify-between mb-2">
                            <span>{product.title} x {product.quantity}</span>
                            <span>{formatPrice(product.subtotal)}</span>
                        </div>
                    ))}
                    <div className="flex justify-between font-bold mt-4">
                        <span>Total</span>
                        <span>{formatPrice(calcProductCart())}</span>
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={!stripe || processing || productList.length === 0 || calcProductCart() === 0 || userAddresses.length === 0}
                className="w-full bg-orange-500 text-white py-3 rounded-lg disabled:opacity-50 disabled:cursor-progress"
            >
                {processing ? "Processando..." : "Finalizar Pagamento"}
            </button>
        </form>
    );
};

export default function Checkout() {
    const { loading } = useAuthUser();
    const { productList, calcProductCart } = useContext(CartContext);
    const router = useRouter();

    // Verificar se há produtos no carrinho
    useEffect(() => {
        if (!loading && (productList.length === 0 || calcProductCart() === 0)) {
            // Não redirecionar se estiver na página de sucesso
            if (!window.location.pathname.includes('/checkout/success')) {
                toast.error("Adicione produtos ao carrinho antes de finalizar a compra");
                router.push("/product");
            }
        }
    }, [productList, calcProductCart, loading, router]);

    if (loading) {
        return <Loading className="h-screen" size="lg" />;
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>
            <Elements stripe={stripePromise}>
                <CheckoutForm />
            </Elements>
        </div>
    );
} 