"use client";

import { useState, useEffect } from "react";
import { Accommodation } from "@/types";
import { accommodations as allAccommodations } from "@/data/mock";
import Navbar from "@/components/Navbar";
import CategoryFilter from "@/components/CategoryFilter";
import AccommodationGrid from "@/components/AccommodationGrid";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);

  // Simulate data loading with useEffect
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setAccommodations(allAccommodations);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Filter by search query and category
  const filteredAccommodations = accommodations.filter((acc) => {
    const matchesSearch =
      acc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      acc.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory ? acc.category === activeCategory : true;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-white">
      <Navbar onSearch={setSearchQuery} />
      <CategoryFilter onCategoryChange={setActiveCategory} />

      <main className="max-w-7xl mx-auto px-4 py-6">
        {loading ? (
          <LoadingSpinner />
        ) : (
          <AccommodationGrid accommodations={filteredAccommodations} />
        )}
      </main>
    </div>
  );
}
