import CategoryFilter from "./CategoryFilter";
import SortControls from "./SortControls";

function FilterBody({expense}) {
  return (
    <section className="bg-white rounded-3xl p-5 sm:p-6 border border-[#111827]/10 shadow-sm space-y-4">
      <div className="block md:hidden w-full">
        <div className="relative">
          <input
            type="text"
            id="mobileSearchInput"
            placeholder="Search expenses by title..."
            className="w-full pl-10 pr-10 py-2 bg-[#FFF5E6]/60 border border-[#111827]/15 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#80A1C1]"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-[#6B7280]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </div>
        </div>
      </div>
      <div className="lg:flex gap-5">
        <CategoryFilter expense={expense} />
        <SortControls />
      </div>
    </section>
  );
}

export default FilterBody;
