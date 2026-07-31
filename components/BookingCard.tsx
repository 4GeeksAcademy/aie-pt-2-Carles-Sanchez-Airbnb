"use client";

import { useState } from "react";

interface BookingCardProps {
  pricePerNight: number;
}

export default function BookingCard({ pricePerNight }: BookingCardProps) {
  const [guests, setGuests] = useState(1);
  const minGuests = 1;
  const maxGuests = 16;

  const total = pricePerNight * guests;

  return (
    <div className="border border-zinc-300 rounded-2xl p-6 shadow-lg bg-white">
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-xl font-bold text-zinc-800">{pricePerNight}€</span>
        <span className="text-sm text-zinc-500">noche</span>
      </div>

      {/* Date inputs */}
      <div className="flex border border-zinc-300 rounded-lg overflow-hidden mb-4">
        <div className="flex-1 border-r border-zinc-300 p-3">
          <p className="text-xs font-semibold text-zinc-700 uppercase">Llegada</p>
          <p className="text-sm text-zinc-500">Añadir fecha</p>
        </div>
        <div className="flex-1 p-3">
          <p className="text-xs font-semibold text-zinc-700 uppercase">Salida</p>
          <p className="text-sm text-zinc-500">Añadir fecha</p>
        </div>
      </div>

      {/* Guest counter */}
      <div className="flex items-center justify-between border border-zinc-300 rounded-lg px-4 py-3 mb-4">
        <span className="text-sm text-zinc-700">
          {guests} {guests === 1 ? "huésped" : "huéspedes"}
        </span>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setGuests(Math.max(minGuests, guests - 1))}
            disabled={guests <= minGuests}
            className="w-7 h-7 rounded-full border border-zinc-300 flex items-center justify-center text-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed hover:border-zinc-800 transition"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <button
            onClick={() => setGuests(Math.min(maxGuests, guests + 1))}
            disabled={guests >= maxGuests}
            className="w-7 h-7 rounded-full border border-zinc-300 flex items-center justify-center text-zinc-600 disabled:opacity-30 disabled:cursor-not-allowed hover:border-zinc-800 transition"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>
        </div>
      </div>

      {/* CTA Button */}
      <button className="w-full py-3 bg-gradient-to-r from-rose-500 to-pink-600 text-white font-semibold rounded-lg hover:from-rose-600 hover:to-pink-700 transition mb-4">
        Reservar
      </button>

      {/* Price breakdown */}
      <div className="space-y-2 text-sm text-zinc-600">
        <div className="flex justify-between">
          <span>{pricePerNight}€ x {guests} {guests === 1 ? "noche" : "noches"}</span>
          <span>{total}€</span>
        </div>
        <div className="flex justify-between border-t border-zinc-200 pt-2 font-semibold text-zinc-800">
          <span>Total</span>
          <span>{total}€</span>
        </div>
      </div>
    </div>
  );
}