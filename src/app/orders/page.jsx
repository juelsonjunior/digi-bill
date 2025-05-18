"use client";

import { useEffect, useState } from "react";
import { useAuthUser } from "@/hooks/useAuthUser";
import { useRouter } from "next/navigation";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { formatPrice } from "@/utils/productFormatters";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuthUser();
    const router = useRouter();

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    useEffect(() => {
        if (!user) {
            router.push('/');
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await fetch("/api/orderApi", {
                    headers: {
                        Authorization: `Bearer ${user?.token}`,
                    },
                });
                const data = await response.json();
                setOrders(data);
            } catch (error) {
                console.error("Erro ao buscar pedidos:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, [user, router]);

    if (!user) {
        return null;
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Meus Pedidos</h1>

            {orders.length === 0 ? (
                <div className="text-center py-8">
                    <p className="text-gray-600">Você ainda não fez nenhum pedido.</p>
                </div>
            ) : (
                <div className="rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Data</TableHead>
                                <TableHead>Total</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Método de Pagamento</TableHead>
                                <TableHead className="text-right">Ações</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell>{formatDate(order.createdAt)}</TableCell>
                                    <TableCell>{formatPrice(order.total)}</TableCell>
                                    <TableCell>
                                        <span
                                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${order.status === "paid"
                                                ? "bg-green-100 text-green-800"
                                                : "bg-yellow-100 text-yellow-800"
                                                }`}
                                        >
                                            {order.status === "paid" ? "Pago" : "Pendente"}
                                        </span>
                                    </TableCell>
                                    <TableCell>Cartão de Crédito</TableCell>
                                    <TableCell className="text-right">
                                        <Dialog>
                                            <DialogTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <Eye className="h-4 w-4" />
                                                </Button>
                                            </DialogTrigger>
                                            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
                                                <DialogHeader>
                                                    <DialogTitle>Detalhes do Pedido</DialogTitle>
                                                </DialogHeader>
                                                <div className="space-y-8">
                                                    {/* Detalhes do Pedido */}
                                                    <div>
                                                        <div className="bg-slate-50/10 p-4 rounded-lg space-y-2">
                                                            <p className="flex items-center gap-2">
                                                                <span className="text-gray-500 min-w-[80px]">Status:</span>
                                                                <span className={`px-2 py-1 rounded-full text-sm font-medium ${order.status === "paid"
                                                                    ? "bg-green-100 text-green-800"
                                                                    : "bg-yellow-100 text-yellow-800"
                                                                    }`}>
                                                                    {order.status === "paid" ? "Pago" : "Pendente"}
                                                                </span>
                                                            </p>
                                                            <p className="flex items-center gap-2">
                                                                <span className="text-gray-500 min-w-[80px]">Data de compra:</span>
                                                                <span>{formatDate(order.createdAt)}</span>
                                                            </p>
                                                            <p className="flex items-center gap-2">
                                                                <span className="text-gray-500 min-w-[80px]">Total pago:</span>
                                                                <span className="font-semibold">{formatPrice(order.total)}</span>
                                                            </p>
                                                        </div>
                                                    </div>

                                                    {/* Produtos */}
                                                    <div>
                                                        <h3 className="text-lg font-semibold mb-4">Produtos Comprados</h3>
                                                        <div className="space-y-3">
                                                            {order.items && order.items.map((item, index) => (
                                                                <div key={index} className="bg-slate-50/10 p-4 rounded-lg">
                                                                    <div className="flex items-center justify-between">
                                                                        <div className="flex items-center gap-4">
                                                                            <p className="font-medium">{item.title || 'Produto sem nome'}</p>
                                                                            <p className="text-sm text-gray-500">{item.quantity} unidade{item.quantity > 1 ? 's' : ''}</p>
                                                                        </div>
                                                                        <span className="text-gray-600 font-medium">
                                                                            {formatPrice(item.price * item.quantity)}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>

                                                    {/* Endereço */}
                                                    <div>
                                                        <h3 className="text-lg font-semibold mb-4">Endereço de Entrega</h3>
                                                        <div className="bg-slate-50/10 p-4 rounded-lg space-y-2">
                                                            {order.address ? (
                                                                <>
                                                                    <p className="flex items-center gap-2">
                                                                        <span className="text-gray-500 min-w-[80px]">Endereço:</span>
                                                                        <span>{order.address.street}, {order.address.number}</span>
                                                                    </p>
                                                                    {order.address.complement && (
                                                                        <p className="flex items-center gap-2">
                                                                            <span className="text-gray-500 min-w-[80px]">Complemento:</span>
                                                                            <span>{order.address.complement}</span>
                                                                        </p>
                                                                    )}
                                                                    <p className="flex items-center gap-2">
                                                                        <span className="text-gray-500 min-w-[80px]">Cidade:</span>
                                                                        <span>{order.address.city}</span>
                                                                    </p>
                                                                    <p className="flex items-center gap-2">
                                                                        <span className="text-gray-500 min-w-[80px]">CEP:</span>
                                                                        <span>{order.address.postalCode}</span>
                                                                    </p>
                                                                </>
                                                            ) : (
                                                                <p className="text-gray-500">Endereço não disponível</p>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {/* Informações Adicionais */}
                                                    <div className="grid grid-cols-2 gap-4 bg-slate-50/10 p-4 rounded-lg">
                                                        <div>
                                                            <h4 className="text-sm font-medium text-gray-500 mb-2">Método de Pagamento</h4>
                                                            <p>Cartão de Crédito</p>
                                                        </div>
                                                        <div>
                                                            <h4 className="text-sm font-medium text-gray-500 mb-2">Email</h4>
                                                            <p>{order.userEmail}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </DialogContent>
                                        </Dialog>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            )}
        </div>
    );
}
