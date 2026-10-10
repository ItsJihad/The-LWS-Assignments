import { useContext } from "react";
import ExpenseContext from "../../../context";

function MiniCard() {
  const { CurrentExpense } = useContext(ExpenseContext);
//GPT HELPED here
  const categoryTotals = CurrentExpense.reduce((totals, exp) => {
    const category = exp.category;

    if (!totals[category]) {
      totals[category] = {
        icon: exp.icon,
        amount: 0,
      };
    }

    totals[category].amount += Number(exp.amount);

    return totals;
  }, {});

  //mainly used to reduce the category and value into single value for each category, so that we can display the total amount spent in each category.
//--------------------------------------------------------------------
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
      {Object.entries(categoryTotals).map(([category, data]) => (
        <div
          key={category}
          className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between"
        >
          <span className="text-xs text-[#6B7280] font-medium">
            {data.icon} {category}
          </span>

          <span className="text-sm font-bold font-mono text-[#111827] mt-1">
            $
            {data.amount.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </span>
        </div>
      ))}
    </div>
  );
}

export default MiniCard;
