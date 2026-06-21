import Link from "next/link";

const links = [
  {
    label: "Explorar",
    href: "/explorar",
  },
  {
    label: "Manifesto",
    href: "/manifesto",
  },

  {
    label: "Sobre",
    href: "/sobre",
  },
];

export function Navigation() {
  return (
    <nav className="hidden items-center gap-8 md:flex">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="text-sm font-medium transition-colors hover:text-primary"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
