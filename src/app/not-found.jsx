"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

function NotFoundContent() {
    const searchParams = useSearchParams();
    const from = searchParams.get("from");

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
            <h1 className="text-4xl font-bold text-orange-500">404</h1>
            <p className="text-xl text-muted-foreground">Página não encontrada</p>
            <p className="text-sm text-muted-foreground">
                {from ? `Você tentou acessar: ${from}` : "A página que você está procurando não existe."}
            </p>
            <Link href="/">
                <Button className="bg-orange-500 text-white">Voltar para a página inicial</Button>
            </Link>
        </div>
    );
}

export default function NotFound() {
    return (
        <Suspense fallback={
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <h1 className="text-4xl font-bold">404</h1>
                <p className="text-xl text-muted-foreground">Página não encontrada</p>
                <Link href="/">
                    <Button>Voltar para a página inicial</Button>
                </Link>
            </div>
        }>
            <NotFoundContent />
        </Suspense>
    );
} 