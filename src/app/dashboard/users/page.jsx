"use client"

import React, { useEffect, useState } from "react"
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal, Plus, Shield, Trash2 } from "lucide-react"
import { collection, getDocs, updateDoc, doc, deleteDoc, getDoc } from "firebase/firestore"
import { db } from "@/service/firebase"
import { register } from "@/service/auth"
import { toast } from "sonner"
import { useAuthUser } from "@/hooks/useAuthUser"
import { getAuth, deleteUser, updatePassword, EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth"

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
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export default function UserPage() {
  const { user } = useAuthUser()
  const [data, setData] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [currentPassword, setCurrentPassword] = useState("")
  const [isAdmin, setIsAdmin] = useState(false)
  const [openDialog, setOpenDialog] = useState(false)
  const [loading, setLoading] = useState(false)
  const [isNewUser, setIsNewUser] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    const fetchData = async () => {
      const querySnapshot = await getDocs(collection(db, "users"))
      const fetchedData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      setData(fetchedData)
    }
    fetchData()
  }, [])

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "O nome é obrigatório";
    }

    if (!email.trim()) {
      newErrors.email = "O email é obrigatório";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Email inválido";
    }

    if (isNewUser && !password) {
      newErrors.password = "A senha é obrigatória";
    } else if (password && password.length < 6) {
      newErrors.password = "A senha deve ter pelo menos 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async (item) => {
    if (!validateForm()) {
      return;
    }

    setLoading(true)
    try {
      if (isNewUser) {
        // Cadastrar novo usuário
        const newUser = await register(email, password, name, isAdmin)
        if (newUser) {
          toast.success("Usuário cadastrado com sucesso!")
          setIsNewUser(false)
          setOpenDialog(false)
          setErrors({})
          // Recarregar lista de usuários
          const querySnapshot = await getDocs(collection(db, "users"))
          const fetchedData = querySnapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
          }))
          setData(fetchedData)
        }
      } else {
        // Atualizar usuário existente
        const ref = doc(db, "users", item.id)
        const updateData = { name, email, isAdmin }

        // Se houver uma nova senha, atualize-a
        if (password) {
          try {
            const auth = getAuth();
            const currentUser = auth.currentUser;
            if (currentUser) {
              if (!currentPassword) {
                toast.error("Por favor, digite sua senha atual");
                return;
              }

              // Criar credencial para reautenticação
              const credential = EmailAuthProvider.credential(
                currentUser.email,
                currentPassword
              );

              // Reautenticar o usuário
              await reauthenticateWithCredential(currentUser, credential);

              // Agora podemos atualizar a senha
              await updatePassword(currentUser, password);
              toast.success("Senha atualizada com sucesso!");
              setCurrentPassword(""); // Limpa o campo de senha atual
            } else {
              toast.error("Usuário não autenticado");
              return;
            }
          } catch (error) {
            if (error.code === 'auth/wrong-password') {
              toast.error("Senha atual incorreta");
            } else {
              toast.error("Erro ao atualizar senha: " + error.message);
            }
            return;
          }
        }

        await updateDoc(ref, updateData)
        const newData = data.map((d) =>
          d.id === item.id ? { ...d, ...updateData } : d
        )
        setData(newData)
        setOpenDialog(false)
        setPassword("") // Limpa o campo de senha após salvar
        setErrors({})
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setLoading(false)
    }
  }

  const handleNewUser = () => {
    setIsNewUser(true)
    setName("")
    setEmail("")
    setPassword("")
    setIsAdmin(false)
    setErrors({})
    setOpenDialog(true)
  }

  const handleEdit = (user) => {
    setEditingItem(user)
    setName(user.name)
    setEmail(user.email)
    setPassword("")
    setIsAdmin(user.isAdmin)
    setIsNewUser(false)
    setErrors({})
    setOpenDialog(true)
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este usuário?')) return;

    try {
      // Verificar se o usuário atual é admin
      if (!user?.isAdmin) {
        toast.error('Apenas administradores podem excluir usuários');
        return;
      }

      // Verificar se não está tentando excluir a si mesmo
      const userRef = doc(db, "users", id);
      const userDoc = await getDoc(userRef);
      const userData = userDoc.data();

      if (user?.email === userData.email) {
        toast.error('Você não pode excluir seu próprio usuário');
        return;
      }

      // Excluir do Firestore
      await deleteDoc(userRef);
      toast.success('Usuário excluído com sucesso');

      // Atualizar a lista de usuários
      const querySnapshot = await getDocs(collection(db, "users"));
      const fetchedData = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setData(fetchedData);
    } catch (error) {
      toast.error('Erro ao excluir usuário: ' + error.message);
    }
  };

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
      accessorKey: "email",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() =>
            column.toggleSorting(column.getIsSorted() === "asc")
          }
        >
          Email <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => (
        <div className="lowercase">{row.getValue("email")}</div>
      ),
    },
    {
      accessorKey: "name",
      header: "Nome",
      cell: ({ row }) => <div>{row.getValue("name")}</div>,
    },
    {
      accessorKey: "isAdmin",
      header: "Tipo",
      cell: ({ row }) => {
        const isAdmin = row.getValue("isAdmin");

        const handleTypeChange = async () => {
          // Verificar se não está tentando alterar o próprio tipo
          if (user?.email === row.original.email) {
            toast.error("Você não pode alterar seu próprio tipo de usuário");
            return;
          }

          try {
            const newData = data.map((item) =>
              item.id === row.original.id
                ? { ...item, isAdmin: !isAdmin }
                : item
            );
            setData(newData);

            // Atualizar no banco de dados
            const userRef = doc(db, "users", row.original.id);
            await updateDoc(userRef, {
              isAdmin: !isAdmin,
              updatedAt: new Date()
            });

            toast.success("Tipo de usuário atualizado com sucesso!");
          } catch (error) {
            console.error("Erro ao atualizar tipo:", error);
            toast.error("Erro ao atualizar tipo de usuário");

            // Reverter a mudança visual em caso de erro
            const originalData = data.map((item) =>
              item.id === row.original.id
                ? { ...item, isAdmin: isAdmin }
                : item
            );
            setData(originalData);
          }
        };

        return (
          <Button
            variant={isAdmin ? "default" : "outline"}
            size="sm"
            className={cn(
              "flex items-center gap-2",
              isAdmin ? "bg-primary" : "bg-transparent",
              user?.email === row.original.email && "bg-destructive text-destructive-foreground hover:bg-destructive/90"
            )}
            onClick={handleTypeChange}
            disabled={user?.email === row.original.email}
            title={user?.email === row.original.email ? "Você não pode alterar seu próprio tipo de usuário" : ""}
          >
            <Shield className="h-4 w-4" />
            Admin
          </Button>
        )
      },
      enableHiding: true,
      meta: {
        hideForAdmin: true
      }
    },
    {
      id: "actions",
      header: "Acções",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Button
            variant="ghost"
            className="h-8 w-8 p-0"
            onClick={() => {
              const user = row.original
              handleEdit(user)
            }}
          >
            <MoreHorizontal />
          </Button>
          <Button
            variant="ghost"
            className="h-8 w-8 p-0 text-destructive"
            onClick={() => handleDelete(row.original.id)}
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

  useEffect(() => {
    if (user?.id) {
      setColumnVisibility(prev => ({
        ...prev,
        isAdmin: false
      }));
    }
  }, [user]);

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
          placeholder="Filtrar por email..."
          value={table.getColumn("email")?.getFilterValue() ?? ""}
          onChange={(event) =>
            table.getColumn("email")?.setFilterValue(event.target.value)
          }
          className="max-w-sm"
        />
        <div className="flex items-center gap-2">
          <Button onClick={handleNewUser} disabled className="invisible">
            <Plus className="mr-2 h-4 w-4" />
            Novo Usuário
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
        <DialogContent className="sm:max-w-[425px]" onOpenAutoFocus={(e) => e.preventDefault()}>
          <DialogHeader>
            <DialogTitle>{isNewUser ? "Novo Usuário" : "Editar Usuário"}</DialogTitle>
          </DialogHeader>
          <Card>
            <CardHeader>
              <CardTitle>Perfil</CardTitle>
              <CardDescription>
                {isNewUser ? "Cadastre um novo usuário." : "Edite os dados do usuário."}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="space-y-1">
                <Label htmlFor="name">Nome</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (e.target.value.trim()) {
                      setErrors(prev => ({ ...prev, name: null }));
                    }
                  }}
                  className={errors.name ? "border-red-500" : ""}
                  autoFocus
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (e.target.value.trim()) {
                      setErrors(prev => ({ ...prev, email: null }));
                    }
                  }}
                  className={errors.email ? "border-red-500" : ""}
                />
                {errors.email && (
                  <p className="text-sm text-red-500">{errors.email}</p>
                )}
              </div>
              {(isNewUser || (user?.isAdmin && user?.email === email)) && (
                <>
                  {!isNewUser && (
                    <div className="space-y-1">
                      <Label htmlFor="currentPassword">Senha Atual</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => {
                          setCurrentPassword(e.target.value);
                          if (e.target.value) {
                            setErrors(prev => ({ ...prev, currentPassword: null }));
                          }
                        }}
                        className={errors.currentPassword ? "border-red-500" : ""}
                        placeholder="Digite sua senha atual"
                      />
                      {errors.currentPassword && (
                        <p className="text-sm text-red-500">{errors.currentPassword}</p>
                      )}
                    </div>
                  )}
                  <div className="space-y-1">
                    <Label htmlFor="password">
                      {isNewUser ? "Senha" : "Nova Senha (opcional)"}
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (e.target.value) {
                          setErrors(prev => ({ ...prev, password: null }));
                        }
                      }}
                      className={errors.password ? "border-red-500" : ""}
                      placeholder={isNewUser ? "Digite a senha" : "Deixe em branco para manter a senha atual"}
                    />
                    {errors.password && (
                      <p className="text-sm text-red-500">{errors.password}</p>
                    )}
                  </div>
                </>
              )}
            </CardContent>
            <CardFooter className="justify-center">
              <Button onClick={() => handleSave(editingItem)} disabled={loading}>
                {loading ? "Salvando..." : isNewUser ? "Cadastrar" : "Salvar"}
              </Button>
            </CardFooter>
          </Card>
        </DialogContent>
      </Dialog>
    </div>
  )
}
