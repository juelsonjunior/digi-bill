"use client";

import { useState, useEffect } from "react";
import { Loading } from "@/components/loading";
import { formatPrice } from "@/utils/productFormatters";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setError(null);
                const response = await fetch("/api/orderApi");

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || `Erro ao buscar pedidos: ${response.status}`);
                }

                const data = await response.json();
                console.log("Dados recebidos da API:", data);
                setOrders(data);
            } catch (error) {
                console.error("Erro ao buscar pedidos:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const filteredOrders = orders.filter(order => {
        const searchLower = searchTerm.toLowerCase();
        return (
            order.userEmail.toLowerCase().includes(searchLower) ||
            order.status.toLowerCase().includes(searchLower) ||
            formatPrice(order.total).toLowerCase().includes(searchLower)
        );
    });

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setOpenDialog(true);
    };

    if (loading) {
        return <Loading className="h-screen" size="lg" />;
    }

    if (error) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded relative" role="alert">
                    <strong className="font-bold">Erro!</strong>
                    <span className="block sm:inline"> {error}</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-3xl font-bold">Pedidos</h1>
                <div className="flex items-center gap-4">
                    <Input
                        placeholder="Buscar por email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="max-w-sm"
                    />
                </div>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Email do Cliente</TableHead>
                            <TableHead>Data</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Total</TableHead>
                            <TableHead>Ações</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredOrders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-4">
                                    Nenhum pedido encontrado
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredOrders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell>{order.userEmail}</TableCell>
                                    <TableCell>
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold
                                            ${order.status === 'paid' ? 'bg-green-100 text-green-800' :
                                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    'bg-red-100 text-red-800'}`}>
                                            {order.status === 'paid' ? 'Pago' :
                                                order.status === 'pending' ? 'Pendente' : 'Cancelado'}
                                        </span>
                                    </TableCell>
                                    <TableCell>{formatPrice(order.total)}</TableCell>
                                    <TableCell>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => handleViewOrder(order)}
                                        >
                                            <Eye className="h-4 w-4 mr-2" />
                                            Ver Detalhes
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>

            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>Detalhes do Pedido</DialogTitle>
                    </DialogHeader>
                    {selectedOrder && (
                        <div className="space-y-8">
                            {/* Detalhes do Pedido */}
                            <div>
                                <div className="bg-slate-50/10 p-4 rounded-lg space-y-2">
                                    <p className="flex items-center gap-2">
                                        <span className="text-gray-500 min-w-[80px]">Status:</span>
                                        <span className={`px-2 py-1 rounded-full text-sm font-medium ${selectedOrder.status === "paid"
                                            ? "bg-green-100 text-green-800"
                                            : "bg-yellow-100 text-yellow-800"
                                            }`}>
                                            {selectedOrder.status === "paid" ? "Pago" : "Pendente"}
                                        </span>
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-gray-500 min-w-[80px]">Data de compra:</span>
                                        <span>{new Date(selectedOrder.createdAt).toLocaleString()}</span>
                                    </p>
                                    <p className="flex items-center gap-2">
                                        <span className="text-gray-500 min-w-[80px]">Total pago:</span>
                                        <span className="font-semibold">{formatPrice(selectedOrder.total)}</span>
                                    </p>
                                </div>
                            </div>

                            {/* Produtos */}
                            <div>
                                <h3 className="text-lg font-semibold mb-4">Produtos Comprados</h3>
                                <div className="space-y-3">
                                    {selectedOrder.items.map((item, index) => (
                                        <div key={index} className="bg-slate-50/10 p-4 rounded-lg">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <p className="font-medium">{item.title || 'Produto sem nome'}</p>
                                                    <p className="text-sm text-gray-500">{item.quantity} unidade{item.quantity > 1 ? 's' : ''}</p>
                                                </div>
                                                <span className="text-gray-600 font-medium">
                                                    {formatPrice(item.subtotal)}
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
                                    {selectedOrder.address ? (
                                        <>
                                            <p className="flex items-center gap-2">
                                                <span className="text-gray-500 min-w-[80px]">Endereço:</span>
                                                <span>{selectedOrder.address.street}</span>
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <span className="text-gray-500 min-w-[80px]">Cidade:</span>
                                                <span>{selectedOrder.address.city}</span>
                                            </p>
                                            <p className="flex items-center gap-2">
                                                <span className="text-gray-500 min-w-[80px]">CEP:</span>
                                                <span>{selectedOrder.address.postalCode}</span>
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
                                    <p>{selectedOrder.userEmail}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>
        </div>
    );
}
