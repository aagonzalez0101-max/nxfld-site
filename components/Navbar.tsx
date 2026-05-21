"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#c9a84c]/20 bg-[#0a0a0a]/95 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-4xl font-bold tracking-widest text-[#c9a84c]">
          NXFLD
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-[#f5f5f5]/70 hover:text-[#c9a84c] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-semibold tracking-wide bg-[#c9a84c] text-[#0a0a0a] hover:bg-[#e8c97e] transition-colors"
          >
            Get Started
          </a>
        </nav>

        <button
          className="md:hidden text-[#c9a84c]"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>

      {open && (
        <nav className="md:hidden bg-[#0a0a0a] border-t border-[#c9a84c]/20 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm tracking-wide text-[#f5f5f5]/70 hover:text-[#c9a84c] transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-semibold text-center tracking-wide bg-[#c9a84c] text-[#0a0a0a] hover:bg-[#e8c97e] transition-colors"
            onClick={() => setOpen(false)}
          >
            Get Started
          </a>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
