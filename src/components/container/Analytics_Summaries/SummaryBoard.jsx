import ExpenseCard from "./ExpenseCard"
import MonthlyBudgetCard from "./MonthlyBudgetCard"
import TotalEntriesCard from "./TotalEntriesCard"
function SummaryBoard({summary}) {


  
  


  return (
    <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
      <ExpenseCard summary={summary}/>
      <TotalEntriesCard summary={summary}/>
      <MonthlyBudgetCard summary={summary}/>
    </section>
  )
}

export default SummaryBoard
