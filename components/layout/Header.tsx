'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Programs', path: '/programs' },
    { name: 'Get Involved', path: '/get-involved' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="bg-[#0a0e12]/95 backdrop-blur-md text-white sticky top-0 z-50 border-b border-[#d4a574]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#d4a574] to-[#e8b86d] rounded-full flex items-center justify-center shadow-lg">
              <span className="text-black font-bold text-xl">MM</span>
            </div>
            <div className="hidden md:block">
              <div className="font-bold text-lg">Moses Mentoring</div>
              <div className="text-xs text-gray-400">Foundation</div>
            </div>
          </Link>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="text-gray-300 hover:text-[#d4a574] transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <Link
            href="/get-involved"
            className="hidden md:inline-flex bg-gradient-to-r from-[#d4a574] to-[#e8b86d] hover:from-[#e8b86d] hover:to-[#d4a574] text-black px-6 py-2 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl"
          >
            Donate
          </Link>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className="block py-2 text-gray-300 hover:text-[#d4a574] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="/get-involved"
              className="block mt-4 bg-gradient-to-r from-[#d4a574] to-[#e8b86d] text-black px-6 py-3 rounded-lg font-semibold text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              Donate
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}