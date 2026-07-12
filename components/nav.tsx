import Link from "next/link";

const links = [
  { href: "/projects", label: "Projects" },
  { href: "/#services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/45 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 text-sm text-zinc-300 sm:px-8">
        <Link href="/" className="font-display text-base text-white">
          Azuolas Balbieris
        </Link>
        <div className="flex items-center gap-5">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-white">
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
