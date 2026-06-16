import Link from "next/link";

export function Logo() {
  return (
    <Link
      href="/"
      className="font-display text-xl font-black tracking-tight transition-opacity hover:opacity-80"
    >
      SEJA PUNK
    </Link>
  );
}
