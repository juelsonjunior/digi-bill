"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { searchProducts } from "@/service/db";
import { toast } from "sonner";
import { IconSearch } from "@tabler/icons-react";
import Link from "next/link";

export function SearchBar() {
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState("");
  const [searchResults, setSearchResults] = React.useState([]);
  const [searchQuery, setSearchQuery] = React.useState("");

  const router = useRouter();
  const currentPath = usePathname(); // Obtém a rota atual
  React.useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const fetchDataSearch = async () => {
      try {
        const results = await searchProducts(searchQuery);
        setSearchResults(results || []);
      } catch (error) {
        toast.error(error.message || "Falha ao buscar produto");
      }
    };

    fetchDataSearch();
  }, [searchQuery]);

  function handleSelectProduct(productId) {
    const productUrl = `/product/${productId}`;

    if (currentPath === productUrl) {
      window.scrollTo({ top: 0, behavior: "smooth" }); // Se já estiver na rota, rola para o topo
    } else {
      router.push(productUrl); // Redireciona para a página do produto
    }

    setValue(productId);
    setOpen(false);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <IconSearch stroke={1} size={20} className="cursor-pointer" />
      </PopoverTrigger>
      <PopoverContent className="w-[250px] p-0">
        <Command>
          <CommandInput
            placeholder="Digite o nome do produto..."
            value={searchQuery}
            onValueChange={setSearchQuery}
          />
          <CommandList>
            {searchResults.length === 0 ? (
              <CommandEmpty>Nenhum produto encontrado.</CommandEmpty>
            ) : (
              <CommandGroup>
                {searchResults.map((product) => (
                  <CommandItem
                    key={product.id}
                    value={product.id}
                    onSelect={() => handleSelectProduct(product.id)}
                    className="cursor-pointer"
                  >
                    {product.title}
                    <Check
                      className={cn(
                        "ml-auto",
                        value === product.id ? "opacity-100" : "opacity-0"
                      )}
                    />
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
