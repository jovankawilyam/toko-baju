import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link
          href="/"
          className="text-sm font-bold uppercase tracking-[0.3em] text-white"
        >
          XYZIE INC
        </Link>
        <ul className="flex items-center gap-6 text-sm font-medium text-zinc-300">
          <li>
            <Link href="/" className="transition-colors hover:text-white">
              Beranda
            </Link>
          </li>
          <li>
            <Link href="/katalog" className="transition-colors hover:text-white">
              Katalog
            </Link>
          </li>
          <li>
            <Link href="/laporan" className="transition-colors hover:text-white">
              Laporan
            </Link>
          </li>
          <li>
            <a
              href="https://www.instagram.com/xyzieinc"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
