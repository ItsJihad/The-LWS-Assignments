export function ExpenseActions(dispatch) {
  return {
    addExpense: (expense) =>
      dispatch({
        type: "add",
        expense,
      }),

    editExpense: (expense) =>
      dispatch({
        type: "edit",
        expense, 
      }),

    deleteExpense: (id) =>
      dispatch({
        type: "delete",
        id,
      }),
  };
}
