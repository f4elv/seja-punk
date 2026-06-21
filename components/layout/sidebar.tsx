"use client";

import Link from "next/link";
import { Logo } from "./logo";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";

const navSections = [
  {
    label: "Geral",
    items: [
      { href: "/dashboard", icon: "layout-dashboard", label: "Visão geral" },
    ],
  },
  {
    label: "Conteúdo",
    items: [
      { href: "/dashboard/articles", icon: "file-text", label: "Artigos" },
      { href: "/dashboard/domains", icon: "world", label: "Domínios" },
      { href: "/dashboard/tags", icon: "tag", label: "Tags" },
    ],
  },
  {
    label: "Acesso",
    items: [{ href: "/dashboard/users", icon: "users", label: "Usuários" }],
  },
  {
    label: "tema",
    items: [],
  },
];

export function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <>
      <div className="px-2 mb-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Painel
        </p>
        <Logo />
      </div>

      <nav className="flex flex-col gap-4 flex-1">
        {navSections.map((section) => (
          <div key={section.label}>
            <p className="mb-1 px-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground/60">
              {section.label}
            </p>
            <div className="flex flex-col gap-0.5">
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={`flex items-center gap-2.5 rounded-md px-2 py-2 text-sm transition-colors hover:bg-accent hover:text-foreground ${
                    pathname === item.href
                      ? "bg-accent text-foreground font-medium"
                      : "text-muted-foreground"
                  }`}
                >
                  <i className={`ti ti-${item.icon} text-base`} aria-hidden />
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
        <div className="ml-2">
          <ThemeToggle />
        </div>
      </nav>

      <div className="border-t border-border pt-4 px-2 flex items-center gap-2">
        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-[11px] font-medium text-primary">
          AD
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-medium text-foreground">Admin</span>
          <span className="font-mono text-[10px] text-primary">ADMIN</span>
        </div>
      </div>
    </>
  );
}

export function MobileHeader() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="flex items-center justify-between border-b border-border bg-card px-4 py-3">
        <div className="font-display font-black leading-none tracking-tight">
          <span className="text-lg">SEJA</span>
          <span className="ml-1.5 text-lg text-primary -rotate-2 inline-block">
            PUNK
          </span>
        </div>
        <button
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground transition-colors"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          <Menu />
          <i
            className={`ti ${open ? "ti-x" : "ti-menu-2"} text-xl`}
            aria-hidden
          />
        </button>
      </header>

      {open && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-full w-64 bg-card border-r border-border flex flex-col px-3 py-6 gap-4 transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <SidebarContent onNavigate={() => setOpen(false)} />
      </aside>
    </>
  );
}
