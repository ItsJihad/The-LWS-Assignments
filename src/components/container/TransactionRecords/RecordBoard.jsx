import { useContext } from "react"
import ExpenseContext from "../../../context/index.js"
import Recorditems from "./Recorditems.jsx"

function RecordBoard() {
    const { CurrentExpense } = useContext(ExpenseContext)
    return (
        <section className='space-y-4'>
            <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-[#111827]">Transactions &amp; Records</h2>
                    <span id="activeCountBadge" className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#80A1C1]/20 text-[#111827]">
                        {CurrentExpense.length} Records
                    </span>
                </div>
                <div className="text-xs text-[#6B7280]">
                    Click pencil to edit, trash to delete
                </div>
            </div>



            <Recorditems />
        </section>
    )
}

export default RecordBoard
