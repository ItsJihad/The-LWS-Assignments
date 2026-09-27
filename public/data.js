const expenses = [
  {
    id: 1,
    title: "Office Ergonomic Chair & Desk Pad",
    category: "Shopping",
    icon: "🛍️",
    date: "Aug 25, 2026",
    description: "Workstation upgrade",
    amount: 480,
  },
  {
    id: 2,
    title: "Weekend Cinema & Dinner",
    category: "Entertainment",
    icon: "🎬",
    date: "Aug 20, 2026",
    description: "Movie tickets and restaurant bill",
    amount: 150,
  },
  {
    id: 3,
    title: "Full Body Medical Health Checkup",
    category: "Medical",
    icon: "💊",
    date: "Aug 15, 2026",
    description: "Annual medical examination",
    amount: 375,
  },
  {
    id: 4,
    title: "High-speed Internet & Electricity",
    category: "Utilities",
    icon: "⚡",
    date: "Aug 10, 2026",
    description: "Utility bill payment",
    amount: 220,
  },
  {
    id: 5,
    title: "Supermarket Grocery & Supplies",
    category: "Food",
    icon: "🍱",
    date: "Aug 5, 2026",
    description: "Weekly essentials and vegetables",
    amount: 420,
  },
  {
    id: 6,
    title: "Monthly House Rent",
    category: "Rent",
    icon: "🏠",
    date: "Aug 1, 2026",
    description: "Apartment monthly lease payment",
    amount: 1200,
  },
];

const data = [
  expenses,

  [
    {
      id: 1,
      title: "Total Expense",
      value: expenses.reduce((sum, item) => sum + item.amount, 0),
      period: "This Month",
    },
    {
      id: 2,
      title: "Total Entries",
      value: expenses.length,
      suffix: "Items",
      period: "Active in list",
    },
    {
      id: 3,
      title: "Monthly Budget Target",
      value: 4000,
      remaining: 4000 - expenses.reduce((sum, item) => sum + item.amount, 0),
      spentPercentage:
        (expenses.reduce((sum, item) => sum + item.amount, 0) / 4000) * 100,
      daysLeft: 28,
    },
  ],
];

export default data;
