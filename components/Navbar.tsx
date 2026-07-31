"use client";

import Link from "next/link";
import { useState } from "react";
import SearchBar from "./SearchBar";

interface NavbarProps {
  onSearch?: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-zinc-200">
      <div className="flex items-center justify-between px-4 py-3 max-w-7xl mx-auto">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-rose-500 shrink-0">
          airbnb
        </Link>

        {/* Search - hidden on mobile, visible on desktop */}
        <div className="hidden md:block flex-1 max-w-md mx-4">
          <SearchBar onSearch={onSearch} />
        </div>

        {/* Right section */}
        <div className="flex items-center gap-3">
          <Link
            href="/catalogo"
            className="text-sm font-medium text-zinc-700 hover:text-zinc-900 hidden sm:block"
          >
            Hazte anfitrión
          </Link>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-2 p-2 rounded-full border border-zinc-300 hover:shadow-md transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
            <svg className="w-6 h-6 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile search bar */}
      <div className="md:hidden px-4 pb-3">
        <SearchBar onSearch={onSearch} />
      </div>
    </nav>
  );
}