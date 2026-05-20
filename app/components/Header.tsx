'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/sellers', label: 'Sellers' },
    { href: '/buyers', label: 'Buyers' },
    { href: '/investors', label: 'Investors' },
    { href: '/business-owners', label: 'Business Owners' },
    { href: '/cash-offers', label: 'Cash Offers' },
    { href: '/about', label: 'About' },
    { href: '/listings', label: 'Listings' },
    { href: '/blog', label: 'Blog' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-secondary-bg border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-2xl font-bold text-accent hover:text-opacity-80 transition">
            Ahmad Soughar
          </Link>

          <button
            className="md:hidden text-accent"
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>

          <div className={`absolute md:relative top-16 md:top-0 left-0 right-0 md:flex gap-8 bg-secondary-bg md:bg-transparent border-b md:border-b-0 border-border md:border-none px-4 md:px-0 pb-4 md:pb-0 ${isOpen ? 'block' : 'hidden'}`}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block md:inline text-foreground hover:text-accent transition py-2 md:py-0"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
