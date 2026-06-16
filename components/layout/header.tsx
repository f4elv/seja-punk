import Link from "next/link";

import { Logo } from "./logo";
import { Navigation } from "./navigation";
import { ThemeToggle } from "./theme-toggle";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo />
          <Navigation />
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost">⌘ K</Button>

          <ThemeToggle />

          <Button asChild>
            <Link href="/login">Entrar</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}
