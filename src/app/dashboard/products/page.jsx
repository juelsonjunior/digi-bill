"use client"

import React, { useEffect, useState } from "react"
import {
    ColumnFiltersState,
    SortingState,
    VisibilityState,
    flexRender,
    getCoreRowModel,
    getFilteredRowModel,
    getPaginationRowModel,
    getSortedRowModel,
    useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal, Plus, Image as ImageIcon, Trash2 } from "lucide-react"
import { collection, getDocs, updateDoc, doc, deleteDoc, setDoc } from "firebase/firestore"
import { db, storage } from "@/service/firebase"
import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage"
import { toast } from "sonner"
import { useAuthUser } from "@/hooks/useAuthUser"
import axios from 'axios'

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog"
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from "@/components/ui/tabs"
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image"
import { formatPrice } from "@/utils/productFormatters"

export default function ProductsPage() {
    const { user } = useAuthUser()
    const [data, setData] = useState([])
    const [editingItem, setEditingItem] = useState(null)
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState(null)
    const [imagePreview, setImagePreview] = useState("")
    const [openDialog, setOpenDialog] = useState(false)
    const [loading, setLoading] = useState(false)
    const [isNewProduct, setIsNewProduct] = useState(false)
    const [category, setCategory] = useState("")
    const [categories, setCategories] = useState([])
    const [errors, setErrors] = useState({})
    const [avaliation, setAvaliation] = useState("")
    let imageName = ""

    useEffect(() => {
        const fetchData = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "products"))
                const fetchedData = querySnapshot.docs.map((doc) => ({
                    id: doc.id,
                    ...doc.data(),
                }))
                setData(fetchedData)
            } catch (error) {
                console.error("Erro ao buscar produtos:", error);
                toast.error("Erro ao buscar produtos");
            }
        }
        fetchData()
    }, [])

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get('/api/categories');
                setCategories(response.data);
            } catch (error) {
                console.error("Erro ao buscar categorias:", error);
                toast.error('Erro ao buscar categorias');
            }
        };
        fetchCategories();
    }, []);

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setImage(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setImagePreview(reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleImageUpload = async (file) => {
        if (!file) return;

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await axios.post('/api/upload?type=products', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.fileName) {
                return response.data.fileName;
            }
            throw new Error('Nome do arquivo não recebido');
        } catch (error) {
            console.error('Erro no upload:', error);
            throw new Error('Erro ao fazer upload da imagem');
        }
    };

    const validateForm = () => {
        const newErrors = {}

        if (!title.trim()) {
            newErrors.title = "O título é obrigatório"
        }

        if (!price) {
            newErrors.price = "O preço é obrigatório"
        } else if (isNaN(price) || parseFloat(price) <= 0) {
            newErrors.price = "O preço deve ser maior que zero"
        }

        if (!avaliation) {
            newErrors.avaliation = "A avaliação é obrigatória"
        } else if (isNaN(avaliation) || parseFloat(avaliation) < 1 || parseFloat(avaliation) > 5) {
            newErrors.avaliation = "A avaliação deve ser entre 1 e 5"
        }

        if (isNewProduct && !image) {
            newErrors.image = "A imagem é obrigatória"
        }

        if (!category) {
            newErrors.category = "A categoria é obrigatória"
        }

        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSave = async (item) => {
        if (!validateForm()) {
            return
        }

        setLoading(true)
        try {
            if (isNewProduct) {
                let imageName = ""
                try {
                    imageName = await handleImageUpload(image)
                } catch (uploadError) {
                    console.error("Erro ao enviar a imagem:", uploadError)
                    toast.error("Erro ao enviar a imagem. Tente novamente.")
                    setLoading(false)
                    return
                }

                try {
                    const productRef = doc(collection(db, "products"))
                    const productData = {
                        title,
                        description,
                        price: parseFloat(price),
                        avaliation: parseFloat(avaliation),
                        imageName,
                        createdAt: new Date(),
                        updatedAt: new Date(),
                        category: category,
                    }

                    await setDoc(productRef, productData)
                    const querySnapshot = await getDocs(collection(db, "products"))
                    const fetchedData = querySnapshot.docs.map((doc) => ({
                        id: doc.id,
                        ...doc.data(),
                    }))
                    setData(fetchedData)
                    toast.success("Produto cadastrado com sucesso!")
                    setOpenDialog(false)
                    resetForm()
                } catch (dbError) {
                    console.error("Erro ao salvar produto:", dbError)
                    toast.error("Erro ao salvar produto. Tente novamente.")
                }
            } else {
                const productRef = doc(db, "products", item.id)
                const updateData = {
                    title,
                    description,
                    price: parseFloat(price),
                    avaliation: parseFloat(avaliation),
                    updatedAt: new Date(),
                    category: category,
                }

                if (image) {
                    try {
                        const imageName = await handleImageUpload(image)
                        updateData.imageName = imageName
                    } catch (uploadError) {
                        console.error("Erro ao enviar a nova imagem:", uploadError)
                        toast.error("Erro ao enviar a nova imagem. Tente novamente.")
                        setLoading(false)
                        return
                    }
                }

                try {
                    await updateDoc(productRef, updateData)
                    const newData = data.map((d) =>
                        d.id === item.id ? { ...d, ...updateData } : d
                    )
                    setData(newData)
                    toast.success("Produto atualizado com sucesso!")
                    setOpenDialog(false)
                    resetForm()
                } catch (dbError) {
                    console.error("Erro ao atualizar produto:", dbError)
                    toast.error("Erro ao atualizar produto. Tente novamente.")
                }
            }
        } catch (error) {
            console.error("Erro ao salvar produto:", error)
            toast.error(`Erro ao salvar produto: ${error.message}`)
        } finally {
            setLoading(false)
        }
    }

    const handleDelete = async (item) => {
        if (window.confirm("Tem certeza que deseja excluir este produto?")) {
            try {
                await deleteDoc(doc(db, "products", item.id));
                const newData = data.filter((d) => d.id !== item.id);
                setData(newData);
                toast.success("Produto excluído com sucesso!");
            } catch (error) {
                console.error("Erro ao excluir produto:", error);
                toast.error(error.message);
            }
        }
    };

    const resetForm = () => {
        setTitle("")
        setDescription("")
        setPrice("")
        setImage(null)
        setImagePreview("")
        setCategory("")
        setAvaliation("")
        setEditingItem(null)
        setErrors({})
    }

    const handleNewProduct = () => {
        setIsNewProduct(true)
        resetForm()
        setOpenDialog(true)
    }

    const handleEdit = (product) => {
        console.log("Editando produto:", product)
        setEditingItem(product)
        setTitle(product.title || "")
        setDescription(product.description || "")
        setPrice(product.price ? product.price.toString() : "")
        setAvaliation(product.avaliation ? product.avaliation.toString() : "")
        setImagePreview(product.imageName ? `/products/${product.imageName}` : "")
        setIsNewProduct(false)
        setOpenDialog(true)
        setCategory(product.category || "")
    }

    const columns = [
        {
            id: "select",
            header: ({ table }) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && "indeterminate")
                    }
                    onCheckedChange={(value) =>
                        table.toggleAllPageRowsSelected(!!value)
                    }
                    aria-label="Select all"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            ),
        },
        {
            accessorKey: "imageName",
            header: "Imagem",
            cell: ({ row }) => {
                const imageName = row.getValue("imageName")
                return (
                    <div className="flex items-center justify-center">
                        {imageName ? (
                            <Image
                                src={`/products/${imageName}`}
                                alt="Produto"
                                width={40}
                                height={40}
                                className="h-10 w-10 rounded-full object-cover"
                            />
                        ) : (
                            <ImageIcon className="h-10 w-10 text-muted-foreground" />
                        )}
                    </div>
                )
            },
        },
        {
            accessorKey: "title",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Titulo <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => <div>{row.getValue("title")}</div>,
        },
        {
            accessorKey: "price",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Preço <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => {
                const price = row.getValue("price")
                // Garantir que o preço seja um número
                const priceNumber = typeof price === 'string' ? parseFloat(price) : price

                return <div>{formatPrice(priceNumber)}</div>
            },
        },
        {
            accessorKey: "avaliation",
            header: ({ column }) => (
                <Button
                    variant="ghost"
                    onClick={() =>
                        column.toggleSorting(column.getIsSorted() === "asc")
                    }
                >
                    Avaliação <ArrowUpDown className="ml-2 h-4 w-4" />
                </Button>
            ),
            cell: ({ row }) => {
                const avaliation = row.getValue("avaliation")
                return <div>{avaliation}</div>
            },
        },
        {
            id: "actions",
            header: "Acções",
            cell: ({ row }) => (
                <div className="flex gap-2">
                    <Button
                        variant="ghost"
                        className="h-8 w-8 p-0"
                        onClick={() => handleEdit(row.original)}
                    >
                        <MoreHorizontal />
                    </Button>
                    <Button
                        variant="ghost"
                        className="h-8 w-8 p-0 text-destructive"
                        onClick={() => handleDelete(row.original)}
                    >
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
            ),
        },
    ]

    const [sorting, setSorting] = useState([])
    const [columnFilters, setColumnFilters] = useState([])
    const [columnVisibility, setColumnVisibility] = useState({})
    const [rowSelection, setRowSelection] = useState({})

    const table = useReactTable({
        data,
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
    })

    return (
        <div className="w-full">
            <div className="flex items-center justify-between py-4">
                <Input
                    placeholder="Filtrar por titulo..."
                    value={table.getColumn("title")?.getFilterValue() ?? ""}
                    onChange={(event) =>
                        table.getColumn("title")?.setFilterValue(event.target.value)
                    }
                    className="max-w-sm"
                />
                <div className="flex items-center gap-2">
                    <Button onClick={handleNewProduct}>
                        <Plus className="mr-2 h-4 w-4" />
                        Novo Produto
                    </Button>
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

            {/* DIALOG DE EDIÇÃO */}
            <Dialog open={openDialog} onOpenChange={setOpenDialog}>
                <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{isNewProduct ? "Novo Produto" : "Editar Produto"}</DialogTitle>
                    </DialogHeader>
                    <Card>
                        <CardHeader>
                            <CardTitle>Detalhes do Produto</CardTitle>
                            <CardDescription>
                                {isNewProduct ? "Cadastre um novo produto." : "Edite os dados do produto."}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="space-y-1">
                                <Label htmlFor="name">Titulo</Label>
                                <Input
                                    id="name"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className={errors.title ? "border-red-500" : ""}
                                />
                                {errors.title && (
                                    <p className="text-sm text-red-500">{errors.title}</p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="description">Descrição</Label>
                                <Textarea
                                    id="description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="price">Preço</Label>
                                <Input
                                    id="price"
                                    type="number"
                                    step="0.01"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    className={errors.price ? "border-red-500" : ""}
                                />
                                {errors.price && (
                                    <p className="text-sm text-red-500">{errors.price}</p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="avaliation">Avaliação</Label>
                                <Input
                                    id="avaliation"
                                    type="number"
                                    min="1"
                                    max="5"
                                    step="1"
                                    value={avaliation}
                                    onChange={(e) => setAvaliation(e.target.value)}
                                    className={errors.avaliation ? "border-red-500" : ""}
                                />
                                {errors.avaliation && (
                                    <p className="text-sm text-red-500">{errors.avaliation}</p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="category">Categoria</Label>
                                <select
                                    id="category"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className={`w-full border rounded-md p-2 ${errors.category ? "border-red-500" : ""}`}
                                >
                                    <option value="">Selecione uma categoria</option>
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                                    ))}
                                </select>
                                {errors.category && (
                                    <p className="text-sm text-red-500">{errors.category}</p>
                                )}
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="image">Imagem</Label>
                                <div className="flex items-center gap-4">
                                    {imagePreview && (
                                        <img
                                            src={imagePreview}
                                            alt="Preview"
                                            className="h-20 w-20 rounded-md object-cover"
                                        />
                                    )}
                                    <Input
                                        id="image"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className={`cursor-pointer ${errors.image ? "border-red-500" : ""}`}
                                    />
                                </div>
                                {errors.image && (
                                    <p className="text-sm text-red-500">{errors.image}</p>
                                )}
                            </div>
                        </CardContent>
                        <CardFooter className="justify-center">
                            <Button onClick={() => handleSave(editingItem)} disabled={loading}>
                                {loading ? "Salvando..." : isNewProduct ? "Cadastrar" : "Salvar"}
                            </Button>
                        </CardFooter>
                    </Card>
                </DialogContent>
            </Dialog>
        </div>
    )
}