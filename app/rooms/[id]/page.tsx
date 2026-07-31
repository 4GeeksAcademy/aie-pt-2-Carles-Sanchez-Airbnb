"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Accommodation } from "@/types";
import { accommodations } from "@/data/mock";
import Navbar from "@/components/Navbar";
import PhotoGallery from "@/components/PhotoGallery";
import Rating from "@/components/Rating";
import HostInfo from "@/components/HostInfo";
import AmenitiesGrid from "@/components/AmenitiesGrid";
import BookingCard from "@/components/BookingCard";
import Breadcrumb from "@/components/Breadcrumb";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function RoomDetailPage() {
  const params = useParams();
  const [room, setRoom] = useState<Accommodation | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const found = accommodations.find((a) => a.id === params.id);
      setRoom(found || null);
      setLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [params.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4">
          <LoadingSpinner />
        </main>
      </div>
    );
  }

  if (!room) {
    return (
      <div className="min-h-screen bg-white">
        <Navbar />
        <main className="max-w-4xl mx-auto px-4 py-16 text-center">
          <p className="text-zinc-600">Alojamiento no encontrado.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 pb-12">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: "Resultados", href: "/catalogo" },
            { label: room.title },
          ]}
        />

        {/* Photo Gallery */}
        <PhotoGallery photos={room.photos} />

        {/* Room header */}
        <div className="py-4 border-b border-zinc-200">
          <h1 className="text-xl md:text-2xl font-semibold text-zinc-800 mb-2">
            {room.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-sm text-zinc-600">
            <Rating value={room.rating} reviewsCount={room.reviewsCount} />
            <span className="text-zinc-300">·</span>
            <span>{room.location}</span>
          </div>
        </div>

        {/* Host info */}
        <HostInfo host={room.host} />

        {/* Amenities */}
        <AmenitiesGrid amenities={room.amenities} />

        {/* Booking card */}
        <div className="mt-6 max-w-sm">
          <BookingCard pricePerNight={room.pricePerNight} />
        </div>
      </main>
    </div>
  );
}