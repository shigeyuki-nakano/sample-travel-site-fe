export interface Listing {
  id: number;
  title: string;
  location: string;
  distance: string;
  dates: string;
  price: number;
  rating: number | null;
  reviewCount: number;
  isFavorite: boolean;
  images: string[];
  isGuestFavorite: boolean;
}
