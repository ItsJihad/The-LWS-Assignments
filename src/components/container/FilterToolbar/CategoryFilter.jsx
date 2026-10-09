import { useContext } from "react";
import ExpenseContext from "../../../context";

function CategoryFilter() {
  const { CurrentExpense } = useContext(ExpenseContext)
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

      {CurrentExpense.map(exp => (
        <button key={exp.id}
          data-category="Food"
          className="filter-pill px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap bg-[#FFF5E6] hover:bg-[#FAD4C0]/50 text-[#111827] transition-all cursor-pointer border border-[#111827]/10"
        >
          {exp.icon} {exp.category}
        </button>
      ))}


    </div>
  );
}

export default CategoryFilter;

