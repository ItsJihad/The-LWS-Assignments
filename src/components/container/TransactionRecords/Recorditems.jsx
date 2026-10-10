import { useContext } from "react";
import ExpenseContext from "../../../context";
import ExpenseItem from "./ExpenseItem";
import NoExpenseFound from "./NoExpenseFound";
import Ultimate_MODAL from "../Ultimate_MODAL.jsx";

function Recorditems() {
  const { CurrentExpense, OpenModal } = useContext(ExpenseContext);

  const NotFound = CurrentExpense.length === 0;

  return (
    <section className="space-y-3">
      {OpenModal && <Ultimate_MODAL />}
      {NotFound ? (
        <NoExpenseFound />
      ) : <ExpenseItem />}
    </section>
  );
}

export default Recorditems;