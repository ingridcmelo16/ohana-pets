"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/passeios", label: "Passeios" },
  { href: "/hospedagem", label: "Hospedagem" },
  { href: "/banho-e-tosa", label: "Banho & Tosa" },
  { href: "/contato", label: "Contato" },
];

const WA = "https://wa.me/5521999999999?text=Ol%C3%A1%21%20Quero%20saber%20mais%20sobre%20a%20Ohana%20Pets.";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);

  /* hero é dark — header começa transparente */
  const isHome = pathname === "/";
  const transparent = isHome && !scrolled;

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        transition: "background .3s, box-shadow .3s, backdrop-filter .3s",
        background: transparent
          ? "rgba(10,31,30,0)"
          : "rgba(250,247,242,.88)",
        backdropFilter: transparent ? "none" : "blur(20px)",
        WebkitBackdropFilter: transparent ? "none" : "blur(20px)",
        boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,.07)" : "none",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{ display: "flex", alignItems: "center", gap: ".3rem", textDecoration: "none" }}
          aria-label="Ohana Pets"
        >
          <span
            style={{
              fontWeight: 900,
              fontSize: "1.2rem",
              letterSpacing: "-.02em",
              color: transparent ? "#fff" : "var(--teal)",
              transition: "color .3s",
            }}
          >
            OHANA
          </span>
          <span
            style={{
              fontWeight: 900,
              fontSize: "1.2rem",
              letterSpacing: "-.02em",
              color: "var(--orange)",
            }}
          >
            PETS
          </span>
          <span style={{ fontSize: "1.1rem", marginLeft: ".15rem" }}>🐾</span>
        </Link>

        {/* Desktop nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: "2rem" }} className="hidden-mobile">
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              style={{
                fontWeight: 700,
                fontSize: ".88rem",
                textDecoration: "none",
                color:
                  pathname === l.href
                    ? "var(--orange)"
                    : transparent
                    ? "rgba(255,255,255,.7)"
                    : "var(--text-2)",
                transition: "color .2s",
                letterSpacing: "-.01em",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-orange"
            style={{ fontSize: ".82rem", padding: ".55rem 1.3rem" }}
          >
            📱 Agendar
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="show-mobile"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: transparent ? "#fff" : "var(--text)",
            padding: ".5rem",
          }}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          ) : (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div
          style={{
            background: "rgba(250,247,242,.97)",
            backdropFilter: "blur(20px)",
            borderTop: "1px solid var(--border)",
            padding: "1rem 1.5rem 1.5rem",
          }}
        >
          {NAV.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: "block",
                padding: ".85rem 0",
                fontWeight: 800,
                fontSize: ".95rem",
                textDecoration: "none",
                color: pathname === l.href ? "var(--orange)" : "var(--text)",
                borderBottom: "1px solid var(--border)",
              }}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-orange"
            style={{ marginTop: "1.25rem", width: "100%", justifyContent: "center" }}
          >
            📱 Agendar pelo WhatsApp
          </a>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .hidden-mobile { display: flex !important; } .show-mobile { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .show-mobile { display: flex !important; } }
      `}</style>
    </header>
  );
}
