import React from 'react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  activePath?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export const Header: React.FC<HeaderProps> = ({ activePath = '/', ctaHref = '#', ctaLabel = 'Discuss your project' }) => {
  const navItems = [
    { label: 'Services', href: '/homepage#services', path: '/homepage' },
    { label: 'Solutions', href: '/homepage#solutions', path: '/homepage' },
    { label: 'About', href: '/aboutme', path: '/aboutme' },
    { label: 'Contact', href: '/contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-slate-900">[YOUR AGENCY NAME]</span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                className={`text-sm font-medium transition-colors ${
                  activePath === item.path
                    ? 'text-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-4">
            <Link
              to={ctaHref}
              className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700"
            >
              {ctaLabel}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};