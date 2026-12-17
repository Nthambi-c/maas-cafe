
import Link from "next/link";

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#38251E] px-6 py-12 text-[#F5EFE5] md:px-12"
    >
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

        {/* Cafe Information */}
        <div>
          <h2 className="mb-4 text-2xl font-bold tracking-wide">
            MAAS CAFE.
          </h2>
          <p className="max-w-sm text-sm leading-7 text-[#F5EFE5]/75">
            Good food, warm hospitality and meaningful moments.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-semibold">Quick Links</h3>
          <div className="flex flex-col gap-3 text-sm text-[#F5EFE5]/75">
            <Link href="/">Home</Link>
            <Link href="/menu">Our Menu</Link>
            <Link href="/table-order">Reserve a Table</Link>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-semibold">Get in Touch</h3>
          <p className="text-sm leading-7 text-[#F5EFE5]/75">
            We look forward to serving you.
          </p>
        </div>

      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 pt-6 text-center text-xs text-[#F5EFE5]/60">
        © {new Date().getFullYear()} Maas Cafe. All rights reserved.
      </div>
    </footer>
  );
}
