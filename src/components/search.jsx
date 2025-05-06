"use client";

import * as React from "react";
import { useRouter, usePathname } from "next/navigation";
import { Check, ChevronsUpDown, Search } from "lucide-react";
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
  const [isLoading, setIsLoading] = React.useState(false);
  const [recentSearches, setRecentSearches] = React.useState([]);

  const router = useRouter();
  const currentPath = usePathname();

  // Carrega pesquisas recentes do localStorage
  React.useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  // Salva pesquisas recentes no localStorage
  const saveRecentSearch = (query) => {
    if (!query.trim()) return;

    const updated = [query, ...recentSearches.filter(q => q !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  React.useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (!searchQuery.trim()) {
        setSearchResults([]);
        return;
      }

      setIsLoading(true);
      try {
        const results = await searchProducts(searchQuery);
        setSearchResults(results || []);
      } catch (error) {
        toast.error(error.message || "Falha ao buscar produto");
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  function handleSelectProduct(productId) {
    const productUrl = `/product/${productId}`;

    if (currentPath === productUrl) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push(productUrl);
    }

    setValue(productId);
    setOpen(false);
    saveRecentSearch(searchQuery);
    setSearchQuery("");
  }

  function handleRecentSearchClick(query) {
    setSearchQuery(query);
    setOpen(true);
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="ghost"
          className="flex items-center gap-2 px-2 hover:bg-transparent"
        >
          <IconSearch stroke={1} size={20} />
          <span className="hidden md:inline-block text-sm text-muted-foreground">
            Buscar produtos...
          </span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[350px] p-0" align="start">
        <Command>
          <CommandInput
            placeholder="Digite o nome do produto..."
            value={searchQuery}
            onValueChange={setSearchQuery}
            className="h-9"
          />
          <CommandList>
            {isLoading ? (
              <CommandEmpty>Buscando produtos...</CommandEmpty>
            ) : searchQuery.trim() ? (
              searchResults.length === 0 ? (
                <CommandEmpty>Nenhum produto encontrado.</CommandEmpty>
              ) : (
                <CommandGroup heading="Resultados">
                  {searchResults.map((product) => (
                    <CommandItem
                      key={product.id}
                      value={product.id}
                      onSelect={() => handleSelectProduct(product.id)}
                      className="cursor-pointer"
                    >
                      <div className="flex flex-col">
                        <span>{product.title || product.name}</span>
                        {product.description && (
                          <span className="text-xs text-muted-foreground">
                            {product.description.substring(0, 50)}...
                          </span>
                        )}
                      </div>
                      <Check
                        className={cn(
                          "ml-auto",
                          value === product.id ? "opacity-100" : "opacity-0"
                        )}
                      />
                    </CommandItem>
                  ))}
                </CommandGroup>
              )
            ) : recentSearches.length > 0 ? (
              <CommandGroup heading="Pesquisas recentes">
                {recentSearches.map((query, index) => (
                  <CommandItem
                    key={index}
                    onSelect={() => handleRecentSearchClick(query)}
                    className="cursor-pointer"
                  >
                    <Search className="mr-2 h-4 w-4" />
                    <span>{query}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ) : (
              <CommandEmpty>Digite para buscar produtos</CommandEmpty>
            )}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
