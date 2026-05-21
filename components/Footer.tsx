import Link from "next/link";

const Footer = () => {
  return (
    <footer className="border-t border-[#c9a84c]/20 bg-[#0a0a0a] px-6 py-10">
      <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="text-xl font-bold tracking-widest text-[#c9a84c]">NXFLD</span>
        <p className="text-sm text-[#f5f5f5]/40">
          © {new Date().getFullYear()} NXFLD. All rights reserved.
        </p>
        <div className="flex gap-6 text-sm text-[#f5f5f5]/50">
          <Link href="/services" className="hover:text-[#c9a84c] transition-colors">Services</Link>
          <Link href="/portfolio" className="hover:text-[#c9a84c] transition-colors">Portfolio</Link>
          <Link href="/contact" className="hover:text-[#c9a84c] transition-colors">Contact</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
