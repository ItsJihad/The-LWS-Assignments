function CategoryFilter() {
  return (
    <div
      className="flex items-center gap-1.5 overflow-x-auto pb-2 lg:pb-0 scrollbar-none"
      id="categoryFilterContainer"
    >
      <button
        data-category="All"
        className="filter-pill active px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#111827] text-white transition-all cursor-pointer shadow-sm"
      >
        All Categories
      </button>

      <button
        data-category="Food"
        className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
      >
        🍱 Food
      </button>

      <button
        data-category="Rent"
        className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
      >
        🏠 Rent
      </button>

      <button
        data-category="Entertainment"
        className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
      >
        🎬 Entertainment
      </button>

      <button
        data-category="Medical"
        className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
      >
        💊 Medical
      </button>

      <button
        data-category="Utilities"
        className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
      >
        ⚡ Utilities
      </button>

      <button
        data-category="Shopping"
        className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
      >
        🛍️ Shopping
      </button>

      <button
        data-category="Other"
        className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
      >
        ✨ Other
      </button>
    </div>
  );
}

export default CategoryFilter;

