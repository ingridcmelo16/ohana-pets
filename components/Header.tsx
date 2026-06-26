"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/passeios", label: "Passeios" },
  { href: "/hospedagem", label: "Hospedagem" },
  { href: "/banho-e-tosa", label: "Banho & Tosa" },
  { href: "/contato", label: "Contato" },
];

const WA_LINK =
  "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Gostaria%20de%20saber%20mais%20sobre%20os%20servi%C3%A7os%20da%20Ohana%20Pets.";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 transition-all duration-300"
      style={{
        background: "#fff",
        boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,.08)" : "none",
        borderBottom: scrolled ? "none" : "1px solid var(--border)",
      }}
    >
      <div className="container flex items-center justify-between h-16 px-4 mx-auto" style={{ maxWidth: 1100 }}>
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="Ohana Pets — Início">
          <span className="text-2xl font-black" style={{ color: "var(--teal)" }}>OHANA</span>
          <span className="text-2xl font-black" style={{ color: "var(--orange)" }}>PETS</span>
          <span className="text-xl">🐾</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-700 text-sm relative transition-colors"
              style={{
                color: pathname === l.href ? "var(--orange)" : "var(--text)",
                fontWeight: pathname === l.href ? 800 : 600,
              }}
            >
              {l.label}
              {pathname === l.href && (
                <span
                  className="absolute -bottom-1 left-0 w-full h-0.5 rounded-full"
                  style={{ background: "var(--orange)" }}
                />
              )}
            </Link>
          ))}
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn btn-orange text-sm">
            📱 Agendar agora
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-xl transition-colors"
          style={{ color: "var(--text)" }}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="md:hidden px-4 pb-5 pt-2" style={{ background: "#fff", borderTop: "1px solid var(--border)" }}>
          <nav className="flex flex-col gap-1">
            {NAV.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 font-700 rounded-xl transition-colors text-sm"
                style={{
                  color: pathname === l.href ? "var(--orange)" : "var(--text)",
                  background: pathname === l.href ? "#FEF3C7" : "transparent",
                  fontWeight: 700,
                }}
              >
                {l.label}
              </Link>
            ))}
            <a
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="btn btn-orange mt-3 justify-center"
            >
              📱 Agendar agora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
