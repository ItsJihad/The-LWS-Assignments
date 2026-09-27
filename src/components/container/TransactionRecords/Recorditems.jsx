import ExpenseItem from './ExpenseItem'
import NoExpenseFound from './NoExpenseFound'

function Recorditems({ expense, setExpense ,NotFound,setNotFound }) {
  
  if (!expense.length) {
    setNotFound(true)
  }
  return (
    <section className='space-y-3'>
      {
        NotFound && <NoExpenseFound />
      }
      {
        NotFound || <ExpenseItem {...{ expense, setExpense }} />
      }


    </section>
  )
}

export default Recorditems
