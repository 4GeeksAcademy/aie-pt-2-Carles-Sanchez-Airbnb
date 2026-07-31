"use client";

import { useState } from "react";
import { Category } from "@/types";

const categories: Category[] = [
  { id: "playa", label: "Playa", icon: "🏖️" },
  { id: "mansiones", label: "Mansiones", icon: "🏰" },
  { id: "tendencias", label: "Tendencias", icon: "🔥" },
  { id: "piscinas", label: "Piscinas", icon: "🏊" },
  { id: "camping", label: "Camping", icon: "🏕️" },
  { id: "granjas", label: "Granjas", icon: "🐄" },
  { id: "islas", label: "Islas", icon: "🏝️" },
  { id: "vinos", label: "Vinos", icon: "🍷" },
];

interface CategoryFilterProps {
  onCategoryChange?: (categoryId: string | null) => void;
}

export default function CategoryFilter({ onCategoryChange }: CategoryFilterProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const handleClick = (categoryId: string) => {
    const newId = activeCategory === categoryId ? null : categoryId;
    setActiveCategory(newId);
    onCategoryChange?.(newId);
  };

  return (
    <div className="flex gap-6 overflow-x-auto px-4 py-3 scrollbar-hide border-b border-zinc-200">
      {categories.map((cat) => (
        <button
          key={cat.id}
          onClick={() => handleClick(cat.id)}
          className={`flex flex-col items-center gap-1 shrink-0 transition pb-2 border-b-2 ${
            activeCategory === cat.id
              ? "border-zinc-900 text-zinc-900"
              : "border-transparent text-zinc-500 hover:text-zinc-700"
          }`}
        >
          <span className="text-xl">{cat.icon}</span>
          <span className="text-xs font-medium whitespace-nowrap">{cat.label}</span>
        </button>
      ))}
    </div>
  );
}