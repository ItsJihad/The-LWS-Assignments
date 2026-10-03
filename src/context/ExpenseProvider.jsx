import { useState } from "react"
import ExpenseContext from "."
import data from "../../public/data"

function ExpenseProvider({ children }) {
    const [expense, setExpense] = useState(data[0])
    const [summary, setSummary] = useState(data[1])
    const [NotFound, setNotFound] = useState(false)


    return (
        <ExpenseContext.Provider value={{ expense, setExpense, summary, setSummary, NotFound, setNotFound }}>
            {children}
        </ExpenseContext.Provider>
    )
}

export default ExpenseProvider
