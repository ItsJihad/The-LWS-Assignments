import { useContext } from "react";
import ExpenseContext from "../../../context";
import ExpenseItem from "./ExpenseItem";
import NoExpenseFound from "./NoExpenseFound";

function Recorditems() {
  const { CurrentExpense } = useContext(ExpenseContext);

  const NotFound = CurrentExpense.length === 0;

  return (
    <section className="space-y-3">
      {NotFound ? (
        <NoExpenseFound />
      ) : <ExpenseItem />}
    </section>
  );
}

export default Recorditems;