import { useContext, useEffect, useState } from "react";
import { ToastContainer } from "react-toastify";
import BookGrid from "./components/Books/BookGrid.jsx";
import CatalogControls from "./components/Filters/CatalogControls.jsx";
import MobileFilterChips from "./components/Filters/MobileFilterChips.jsx";
import SidebarFilters from "./components/Filters/SidebarFilters.jsx";
import Footer from "./components/Layout/Footer";
import Header from "./components/Layout/Header";
import HeroBanner from "./components/Layout/HeroBanner.jsx";
import TheShelf from "./components/ShelfComponents/TheShelf";
import ApiContext from "./context/ApiContext";
import useFetch from "./hooks/useFetch";

export default function App() {
  const { AllBooks } = useContext(ApiContext);
  const [OpenShelf, setShelf] = useState(true);
  const [loadedBooks, setLoadedBooks] = useState(
    AllBooks.length ? AllBooks.length : 50,
  );
  const [summary, setSummary] = useState({
    totalBooks: 0,
    currentlyReading: 0,
    completedBooks: 0,
  });
  const { Apidata: summaryData } = useFetch(
    "http://localhost:4020/api/reading-list/summary",
  );

  useEffect(() => {
    (() => {
      if (summaryData && !Array.isArray(summaryData)) {
        setSummary(summaryData);
      }
    })();
  }, [summaryData]);

  const [results, setResults] = useState(null);
  const [sorted, setSorted] = useState(null);

  return (

    <div className="min-h-screen flex flex-col antialiased selection:bg-[#0077BC] selection:text-white bg-[#0A0A0A] text-[#F3F4F6] overflow-x-hidden">
      <ToastContainer position="bottom-right" autoClose={3000} />
      <Header {...{ setShelf, summary, setResults, setLoadedBooks }} />
      {(OpenShelf && (
        <section>
          <HeroBanner {...{ setShelf, summary, setSummary }} />
          <main
            id="books-catalog"
            className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 w-full scroll-mt-20"
          >
            <MobileFilterChips setLoadedBooks={setLoadedBooks} />
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              <SidebarFilters setLoadedBooks={setLoadedBooks} />

              <section className="flex-1 w-full">
                <CatalogControls  {...{ loadedBooks, setSorted, setLoadedBooks }} />

                <BookGrid {...{ AllBooks, results, sorted, setSummary }} />
              </section>
            </div>
          </main>
        </section>
      )) || (
          <section>
            <TheShelf {...{ setShelf, summary, setSummary }} />
          </section>
        )}

      <Footer />
    </div>
  );
}
