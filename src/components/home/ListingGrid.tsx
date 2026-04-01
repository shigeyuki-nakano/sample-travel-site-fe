import ListingCard from "@/components/home/ListingCard";
import {getContents} from "@/lib/api/client/contents"

export default async function ListingGrid() {
  const listings = await getContents()

  return (
    <section className="max-w-screen-xl mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {listings.contents.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </section>
  );
}
