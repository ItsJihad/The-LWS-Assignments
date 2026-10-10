export default function ExpenseReducer(CurrentExpense, action) {
  switch (action.type) {
    case "add": {
      return [...CurrentExpense, action.expense];
    }
    case "edit": {
      return CurrentExpense.map((expense) => {
        if (expense.id === action.expense.id) {

          return { ...expense, ...action.expense }; //replaces with the new OBJECT

        }
        return expense;
      });
    }

    case "delete": {
      const UpdatedList = CurrentExpense.filter((expense) => {
        return expense.id !== action.id;
      });

      return UpdatedList;
    }

    default: {
      throw new Error(`Unknown action: ${action.type}`);
    }
  }
}
