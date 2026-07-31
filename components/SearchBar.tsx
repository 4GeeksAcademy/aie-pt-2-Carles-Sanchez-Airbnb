"use client";

import { useState } from "react";

interface SearchBarProps {
  onSearch?: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    onSearch?.(value);
  };

  return (
    <div className="relative w-full">
      <div className="flex items-center border border-zinc-300 rounded-full px-4 py-2 shadow-sm hover:shadow-md transition cursor-pointer">
        <svg className="w-4 h-4 text-zinc-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          placeholder="¿Dónde quieres ir?"
          value={query}
          onChange={handleChange}
          className="flex-1 ml-2 text-sm text-zinc-700 placeholder-zinc-500 outline-none bg-transparent"
        />
      </div>
    </div>
  );
}