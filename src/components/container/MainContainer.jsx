import SummaryBoard from "./Analytics_Summaries/SummaryBoard"
import FilterBody from "./FilterToolbar/FilterBody"
import SpendingBoard from "./Spending_Overview/SpendingBoard"
import RecordBoard from "./TransactionRecords/RecordBoard"

function MainContainer({expense,setExpense,summary,setSummary}) {
    return (
        <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                   <SummaryBoard summary={summary}/>
                   <SpendingBoard expense={expense}/>
                   <FilterBody/>
                   <RecordBoard/>
        </div>
    )
}

export default MainContainer
