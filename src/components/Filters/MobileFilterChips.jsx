
import { useContext, useState } from "react";
import ApiContext from "../../context/ApiContext";
import useFetch from "../../hooks/useFetch";

export default function MobileFilterChips({ setLoadedBooks }) {
  const { setFilteredBooks, setLoader } = useContext(ApiContext);

  const [activeGenre, setActiveGenre] = useState(null);
  const [activeRating, setActiveRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const { Apidata: Genres } = useFetch(
    "http://localhost:4020/api/genres"
  );

  const activeClass =
    "bg-[#0077BC] text-white border-[#0077BC]";

  const inactiveClass =
    "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700";

  const HandleReset = () => {
    setFilteredBooks(null);
    setActiveGenre(null);
    setActiveRating(0);
    setLoadedBooks(50);
  };

  const HandleGenre = async (genre) => {
    if (!genre) return;

    if (genre === "all") {
      HandleReset();
      return;
    }

    setActiveGenre(genre);
    setActiveRating(0);
    setLoader(true);


    try {
      const res = await fetch(
        `http://localhost:4020/api/books?genre=${encodeURIComponent(genre)}`
      );

      if (!res.ok) throw new Error("Failed to fetch genre books");

      const data = await res.json();
      setFilteredBooks(data.data);
      setLoadedBooks(data.data.length)
    } catch (error) {
      console.error(error);
    } finally {
      setLoader(false);
    }
  };

  const HandleRating = async (rating) => {
    if (!rating) return;

    setActiveRating(rating);
    setActiveGenre(null);
    setLoader(true);

    try {
      const res = await fetch(
        `http://localhost:4020/api/books?minRating=${rating}`
      );

      if (!res.ok) throw new Error("Failed to fetch rated books");

      const data = await res.json();
      setFilteredBooks(data.data);
      setLoadedBooks(data.data.length)
    } catch (error) {
      console.error(error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <div className="lg:hidden mb-6">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-mono-code font-bold text-neutral-400 uppercase tracking-wider">
          Filter by Genre
        </span>

        <button
          id="btn-toggle-mobile-filters"
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          className="text-xs font-mono-code font-bold text-[#0077BC] hover:text-white flex items-center gap-1.5 py-1.5 px-3 rounded-lg bg-neutral-900 border border-neutral-800 cursor-pointer transition-colors"
        >
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <polygon
              points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"
              strokeWidth="2.5"
            />
          </svg>

          <span>
            {showFilters ? "Hide Filters" : "Filters & Rating"}
          </span>
        </button>
      </div>

      {/* Horizontal Scrollable Genre Pills */}
      <div className="flex items-center gap-2 overflow-x-auto overflow-y-hidden pb-2 scrollbar-none">
        {Genres?.map((genre) => (
          <button
            key={genre}
            onClick={() => HandleGenre(genre)}
            className={`filter-genre shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold font-mono-code border transition-all cursor-pointer ${activeGenre === genre
              ? "bg-[#0077BC] text-white border-[#0077BC]"
              : "bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700"
              }`}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* Expandable Rating Filters */}
      {showFilters && (
        <div className="mt-3 p-4 rounded-xl border border-neutral-800 bg-[#111111]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-mono-code font-bold text-neutral-400 uppercase tracking-wider">
              Minimum Rating
            </span>

            <button
              onClick={HandleReset}
              className="text-xs font-mono-code font-bold text-neutral-400 hover:text-[#DC2626] cursor-pointer transition-colors"
            >
              Reset All
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              onClick={HandleReset}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer ${activeRating === 0 && activeGenre === null
                ? activeClass
                : inactiveClass
                }`}
            >
              Any Rating
            </button>

            <button
              onClick={() => HandleRating(4.8)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer ${activeRating === 4.8 ? activeClass : inactiveClass
                }`}
            >
              <span className="text-amber-400">★★★★★</span> 4.8+
            </button>

            <button
              onClick={() => HandleRating(4.6)}
              className={`px-3.5 py-2 rounded-lg text-xs font-bold font-mono-code border transition-all cursor-pointer ${activeRating === 4.6 ? activeClass : inactiveClass
                }`}
            >
              <span className="text-amber-400">★★★★☆</span> 4.6+
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
