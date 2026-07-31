"use client";

import { useState, useEffect } from "react";
import { Accommodation, SortOrder } from "@/types";
import { accommodations as allAccommodations } from "@/data/mock";
import Navbar from "@/components/Navbar";
import CatalogHeader from "@/components/CatalogHeader";
import AccommodationGrid from "@/components/AccommodationGrid";
import MapPlaceholder from "@/components/MapPlaceholder";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function CatalogPage() {
  const [accommodations, setAccommodations] = useState<Accommodation[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

  // Simulate data loading
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setAccommodations(allAccommodations);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Sort accommodations by price
  const sortedAccommodations = [...accommodations].sort((a, b) =>
    sortOrder === "asc" ? a.pricePerNight - b.pricePerNight : b.pricePerNight - a.pricePerNight
  );

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-7xl mx-auto">
        <CatalogHeader
          resultsCount={sortedAccommodations.length}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
        />

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="flex flex-col md:flex-row gap-6 px-4 md:px-0 pb-8">
            {/* List of cards */}
            <div className="flex-1">
              <AccommodationGrid accommodations={sortedAccommodations} />
            </div>

            {/* Map area - below on mobile, right side on desktop */}
            <div className="w-full md:w-80 lg:w-96 shrink-0">
              <div className="md:sticky md:top-24">
                <MapPlaceholder />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}