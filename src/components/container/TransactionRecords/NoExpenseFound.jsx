function NoExpenseFound() {
  return (
    <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#111827]/10 shadow-sm flex flex-col items-center justify-center text-center min-h-[240px]">
      
      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-[#FFF5E6] border border-[#111827]/10 flex items-center justify-center text-2xl mb-4">
        🧾
      </div>

      {/* Message */}
      <h3 className="text-base sm:text-lg font-bold text-[#111827]">
        No Expenses Found
      </h3>

      <p className="text-sm text-[#6B7280] mt-1 max-w-sm">
        There are no expenses matching your current search or filter.
      </p>

      {/* Optional CTA */}
      <button
        className="mt-5 px-4 py-2 rounded-xl bg-[#FAD4C0] hover:bg-[#f5c0a7] text-[#111827] text-sm font-semibold border border-[#111827]/10 transition-all cursor-pointer"
      >
        Clear Filters
      </button>

    </div>
  );
}

export default NoExpenseFound;
