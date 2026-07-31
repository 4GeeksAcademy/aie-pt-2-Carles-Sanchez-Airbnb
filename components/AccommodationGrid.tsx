import { Accommodation } from "@/types";
import AccommodationCard from "./AccommodationCard";

interface AccommodationGridProps {
  accommodations: Accommodation[];
}

export default function AccommodationGrid({ accommodations }: AccommodationGridProps) {
  if (accommodations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <span className="text-4xl mb-3">🔍</span>
        <p className="text-zinc-600">No se encontraron alojamientos.</p>
        <p className="text-zinc-400 text-sm">Prueba con otro término de búsqueda.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {accommodations.map((accommodation) => (
        <AccommodationCard key={accommodation.id} accommodation={accommodation} />
      ))}
    </div>
  );
}