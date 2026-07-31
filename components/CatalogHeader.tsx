"use client";

import { SortOrder } from "@/types";

interface CatalogHeaderProps {
  resultsCount: number;
  sortOrder: SortOrder;
  onSortChange: (order: SortOrder) => void;
}

export default function CatalogHeader({ resultsCount, sortOrder, onSortChange }: CatalogHeaderProps) {
  return (
    <div className="flex items-center justify-between py-4 px-4 md:px-0">
      <p className="text-sm text-zinc-600">
        <span className="font-semibold text-zinc-800">{resultsCount}</span> alojamientos
      </p>
      <div className="flex items-center gap-2">
        <label htmlFor="sort" className="text-sm text-zinc-600 hidden sm:inline">
          Ordenar por:
        </label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => onSortChange(e.target.value as SortOrder)}
          className="text-sm border border-zinc-300 rounded-lg px-3 py-1.5 bg-white text-zinc-700 outline-none focus:border-zinc-500"
        >
          <option value="asc">Precio: menor a mayor</option>
          <option value="desc">Precio: mayor a menor</option>
        </select>
      </div>
    </div>
  );
}