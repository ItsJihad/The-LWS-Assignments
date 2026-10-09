import { useContext } from "react";
import ExpenseContext from "../../../context";

function MiniCard() {
    const { CurrentExpense } = useContext(ExpenseContext)


    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3" >
            {
                CurrentExpense.map(exp => (
                    <div key={exp.id} className="p-3 bg-[#FFF5E6] rounded-2xl border border-[#111827]/5 flex flex-col justify-between">
                        <span className="text-xs text-[#6B7280] font-medium">
                            {exp.icon} {exp.category}
                        </span>

                        <span
                            className="text-sm font-bold font-mono text-[#111827] mt-1"
                            id="cat-food-total"
                        >
                            ${exp.amount.toLocaleString("en-US", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}
                        </span>
                    </div>
                ))
            }
        </div>
    );
}

export default MiniCard;

