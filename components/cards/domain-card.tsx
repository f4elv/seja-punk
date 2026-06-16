import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface DomainCardProps {
  title: string;
  description: string;
  articles: number;
  href: string;
}

export function DomainCard({
  title,
  description,
  articles,
  href,
}: DomainCardProps) {
  return (
    <Link
      href={href}
      className="group block border-b border-border py-10 transition-colors hover:border-primary"
    >
      <div className="flex items-start justify-between gap-8">
        <div className="max-w-xl">
          <h3 className="font-display text-4xl font-black transition-colors group-hover:text-primary">
            {title}
          </h3>

          <p className="mt-4 text-muted">{description}</p>

          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-muted">
            {articles} artigos
          </p>
        </div>

        <ArrowUpRight
          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          size={28}
        />
      </div>
    </Link>
  );
}
