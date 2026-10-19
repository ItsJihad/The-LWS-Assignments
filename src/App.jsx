import { useContext } from "react";
import BookGrid from "./components/Books/BookGrid";
import CatalogControls from "./components/Filters/CatalogControls";
import MobileFilterChips from "./components/Filters/MobileFilterChips";
import SidebarFilters from "./components/Filters/SidebarFilters";
import Footer from "./components/Layout/Footer";
import Header from "./components/Layout/Header";
import HeroBanner from "./components/Layout/HeroBanner";
import ToastContainer from "./components/Common/ToastContainer";
import ApiContext from "./context/ApiContext";

export default function App() {
  const { AllBooks } = useContext(ApiContext);

  return (
    <div className="min-h-screen flex flex-col antialiased selection:bg-[#0077BC] selection:text-white bg-[#0A0A0A] text-[#F3F4F6] overflow-x-hidden">
      <ToastContainer />
      <Header />
      <HeroBanner />

      <main
        id="books-catalog"
        className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full scroll-mt-20"
      >
        <MobileFilterChips />

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <SidebarFilters />

          <section className="flex-1 w-full">
            <CatalogControls />
            <BookGrid Books={AllBooks} />
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
