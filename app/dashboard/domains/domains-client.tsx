"use client";

import { useActionState } from "react";
import { createDomain } from "@/lib/actions/domain";
import type { Domain } from "@/generated/prisma/client";
import Link from "next/link";

export default function DomainsClient({ domains }: { domains: Domain[] }) {
  const [state, action, pending] = useActionState(createDomain, null);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Conteúdo
        </p>
        <h1 className="mt-1 font-display text-3xl font-black tracking-tight md:text-4xl">
          Domínios
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {domains.length}{" "}
          {domains.length === 1 ? "domínio cadastrado" : "domínios cadastrados"}
        </p>
      </div>

      {/* Formulário */}
      <div className="rounded-md border border-border bg-card p-5">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
          Novo domínio
        </p>
        <form action={action} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              name="name"
              placeholder="Nome"
              required
              className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            <input
              name="slug"
              placeholder="slug-do-dominio"
              required
              className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <textarea
            name="description"
            placeholder="Descrição (opcional)"
            rows={2}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary resize-none"
          />
          {state?.error && (
            <p className="text-sm text-red-500">{state.error}</p>
          )}
          {state?.success && (
            <p className="text-sm text-green-500">
              Domínio criado com sucesso.
            </p>
          )}
          <div className="flex justify-end">
            <button
              type="submit"
              disabled={pending}
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85 disabled:opacity-50"
            >
              {pending ? "Criando..." : "Criar domínio"}
            </button>
          </div>
        </form>
      </div>

      {/* Lista */}
      {domains.length === 0 ? (
        <div className="rounded-md border border-dashed border-border py-16 text-center">
          <p className="text-sm text-muted-foreground">
            Nenhum domínio criado ainda.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-md border border-border">
          {domains.map((domain, i) => (
            <Link
              key={domain.id}
              href={`/dashboard/domains/${domain.id}`}
              className={`flex items-center gap-3 px-4 py-3 bg-card hover:bg-accent/40 transition-colors ${
                i !== 0 ? "border-t border-border" : ""
              }`}
            >
              <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {domain.name}
                </p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  /{domain.slug}
                </p>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground flex-shrink-0">
                {new Date(domain.createdAt).toLocaleDateString("pt-BR")}
              </span>
              <i
                className="ti ti-chevron-right text-base text-muted-foreground"
                aria-hidden
              />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
