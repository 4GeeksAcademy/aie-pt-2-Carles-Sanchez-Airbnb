import Link from "next/link";
import { Accommodation } from "@/types";
import Rating from "./Rating";

interface AccommodationCardProps {
  accommodation: Accommodation;
}

export default function AccommodationCard({ accommodation }: AccommodationCardProps) {
  return (
    <Link href={`/rooms/${accommodation.id}`} className="group block">
      <div className="rounded-xl overflow-hidden bg-zinc-100 aspect-[4/3] relative mb-2">
        <div className="w-full h-full bg-gradient-to-br from-zinc-200 to-zinc-300 flex items-center justify-center">
          <svg className="w-12 h-12 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <button className="absolute top-3 right-3 p-1.5 rounded-full bg-white/80 hover:bg-white transition">
          <svg className="w-5 h-5 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>
      <div>
        <h3 className="text-sm font-medium text-zinc-800 truncate">{accommodation.title}</h3>
        <div className="text-sm text-zinc-500 mt-1">
          <span className="font-semibold text-zinc-800">{accommodation.pricePerNight}€</span>
          <span className="text-zinc-500"> noche</span>
          <span className="mx-1.5 text-zinc-300">·</span>
          <Rating value={accommodation.rating} />
        </div>
      </div>
    </Link>
  );
}