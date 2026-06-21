import Link from "next/link";

export function Logo() {
  return (
    <Link className="mt-1 font-logo leading-[0.85] tracking-tight" href="/">
      <span className="text-2xl">SEJA</span>
      <span className="-rotate-3 block origin-left text-2xl text-primary">
        PUNK
      </span>
    </Link>
  );
}
