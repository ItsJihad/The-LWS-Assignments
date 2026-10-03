import { useContext } from 'react'
import ExpenseContext from '../../../context'
import ExpenseItem from './ExpenseItem'
import NoExpenseFound from './NoExpenseFound'

function Recorditems() {
  const { expense, setExpense, NotFound, setNotFound } = useContext(ExpenseContext)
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
