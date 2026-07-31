import { Amenity } from "@/types";

interface AmenitiesGridProps {
  amenities: Amenity[];
}

export default function AmenitiesGrid({ amenities }: AmenitiesGridProps) {
  return (
    <div className="py-4 border-b border-zinc-200">
      <h2 className="text-base font-semibold text-zinc-800 mb-3">Servicios</h2>
      <div className="grid grid-cols-2 gap-3">
        {amenities.map((amenity, index) => (
          <div key={index} className="flex items-center gap-2 text-sm text-zinc-700">
            <span className="text-lg">{amenity.icon}</span>
            <span>{amenity.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}