import Link from "next/link";

const pages = [
  { label: "About", href: "/about/me" },
  { label: "Books", href: "/books" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
];

export default function PageNavigation() {
  return (
    <header className="bg-[#050505] text-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <Link href="/" className="shrink-0 font-serif text-xl">
          Pasi Abhishek
        </Link>
        <nav
          aria-label="Primary navigation"
          className="flex gap-5 overflow-x-auto text-sm text-white/75"
        >
          {pages.map(({ label, href }) => (
            <Link key={href} href={href} className="shrink-0 hover:text-white">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
