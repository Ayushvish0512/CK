import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const NAV_ITEMS = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/philosophy', label: 'Philosophy' },
  { path: '/mvps', label: 'MVPs' },
  { path: '/impact', label: 'Impact' },
  { path: '/projects', label: 'Delivery' },
];

interface HeaderProps {
  onOpenBookModal: () => void;
}

export function Header({ onOpenBookModal }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#F4F3EF] border-b-2 border-[#1A1A1A]">
      <nav
        aria-label="Main Navigation"
        className="flex justify-between items-center w-full px-4 md:px-12 py-4 max-w-7xl mx-auto gap-4 lg:gap-8"
      >
        <Link
          to="/"
          className="text-sm md:text-xl font-headline font-black uppercase tracking-tighter text-[#1A1A1A] whitespace-nowrap shrink-0 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
        >
          AYUSH VISHWAKARMA
        </Link>

        <div className="hidden lg:flex items-center gap-6 lg:gap-8 font-headline text-sm uppercase tracking-tight">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF] ${
                  active
                    ? 'text-[#F5C400] font-bold border-b-2 border-[#F5C400] pb-1 px-2 py-1'
                    : 'text-[#4A4A4A] font-medium hover:bg-[#F5C400] hover:text-[#1A1A1A] px-2 py-1'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBookModal();
            }}
            className="bg-[#F5C400] text-[#1A1A1A] font-headline font-bold uppercase text-[10px] md:text-sm px-3 py-2 md:px-4 md:py-2.5 border-2 border-[#1A1A1A] brutal-shadow brutal-shadow-hover hover:bg-[#1A1A1A] hover:text-white transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0047FF]"
          >
            Book a Call
          </button>
          <button
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 border-2 border-[#1A1A1A] bg-white text-[#1A1A1A] cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
          >
            <span className="material-symbols-outlined block">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="lg:hidden border-t-2 border-[#1A1A1A] bg-white px-6 py-4 space-y-2 font-headline uppercase text-sm">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`block w-full text-left py-2.5 px-3 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#F5C400] text-[#1A1A1A] font-bold border-2 border-[#1A1A1A]'
                    : 'text-[#4A4A4A] font-medium hover:bg-[#E8E6DF]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block w-full text-left py-2.5 px-3 text-[#4A4A4A] font-medium hover:bg-[#E8E6DF] cursor-pointer"
          >
            Contact
          </Link>
        </div>
      )}
    </header>
  );
}