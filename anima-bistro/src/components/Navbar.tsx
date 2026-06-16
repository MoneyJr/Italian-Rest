"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { href: "#menu", label: "Menu" },
    { href: "#experience", label: "Experience" },
    { href: "#delivery", label: "Delivery" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(250,250,249,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(214,211,209,0.6)" : "none",
        boxShadow: scrolled ? "0 1px 32px rgba(28,25,23,0.06)" : "none",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className="font-serif text-2xl font-bold tracking-tight"
              style={{ color: scrolled ? "#1c1917" : "#fff" }}
            >
              L&apos;Anima
            </span>
            <span
              className="text-xs tracking-[0.25em] uppercase font-light"
              style={{ color: scrolled ? "#78716c" : "rgba(255,255,255,0.75)" }}
            >
              Bistro
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="animated-underline text-sm tracking-wide font-medium"
                style={{ color: scrolled ? "#78716c" : "rgba(255,255,255,0.85)" }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="#contact"
              id="nav-book-btn"
              className="px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-lg"
              style={{
                background: "#1c1917",
                color: "#fafaf9",
                boxShadow: "0 2px 16px rgba(28,25,23,0.18)",
              }}
            >
              Book a Table
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            id="mobile-menu-btn"
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1.5">
              <span
                className="block h-0.5 w-6 transition-all duration-300 rounded"
                style={{
                  background: scrolled ? "#1c1917" : "#fff",
                  transform: menuOpen ? "rotate(45deg) translateY(8px)" : "none",
                }}
              />
              <span
                className="block h-0.5 w-6 transition-all duration-300 rounded"
                style={{
                  background: scrolled ? "#1c1917" : "#fff",
                  opacity: menuOpen ? 0 : 1,
                }}
              />
              <span
                className="block h-0.5 w-6 transition-all duration-300 rounded"
                style={{
                  background: scrolled ? "#1c1917" : "#fff",
                  transform: menuOpen ? "rotate(-45deg) translateY(-8px)" : "none",
                }}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <div
        className="md:hidden overflow-hidden transition-all duration-400"
        style={{
          maxHeight: menuOpen ? "320px" : "0",
          background: "rgba(250,250,249,0.98)",
          backdropFilter: "blur(20px)",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium py-2 border-b"
              style={{ color: "#1c1917", borderColor: "#e7e5e4" }}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 px-5 py-3 text-sm font-medium text-center rounded-full"
            style={{ background: "#1c1917", color: "#fafaf9" }}
            onClick={() => setMenuOpen(false)}
          >
            Book a Table
          </a>
        </div>
      </div>
    </header>
  );
}
