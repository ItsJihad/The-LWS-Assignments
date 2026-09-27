import ExpenseItem from './ExpenseItem'
import NoExpenseFound from './NoExpenseFound'

function Recorditems() {
  return (
    <section className='space-y-3'>
      <ExpenseItem/>
      <NoExpenseFound/>
    </section>
  )
}

export default Recorditems
