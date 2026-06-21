import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

interface ArticleCardProps {
  title: string;
  description: string;
  readingTime: string;
  domain: string;
  href: string;
}

export function ArticleCard({
  title,
  description,
  readingTime,
  domain,
  href,
}: ArticleCardProps) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col justify-between rounded-xl border border-border p-8 transition-all duration-300 hover:-translate-y-1 hover:border-primary"
    >
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            {domain}
          </span>

          <ArrowUpRight
            size={18}
            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>

        <h3 className="mt-8 font-display text-3xl font-black leading-tight">
          {title}
        </h3>

        <p className="mt-4 text-muted-foreground">{description}</p>
      </div>

      <p className="mt-10 font-mono text-xs uppercase tracking-[0.3em] text-muted-foreground">
        {readingTime}
      </p>
    </Link>
  );
}
