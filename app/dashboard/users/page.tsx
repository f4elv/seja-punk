import { getUsers } from "@/lib/queries/users";
import Link from "next/link";
import Image from "next/image";

type Props = { searchParams: Promise<{ page?: string }> };

export default async function UsersPage({ searchParams }: Props) {
  const { page } = await searchParams;
  const currentPage = Number(page ?? 1);
  const { users, total, totalPages } = await getUsers({ page: currentPage });

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-primary">
          Acesso
        </p>
        <h1 className="mt-1 font-display text-3xl font-black tracking-tight md:text-4xl">
          Usuários
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {total} {total === 1 ? "usuário cadastrado" : "usuários cadastrados"}
        </p>
      </div>

      <div className="overflow-hidden rounded-md border border-border">
        {users.map((user, i) => (
          <Link
            key={user.id}
            href={`/dashboard/users/${user.id}`}
            className={`flex items-center gap-3 px-4 py-3 bg-card hover:bg-accent/40 transition-colors ${
              i !== 0 ? "border-t border-border" : ""
            }`}
          >
            {user.image ? (
              <Image
                src={user.image}
                alt={user.name ?? "Avatar"}
                width={28}
                height={28}
                className="rounded-full border border-border flex-shrink-0"
              />
            ) : (
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 font-mono text-[11px] font-medium text-primary flex-shrink-0">
                {user.name?.[0]?.toUpperCase() ?? "?"}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">
                {user.name ?? "Sem nome"}
              </p>
              <p className="font-mono text-[11px] text-muted-foreground truncate">
                {user.email}
              </p>
            </div>

            <span
              className={`font-mono text-[10px] rounded-full border px-2 py-0.5 flex-shrink-0 ${
                user.role === "ADMIN"
                  ? "border-primary/40 text-primary"
                  : "border-border text-muted-foreground"
              }`}
            >
              {user.role}
            </span>

            <span className="font-mono text-[11px] text-muted-foreground flex-shrink-0">
              {user._count.comments} comentário
              {user._count.comments !== 1 ? "s" : ""}
            </span>

            <i
              className="ti ti-chevron-right text-base text-muted-foreground"
              aria-hidden
            />
          </Link>
        ))}
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="font-mono text-[11px] text-muted-foreground">
            Página {currentPage} de {totalPages}
          </p>
          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={`/dashboard/users?page=${p}`}
                className={`flex h-8 w-8 items-center justify-center rounded-md font-mono text-xs transition-colors ${
                  p === currentPage
                    ? "bg-primary text-primary-foreground"
                    : "border border-border text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {p}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
