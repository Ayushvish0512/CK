interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps = {}) {
  return (
    <footer
      className={`w-full bg-surface-container-low border-t border-outline-variant ${className ?? ""}`}
    >
      <div
        className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6"
      >
        <div className="space-y-2">
          <a
            href="#"
            className="text-title-lg font-title-lg font-bold text-on-surface"
          >
            Business Systems Builder
          </a>
          <p className="text-body-sm font-body-sm text-on-surface-variant">
            © 2025 Business Systems Builder.
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-6">
          <a
            href="#services"
            className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            Services
          </a>
          <a
            href="#solutions"
            className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            Solutions
          </a>
          <a
            href="#about"
            className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-label-sm font-label-sm text-on-surface-variant hover:text-primary transition-colors duration-200"
          >
            Contact
          </a>
          <a
            href="#contact"
            className="text-label-sm font-label-sm text-primary font-semibold hover:text-primary-container transition-colors duration-200"
          >
            Discuss your project
          </a>
        </nav>
      </div>
    </footer>
  );
}
