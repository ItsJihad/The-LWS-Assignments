import ExpenseCard from "./ExpenseCard"
import MonthlyBudgetCard from "./MonthlyBudgetCard"
import TotalEntriesCard from "./TotalEntriesCard"
function SummaryBoard( ) {


  
  


  return (
    <section className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
      <ExpenseCard />
      <TotalEntriesCard />
      <MonthlyBudgetCard  />
    </section>
  )
}

export default SummaryBoard
