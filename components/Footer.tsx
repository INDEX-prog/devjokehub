import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 border-t-3 border-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤖</span>
            <span className="font-display font-bold text-xl text-foreground">
              DevJoke<span className="text-accent">Hub</span>
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6">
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
              href="https://github.com/INDEX-prog/devjokehub"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-muted hover:text-accent transition-colors"
            >
              GitHub
            </Link>
            <a
              href="mailto:contact@devjokehub.com"
              className="font-mono text-sm text-muted hover:text-accent transition-colors"
            >
              Contact
            </a>
          </div>

          {/* Copyright */}
          <div className="font-mono text-xs text-muted">
            © {new Date().getFullYear()} DevJokeHub
          </div>
        </div>
      </div>
    </footer>
  );
}
