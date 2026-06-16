"use client";

import { signIn } from "next-auth/react";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="w-full max-w-sm space-y-6 rounded-lg border p-6">
        <h1 className="text-xl font-semibold">Entrar no SEJA PUNK</h1>

        <button
          onClick={() => signIn("google", { callbackUrl: "/callback" })}
          className="w-full rounded-md bg-black px-4 py-2 text-white"
        >
          Entrar com Google
        </button>
      </div>
    </div>
  );
}
