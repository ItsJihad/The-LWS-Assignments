export default function ExpenseReducer(CurrentExpense, action) {
  switch (action.type) {
    case "add": {
      return [
        ...CurrentExpense,
        {
          id: action.expense.id,
          title: action.expense.title,
          category: action.expense.category,
          icon: action.expense.icon,
          date: action.expense.date,
          description: action.expense.description,
          amount: action.expense.amount,
        },
      ];
    }
    case "edit": {
      return CurrentExpense.map((expense) => {
        if (expense.id === action.expense.id) {
          return action.expense; //replaces with the new OBJECT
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
