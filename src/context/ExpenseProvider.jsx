import { useReducer, useState } from "react"
import ExpenseContext from "."
import data from "../../public/data"
import { ExpenseActions } from "../components/reducers/ExpenseActions"
import ExpenseReducer from "../components/reducers/ExpenseReducer"

function ExpenseProvider({ children }) {
    const expense = data
    const [CurrentExpense, dispatch] = useReducer(ExpenseReducer, expense)
    const action = ExpenseActions(dispatch)
    const [OpenModal, setOpenModal] = useState(false)
    const [modalData, setModaldata] = useState("")

    //--------------------------------Summary----------------------------------------
    const totalExpense = CurrentExpense.reduce(
        (sum, item) => sum + item.amount,
        0
    );
    
    const summary = [
        {
            id: 1,
            title: "Total Expense",
            value: totalExpense,
            period: "This Month",
        },
        {
            id: 2,
            title: "Total Entries",
            value: CurrentExpense.length,
            suffix: "Items",
            period: "Active in list",
        },
        {
            id: 3,
            title: "Monthly Budget Target",
            value: 4000,
            remaining: 4000 - totalExpense,
            spentPercentage: (totalExpense / 4000) * 100,
            daysLeft: 28,
        },
    ];

    //---------------------------------Modal Functions-------------------------------




    return (
        <ExpenseContext.Provider value={{ summary, CurrentExpense, ...action, OpenModal, setOpenModal, modalData, setModaldata,}}>
            {children}
        </ExpenseContext.Provider>
    )
}

export default ExpenseProvider
