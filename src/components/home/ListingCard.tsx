"use client";

import {ContentResponse} from "@/lib/api/aspida/@types";
import {useFavorite} from "@/hooks/useFavorite";

interface ListingCardProps {
  listing: ContentResponse;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const { isFav, isLoading, error, toggleFavorite } = useFavorite(listing.id, listing.isFavorite);

  return (
    <article className="group cursor-pointer">
      {/* Image */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-airbnb-light mb-3">
        <img
          src={listing.images[0]}
          alt={listing.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Favorite button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleFavorite();
          }}
          disabled={isLoading}
          className="absolute top-3 right-3 p-1.5 hover:scale-110 transition-transform disabled:opacity-50 disabled:pointer-events-none"
          aria-label={isFav ? "お気に入りから削除" : "お気に入りに追加"}
        >
          <svg viewBox="0 0 32 32" className="w-6 h-6" aria-hidden="true">
            <path
              d="M16 28c0 0-14-8.954-14-18a8 8 0 0 1 14-5.292A8 8 0 0 1 30 10c0 9.046-14 18-14 18z"
              fill={isFav ? "#FF385C" : "rgba(0,0,0,0.5)"}
              stroke={isFav ? "#FF385C" : "white"}
              strokeWidth="2"
            />
          </svg>
        </button>

        {/* Guest favorite badge */}
        {listing.isGuestFavorite && (
          <div className="absolute top-3 left-3 bg-white text-airbnb-dark text-xs font-semibold px-3 py-1 rounded-full shadow-sm">
            ゲストのお気に入り
          </div>
        )}
      </div>

      {/* Error notification */}
      {error && (
        <div role="alert" className="text-red-500 text-xs mb-1">
          {error}
        </div>
      )}

      {/* Info */}
      <div className="flex justify-between items-start">
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm truncate">{listing.title}</p>
          <p className="text-airbnb-gray text-sm truncate">{listing.location}</p>
          <p className="text-airbnb-gray text-sm truncate">{listing.distance}</p>
          <p className="text-airbnb-gray text-sm">{listing.dates}</p>
          <p className="text-sm mt-1">
            <span className="font-semibold">¥{listing.price.toLocaleString()}</span>
            <span className="text-airbnb-gray"> / 泊</span>
          </p>
        </div>

        {/* Rating */}
        {listing.rating !== null && (
          <div className="flex items-center gap-1 text-sm flex-shrink-0 ml-2">
            <svg viewBox="0 0 32 32" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
              <path d="M15.094 1.579l-4.124 8.885-9.86 1.27a1 1 0 0 0-.542 1.736l7.293 6.565-1.965 9.852a1 1 0 0 0 1.483 1.061L16 25.951l8.625 4.997a1 1 0 0 0 1.482-1.06l-1.965-9.853 7.293-6.565a1 1 0 0 0-.541-1.735l-9.86-1.271-4.124-8.885a1 1 0 0 0-1.816 0z" />
            </svg>
            <span>{listing.rating}</span>
          </div>
        )}
      </div>
    </article>
  );
}
