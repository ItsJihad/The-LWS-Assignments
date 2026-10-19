import { useContext } from "react";
import BookGrid from "./components/BookGrid";
import CatalogControls from "./components/CatalogControls";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import MobileFilterChips from "./components/MobileFilterChips";
import SidebarFilters from "./components/SidebarFilters";
import ToastContainer from "./components/ToastContainer";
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
