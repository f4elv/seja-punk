"use client";
import { useActionState } from "react";
import { createDomain } from "@/lib/actions/domain";
import type { Domain } from "@/generated/prisma/client";
import Link from "next/link";

export default function DomainsClient({ domains }: { domains: Domain[] }) {
  const [state, action, pending] = useActionState(createDomain, null);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Domínios</h1>
      <form action={action} className="space-y-3 max-w-md border p-4 rounded">
        <input name="name" placeholder="Nome" className="w-full border p-2" />
        <input name="slug" placeholder="Slug" className="w-full border p-2" />
        <textarea
          name="description"
          placeholder="Descrição"
          className="w-full border p-2"
        />
        {state?.error && <p className="text-red-500">{state.error}</p>}
        {state?.success && <p className="text-green-500">Domínio criado!</p>}
        <button
          type="submit"
          disabled={pending}
          className="bg-black text-white px-4 py-2"
        >
          {pending ? "Criando..." : "Criar domínio"}
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">Lista de domínios</h2>
        {domains.length === 0 && (
          <p className="text-sm text-gray-500">Nenhum domínio criado ainda.</p>
        )}
        <div className="space-y-2">
          {domains.map((domain) => (
            <Link
              key={domain.id}
              href={`/dashboard/domains/${domain.id}`}
              className="border p-3 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-medium">{domain.name}</p>
                <p className="text-sm text-gray-500">/{domain.slug}</p>
              </div>
              <div className="text-xs text-gray-400">
                {new Date(domain.createdAt).toLocaleDateString()}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
