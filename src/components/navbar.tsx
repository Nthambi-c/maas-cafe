
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-50 flex w-full items-center justify-between gap-2 border-b border-white/10 bg-[#B96E50]/30 px-5 py-4 shadow-lg backdrop-blur-md md:px-12 md:py-5">

      {/* Logo */}
      <Link href="/" className="shrink-0 text-xl font-bold tracking-wide text-[#38251E] md:text-2xl">
        MAAS <span className="font-light">CAFE.</span>
      </Link>

      {/* Desktop Navigation */}
      <div className="hidden items-center gap-8 md:flex">
        <Link href="/#home">Home</Link>
        <Link href="/#story">Our Story</Link>
        <Link href="/#menu">Menu</Link>
        <Link href="/#contact">Contact</Link>

        <Link
          href="/table-order"
          className="rounded-full bg-[#38251E] px-5 py-2.5 text-sm text-[#F5EFE5] transition hover:bg-[#674638]"
        >
          Reserve a Table
        </Link>
      </div>

      {/* Mobile Navigation */}
      <details className="relative md:hidden">
        <summary className="cursor-pointer list-none rounded-full border border-[#38251E] px-4 py-2 text-sm">
          Menu
        </summary>

        <div className="absolute right-0 top-full z-50 mt-3 flex w-48 flex-col gap-4 rounded-xl bg-[#F5EFE5] p-5 text-[#38251E] shadow-xl">
          <Link href="/#home">Home</Link>
          <Link href="/#story">Our Story</Link>
          <Link href="/menu">Menu</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/table-order">Reserve a Table</Link>
        </div>
      </details>

      {/* Order Button */}
      <Link
        href="/menu"
        className="shrink-0 rounded-full bg-[#38251E] px-4 py-2.5 text-xs text-white transition hover:bg-[#674638] sm:px-6 sm:py-3 sm:text-sm"
      >
        Order Now
      </Link>

    </nav>
  );
}
