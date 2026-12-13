import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { Language } from '../data/shopData';
import { DrcLogo } from './DrcLogo';

interface HeaderProps {
  shopName: string;
  language: Language;
  onBookClick: () => void;
}

export function Header({ shopName, language, onBookClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isUr = language === 'ur';

  const handleBook = () => {
    setMobileOpen(false);
    onBookClick();
  };

  const navLinks = [
    { href: '#services', label: isUr ? 'Services' : 'Services' },
    { href: '#repair-guide', label: isUr ? 'Fault Guide' : 'Fault Guide' },
    { href: '#workshop', label: isUr ? 'Workshop' : 'Workshop' },
    { href: '#booking', label: isUr ? 'Contact' : 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="inline-flex items-center gap-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B91C1C] rounded"
        >
          <DrcLogo className="w-10 h-10 shrink-0" />
          <span>{shopName}</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleBook}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#B91C1C] hover:bg-[#991B1B] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B91C1C] cursor-pointer"
          >
            {isUr ? 'Repair Book Karein' : 'Book a Repair'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="md:hidden p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-slate-200 bg-white px-4 py-3 flex flex-col gap-1"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="py-2.5 px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-md"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
