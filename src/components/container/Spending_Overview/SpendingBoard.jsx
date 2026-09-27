import MiniCard from "./MiniCard"

function SpendingBoard({expense}) {
    return (
        <section className="bg-white rounded-3xl p-6 border border-[#111827]/10 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                    <h2 className="text-base font-bold text-[#111827]">Category Spending Overview</h2>
                    <p className="text-xs text-[#6B7280]">Real-time dynamic category distribution</p>
                </div>
                <div className="text-xs font-semibold text-[#80A1C1] bg-[#80A1C1]/10 px-3 py-1.5 rounded-full self-start sm:self-auto">
                    Updated with State
                </div>
            </div>

            <MiniCard expense={expense}/>
        </section>
    )
}

export default SpendingBoard
