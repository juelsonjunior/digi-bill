import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function SearchBar() {
  return (
    <div className="flex items-center gap-1 w-full">
      <Input
        type="text"
        placeholder="Pesquisar..."
        className="border rounded-full outline-none focus:ring-0"
        style={{
          outline: "none",
          boxShadow: "none",
          WebkitAppearance: "none",
        }}
      />
      <Button variant="outline" className="border rounded-full cursor-pointer">
        <Search className="h-2 w-2" />
      </Button>
    </div>
  );
}
