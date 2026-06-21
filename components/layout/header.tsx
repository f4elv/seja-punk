import Link from "next/link";
import Image from "next/image";
import { auth } from "@/auth";

import { Logo } from "./logo";
import { Navigation } from "./navigation";
import { ThemeToggle } from "./theme-toggle";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export async function Header() {
  const session = await auth();
  const user = session?.user;

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo />
          <Navigation />
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />

          {user ? (
            <div className="flex items-center gap-2.5">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name ?? "Avatar"}
                  width={28}
                  height={28}
                  className="rounded-full border border-border"
                />
              ) : (
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 font-mono text-[11px] font-medium text-primary">
                  {user.name?.[0]?.toUpperCase() ?? "?"}
                </div>
              )}
              <span className="hidden text-sm text-muted-foreground sm:block">
                E aí{" "}
                <span className="font-medium text-foreground">
                  {user.name?.split(" ")[0]}
                </span>{" "}
                , só deboa?
              </span>
            </div>
          ) : (
            <Button asChild>
              <Link href="/login">Entrar</Link>
            </Button>
          )}
        </div>
      </Container>
    </header>
  );
}
