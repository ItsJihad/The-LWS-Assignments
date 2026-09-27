function NoExpenseFound() {
  return (
    <div className="bg-white rounded-2xl p-8 sm:p-10 border border-[#111827]/10 shadow-sm flex flex-col items-center justify-center text-center min-h-[240px]">

      {/* Icon */}
      <div className="w-14 h-14 rounded-2xl bg-[#FFF5E6] border border-[#111827]/10 flex items-center justify-center text-2xl mb-4">
        <img src="/empty-state.svg" />
      </div>

      {/* Message */}
      <h3 className="text-base sm:text-lg font-bold text-[#111827]">
        No Expenses Found
      </h3>

      <p className="text-sm text-[#6B7280] mt-1 max-w-sm">
        There are no expenses matching your current search or filter.
      </p>


    </div>
  );
}

export default NoExpenseFound;
