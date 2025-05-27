'use client';

import React, { useState, useEffect } from 'react';
import { useAuthUser } from '@/hooks/useAuthUser';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { formatPrice } from '@/utils/productFormatters';
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const SalesReport = () => {
    const { user, loading: authLoading } = useAuthUser();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await fetch('/api/orderApi?isAdmin=true', {
                    headers: {
                        'Authorization': `Bearer ${user?.token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Erro ao buscar pedidos');
                }

                const data = await response.json();
                setOrders(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (user?.token) {
            fetchOrders();
        }
    }, [user]);

    const totalVendas = orders.reduce((acc, order) => acc + order.total, 0);
    const totalPedidos = orders.length;

    const generatePDF = () => {
        const doc = new jsPDF();

        // Título do relatório
        doc.setFontSize(20);
        doc.text('Relatório de Vendas', 14, 20);

        // Data de geração
        doc.setFontSize(12);
        doc.text(`Gerado em: ${format(new Date(), 'dd/MM/yyyy HH:mm', { locale: ptBR })}`, 14, 30);

        // Resumo
        doc.setFontSize(14);
        doc.text('Resumo', 14, 40);
        doc.setFontSize(12);
        doc.text(`Total de Vendas: ${formatPrice(totalVendas)}`, 14, 50);
        doc.text(`Total de Pedidos: ${totalPedidos}`, 14, 60);

        // Tabela de pedidos
        const tableColumn = ["Data", "Cliente", "Status", "Total"];
        const tableRows = orders.map(order => [
            format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR }),
            order.userEmail,
            order.status === 'paid' ? 'Pago' : 'Pendente',
            formatPrice(order.total)
        ]);

        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 70,
            theme: 'grid',
            styles: {
                fontSize: 10,
                cellPadding: 3,
            },
            headStyles: {
                fillColor: [41, 128, 185],
                textColor: 255,
                fontStyle: 'bold',
            },
        });

        // Salvar o PDF
        doc.save('relatorio-vendas.pdf');
    };

    if (authLoading || loading) {
        return <div className="p-8">Carregando...</div>;
    }

    if (error) {
        return <div className="p-8 text-red-500">Erro: {error}</div>;
    }

    if (!user?.isAdmin) {
        return <div className="p-8 text-red-500">Acesso não autorizado</div>;
    }

    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">Relatório de Vendas</h1>
                <Button onClick={generatePDF} className="flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Baixar PDF
                </Button>
            </div>

            <div className="grid gap-4 md:grid-cols-2 mb-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Total de Vendas</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">
                            {formatPrice(totalVendas)}
                        </p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Total de Pedidos</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{totalPedidos}</p>
                    </CardContent>
                </Card>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Histórico de Pedidos</CardTitle>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Data</TableHead>
                                <TableHead>Cliente</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Total</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell>
                                        {format(new Date(order.createdAt), 'dd/MM/yyyy HH:mm', { locale: ptBR })}
                                    </TableCell>
                                    <TableCell>{order.userEmail}</TableCell>
                                    <TableCell>
                                        <span className={`px-2 py-1 rounded-full text-sm ${order.status === 'paid' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                            }`}>
                                            {order.status === 'paid' ? 'Pago' : 'Pendente'}
                                        </span>
                                    </TableCell>
                                    <TableCell>{formatPrice(order.total)}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
};

export default SalesReport;
