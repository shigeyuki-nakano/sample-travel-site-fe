export interface Listing {
  id: string;
  title: string;
  location: string;
  distance: string;
  dates: string;
  price: number;
  rating: number;
  reviewCount: number;
  isFavorite: boolean;
  images: string[];
  isGuestFavorite?: boolean;
}
