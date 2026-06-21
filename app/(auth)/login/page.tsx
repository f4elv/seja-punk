"use client";

import { signIn } from "next-auth/react";
import { EditorialGrid } from "@/components/shared/editorial-grid";

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden p-8">
      {/* Grid de fundo */}
      <EditorialGrid />

      {/* ? fantasma de fundo */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 top-1/2 translate-y-[-60%] -rotate-12 select-none font-display text-[18rem] font-black leading-none text-foreground/5"
      >
        ?
      </span>

      {/* Card */}
      <div className="relative z-10 w-full max-w-sm rounded-lg border p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-primary">
          Acesso
        </p>

        <h1 className="mt-5 font-display font-black leading-[0.85] tracking-tight">
          <span className="text-6xl">SEJA</span>
          <span className="-rotate-4 mt-1 block origin-left text-6xl text-primary">
            PUNK
          </span>
        </h1>

        <hr className="my-7 border-border" />

        <div className="mb-6 flex justify-between">
          <p className="rotate-[1.5deg] text-sm text-muted-foreground">
            Questione tudo.
          </p>
          <p className="-rotate-2 text-right text-sm text-muted-foreground">
            Acabe com
            <br />o mundo.
          </p>
        </div>

        <button
          onClick={() => signIn("google", { callbackUrl: "/callback" })}
          className="cursor-pointer flex w-full items-center justify-center gap-2.5 rounded-md bg-foreground px-4 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85 active:scale-[0.98]"
        >
          {/* SVG do Google */}
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
          >
            <path
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              fill="#4285F4"
            />
            <path
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              fill="#34A853"
            />
            <path
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
              fill="#FBBC05"
            />
            <path
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              fill="#EA4335"
            />
          </svg>
          Entrar com Google
        </button>

        <p className="mt-5 text-center text-[11px] leading-relaxed text-muted-foreground">
          Ao entrar, você concorda em questionar
          <br />
          absolutamente tudo.
        </p>
      </div>
    </div>
  );
}
