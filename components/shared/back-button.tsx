"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export function BackButton({ className = "" }: { className?: string }) {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className={`inline-flex mb-6 cursor-pointer items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground transition-opacity hover:opacity-70 ${className}`}
    >
      <ArrowLeft className="h-3 w-3" />
      Voltar
    </button>
  );
}
