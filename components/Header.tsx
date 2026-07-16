"use client";

import { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b-3 border-accent">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <span className="font-display font-bold text-xl text-foreground">
              DevJoke<span className="text-accent">Hub</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="#jokes"
              className="font-mono text-sm text-muted hover:text-accent transition-colors"
            >
              Exemples
            </Link>
            <Link
              href="#pricing"
              className="font-mono text-sm text-muted hover:text-accent transition-colors"
            >
              Tarifs
            </Link>
            <Link
              href="#pricing"
              className="btn-brutal bg-accent text-background font-display font-bold px-5 py-2 border-3 border-foreground"
            >
              S&apos;abonner
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="square"
            >
              {mobileMenuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-3 border-accent py-4">
            <nav className="flex flex-col gap-4">
              <Link
                href="#jokes"
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-sm text-muted hover:text-accent transition-colors"
              >
                Exemples
              </Link>
              <Link
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="font-mono text-sm text-muted hover:text-accent transition-colors"
              >
                Tarifs
              </Link>
              <Link
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="btn-brutal bg-accent text-background font-display font-bold px-5 py-2 border-3 border-foreground text-center"
              >
                S&apos;abonner
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
