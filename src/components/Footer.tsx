import { Link, useLocation } from 'react-router-dom';

interface FooterProps {
  onOpenBookModal: () => void;
}

export function Footer({ onOpenBookModal }: FooterProps) {
  const location = useLocation();

  const NAV_ITEMS = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/philosophy', label: 'Philosophy' },
    { path: '/mvps', label: 'MVPs' },
    { path: '/impact', label: 'Impact' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path;
  };

  const linkClass = (path: string) =>
    isActive(path)
      ? 'text-[#facc15] font-bold underline cursor-pointer whitespace-nowrap'
      : 'text-[#a1a1aa] hover:text-[#ef4444] hover:underline cursor-pointer whitespace-nowrap';

  return (
    <footer className="w-full bg-[#121214] border-t-2 border-[#27272a]">
      <div className="flex flex-col md:flex-row justify-between items-center w-full px-6 md:px-12 py-8 max-w-7xl mx-auto gap-6">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <span className="text-lg font-headline font-black uppercase tracking-tighter text-[#fafafa]">
            AYUSH VISHWAKARMA
          </span>
          <span className="text-sm font-body text-[#71717a]">
            © 2025 Ayush Vishwakarma. All rights reserved.
          </span>
        </div>
        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap justify-center items-center gap-6 font-headline text-sm uppercase"
        >
          {NAV_ITEMS.map((item) => (
            <Link key={item.path} to={item.path} className={linkClass(item.path)}>
              {item.label}
            </Link>
          ))}
          <Link to="/#contact" className="text-[#a1a1aa] hover:text-[#ef4444] hover:underline cursor-pointer whitespace-nowrap">
            Contact
          </Link>
          <button
            type="button"
            onClick={onOpenBookModal}
            className="text-[#a1a1aa] hover:text-[#ef4444] hover:underline cursor-pointer whitespace-nowrap"
          >
            Book a Call
          </button>
        </nav>
      </div>
    </footer>
  );
}