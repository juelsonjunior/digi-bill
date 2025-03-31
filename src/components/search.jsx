"üse client";
import { Input } from "./ui/input";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { IconSearch } from "@tabler/icons-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { searchProducts } from "@/service/db";
import Link from "next/link";
import { formatTitleProduct } from "@/utils/formatTitleProducts";
import { DialogDescription } from "@radix-ui/react-dialog";

export function SearchBar() {
  const [resultSearch, setResultSearch] = useState([]);
  const [valueSearch, setValueSearch] = useState("");
  useEffect(() => {
    if (!valueSearch.trim()) {
      setResultSearch([]);
      return;
    }
    const fetchDataSearch = async () => {
      try {
        const resultSearch = await searchProducts(valueSearch);

        setResultSearch(resultSearch || []);
      } catch (error) {
        toast.error(error.message || "Falha ao buscar produto");
      }
    };
    fetchDataSearch();
  }, [valueSearch]);
  return (
    <div className="flex items-center gap-1 w-full">
      <Dialog>
        <DialogTrigger asChild>
          <IconSearch stroke={1} size={20} className="cursor-pointer" />
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              <div className="flex justify-between items-center">
                <IconSearch stroke={1} size={20} className="cursor-pointer" />
                <Input
                  type="text"
                  placeholder="Pesquisar produtos"
                  className="focus:ring-0"
                  style={{
                    background: "transparent",
                    border: "none",
                    outline: "none",
                    boxShadow: "none",
                    WebkitAppearance: "none",
                  }}
                  value={valueSearch}
                  onChange={(e) => setValueSearch(e.target.value)}
                />
              </div>
              <DialogDescription className="text-xs text-black dark:text-gray-300 mt-3">
                Produtos
              </DialogDescription>
            </DialogTitle>
          </DialogHeader>
          <DialogFooter className="sm:justify-start">
            <div className="flex flex-col gap-3">
              {resultSearch.length > 0 ? (
                resultSearch.map((product) => (
                  <Link href={`/product/${product.id}`}>
                    <div className="flex">
                      <div
                        className="flex justify-center gap-2 items-center"
                        key={product.id}
                      >
                        <Avatar>
                          <AvatarImage src="https://github.com/shadcn.png" />
                          <AvatarFallback>{product.title}</AvatarFallback>
                        </Avatar>
                        <span>{formatTitleProduct(product.title)}</span>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="flex justify-center items-center w-full">
                  <p className="text-xs text-black dark:text-gray-300">
                    Nenhum produto foi encontrado
                  </p>
                </div>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
