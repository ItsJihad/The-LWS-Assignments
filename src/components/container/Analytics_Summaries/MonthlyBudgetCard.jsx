import { useContext } from "react";
import ExpenseContext from "../../../context";

function MonthlyBudgetCard() {
  const { summary } = useContext(ExpenseContext)
  return (
    <div className="bg-gradient-to-br from-[#FFF5E6] to-[#FAD4C0]/40 rounded-3xl p-6 border border-[#111827]/10 shadow-sm hover:shadow-md transition-shadow lg:col-span-2 flex flex-col justify-between">

      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
            {summary[2].title}
          </span>

          <h3 className="text-xl font-bold text-[#111827] mt-0.5">
            ${summary[2].value.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })} Limit
          </h3>
        </div>

        <div className="text-right">
          <span className="text-xs text-[#6B7280]">
            Remaining
          </span>

          <p
            className="text-lg font-bold font-mono text-[#16A34A]"
            id="budgetRemainingDisplay"
          >
            ${summary[2].remaining.toLocaleString("en-US", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2
            })}
          </p>
        </div>
      </div>

      <div className="my-4">
        <div className="flex items-center justify-between text-xs font-medium text-[#111827] mb-1.5">
          <span>{summary[2].spentPercentage.toFixed(1)}%</span>
          <span>Limit: ${summary[2].value.toLocaleString("en-US", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}</span>
        </div>

        <div className="w-full bg-white/70 h-3 rounded-full overflow-hidden p-0.5 border border-[#111827]/10">
          <div
            id="budgetProgressBar"
            className="bg-[#111827] h-full rounded-full transition-all duration-500"
            style={{ width: `${summary[2].spentPercentage.toFixed(1)}%` }}
          ></div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#6B7280] pt-2 border-t border-[#111827]/10">
        <span className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
          Healthy spending pace
        </span>

        <span className="font-medium">
          {summary[2].daysLeft} Days Left
        </span>
      </div>

    </div>
  );
}

export default MonthlyBudgetCard;