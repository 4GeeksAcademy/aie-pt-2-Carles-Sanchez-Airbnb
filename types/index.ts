export interface Accommodation {
  id: string;
  title: string;
  pricePerNight: number;
  rating: number;
  reviewsCount: number;
  location: string;
  host: Host;
  photos: string[];
  amenities: Amenity[];
  category: string;
}

export interface Host {
  name: string;
  avatar: string;
  yearsAsHost: number;
}

export interface Amenity {
  icon: string;
  label: string;
}

export interface Category {
  id: string;
  label: string;
  icon: string;
}

export type SortOrder = "asc" | "desc";