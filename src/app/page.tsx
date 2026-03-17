import Header from "@/components/layout/Header";
import CategoryFilter from "@/components/home/CategoryFilter";
import ListingGrid from "@/components/home/ListingGrid";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <CategoryFilter />
        <ListingGrid />
      </main>
      <Footer />
    </div>
  );
}
