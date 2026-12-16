import { useState } from "react";
import { Link } from "react-router-dom";

interface HeaderProps {
  className?: string;
  activePath?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function Header({
  className,
  activePath = "/",
  ctaHref = "#contact",
  ctaLabel = "Discuss your project",
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { href: "/homepage#what-i-do", label: "What I Do", path: "/homepage#what-i-do" },
    { href: "/homepage#impact", label: "Impact", path: "/homepage#impact" },
    { href: "/homepage#about", label: "About", path: "/homepage#about" },
    { href: "/projects", label: "Projects", path: "/projects" },
    { href: "/homepage#contact", label: "Contact", path: "/homepage#contact" },
  ];

  const isActive = (path: string) =>
    !path.startsWith("#") && activePath === path;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-surface-container-lowest shadow-sm ${className ?? ""}`}
    >
      <div className="w-full flex justify-between items-center max-w-7xl mx-auto px-6 md:px-12 py-4">
        <Link
          to="/"
          className="text-title-lg font-title-lg font-bold text-on-surface tracking-tight flex items-center gap-2"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" />
          <span>Business Systems Builder</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`text-body-md font-body-md text-on-surface-variant hover:text-primary transition-colors duration-200 ${isActive(item.path) ? "text-primary" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to={ctaHref}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-primary text-on-primary text-label-lg font-label-lg hover:bg-primary-container transition-all duration-200 active:scale-[0.98] soft-sm"
          >
            {ctaLabel}
          </Link>
          <button
            aria-label="Toggle navigation"
            className="md:hidden p-2 rounded-lg text-on-surface-variant hover:bg-surface-container-low transition-colors"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className={`md:hidden bg-surface-container-lowest px-6 pb-6 pt-2 space-y-3 border-t border-outline-variant`}
        >
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`block py-2 text-body-md font-body-md text-on-surface-variant hover:text-primary ${isActive(item.path) ? "text-primary" : ""}`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to={ctaHref}
            className="block w-full text-center px-4 py-2.5 rounded-lg bg-primary text-on-primary text-label-lg font-label-lg"
          >
            {ctaLabel}
          </Link>
        </div>
      )}
    </header>
  );
}
