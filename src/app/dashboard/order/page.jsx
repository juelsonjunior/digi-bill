"use client";

import { useState, useEffect } from "react";
import { Loading } from "@/components/loading";
import { formatPrice } from "@/utils/productFormatters";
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
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Eye, ChevronDown } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const { user } = useAuthUser();
    const router = useRouter();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setError(null);
                const response = await fetch("/api/orderApi?isAdmin=true", {
                    headers: {
                        Authorization: `Bearer ${user?.token}`,
                    },
                });

                if (!response.ok) {
                    const errorData = await response.json();
                    throw new Error(errorData.error || `Erro ao buscar pedidos: ${response.status}`);
                }

                const data = await response.json();
                setOrders(data);
            } catch (error) {
                console.error("Erro ao buscar pedidos:", error);
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        if (user?.isAdmin) {
            fetchOrders();
        }
    }, [user]);

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        setOpenDialog(true);
    };

    const columns = [
        {
            accessorKey: "userEmail",
            header: "Email do Cliente",
        },
        {
            accessorKey: "createdAt",
            header: "Data",
            cell: ({ row }) => new Date(row.getValue("createdAt")).toLocaleDateString(),
        },
        {
            accessorKey: "status",
            header: "Status",
            cell: ({ row }) => {
                const status = row.getValue("status");
                return (
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold
                        ${status === 'paid' ? 'bg-green-100 text-green-800' :
                            status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                'bg-red-100 text-red-800'}`}>
                        {status === 'paid' ? 'Pago' :
                            status === 'pending' ? 'Pendente' : 'Cancelado'}
                    </span>
                );
            },
        },
        {
            accessorKey: "total",
            header: "Total",
            cell: ({ row }) => formatPrice(row.getValue("total")),
        },
        {
            id: "actions",
            header: "Ações",
            cell: ({ row }) => (
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleViewOrder(row.original)}
                >
                    <Eye className="h-4 w-4 mr-2" />
                    Ver Detalhes
                </Button>
            ),
        },
    ];

    const [sorting, setSorting] = useState([]);
    const [columnFilters, setColumnFilters] = useState([]);
    const [columnVisibility, setColumnVisibility] = useState({});
    const [rowSelection, setRowSelection] = useState({});

    const table = useReactTable({
        data: orders,
        columns,
        onSortingChange: setSorting,
        onColumnFiltersChange: setColumnFilters,
        getCoreRowModel: getCoreRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
        getSortedRowModel: getSortedRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        onColumnVisibilityChange: setColumnVisibility,
        onRowSelectionChange: setRowSelection,
        state: { sorting, columnFilters, columnVisibility, rowSelection },
    });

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
        <div className="w-full">
            <div className="flex items-center justify-between py-4">
                <Input
                    placeholder="Filtrar por email..."
                    value={table.getColumn("userEmail")?.getFilterValue() ?? ""}
                    onChange={(event) =>
                        table.getColumn("userEmail")?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm"
                />
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline">
                            Colunas <ChevronDown className="ml-2 h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {table
                            .getAllColumns()
                            .filter((column) => column.getCanHide())
                            .map((column) => (
                                <DropdownMenuCheckboxItem
                                    key={column.id}
                                    className="capitalize"
                                    checked={column.getIsVisible()}
                                    onCheckedChange={(value) =>
                                        column.toggleVisibility(!!value)
                                    }
                                >
                                    {column.id}
                                </DropdownMenuCheckboxItem>
                            ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((headerGroup) => (
                            <TableRow key={headerGroup.id}>
                                {headerGroup.headers.map((header) => (
                                    <TableHead key={header.id}>
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(
                                                header.column.columnDef.header,
                                                header.getContext()
                                            )}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>
                    <TableBody>
                        {table.getRowModel().rows.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow
                                    key={row.id}
                                    data-state={row.getIsSelected() && "selected"}
                                >
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id}>
                                            {flexRender(
                                                cell.column.columnDef.cell,
                                                cell.getContext()
                                            )}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={columns.length}
                                    className="h-24 text-center"
                                >
                                    Sem resultados.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
            <div className="flex items-center justify-end space-x-2 py-4">
                <div className="flex-1 text-sm text-muted-foreground">
                    {table.getFilteredSelectedRowModel().rows.length} de{" "}
                    {table.getFilteredRowModel().rows.length} selecionados.
                </div>
                <div className="space-x-2">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.previousPage()}
                        disabled={!table.getCanPreviousPage()}
                    >
                        Anterior
                    </Button>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => table.nextPage()}
                        disabled={!table.getCanNextPage()}
                    >
                        Próxima
                    </Button>
                </div>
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
