import { useContext } from "react";
import ExpenseContext from "../../context";

function Ultimate_MODAL() {
  const {
    setOpenModal,
    modalData,
    setModaldata,
    addExpense,
    editExpense,
  } = useContext(ExpenseContext);

  const closeAndClean = () => {
    setModaldata({});
    setOpenModal(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setModaldata((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toDateInputValue = (dateValue) => {
    if (!dateValue) return "";

    if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue)) {
      return dateValue;
    }

    const parsedDate = new Date(dateValue);
    if (Number.isNaN(parsedDate.getTime())) return "";

    const year = parsedDate.getFullYear();
    const month = String(parsedDate.getMonth() + 1).padStart(2, "0");
    const day = String(parsedDate.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const formatExpenseDate = (dateValue) => {
    const dateInputValue = toDateInputValue(dateValue);
    if (!dateInputValue) return "";

    const [year, month, day] = dateInputValue.split("-").map(Number);

    return new Date(year, month - 1, day).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const expenseData = {
      ...modalData,
      amount: Number(modalData.amount),
      date: formatExpenseDate(modalData.date),
    };

    if (modalData.id == null) {
      addExpense({
        ...expenseData,
        id: crypto.randomUUID(),
      });
    } else {
      editExpense(expenseData);
    }

    setOpenModal(false);
    setModaldata({});
  };

  return (
    <section className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111827]/50 backdrop-blur-xs transition-opacity duration-200">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#111827]/15 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between pb-4 border-b border-[#111827]/10 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#FFF5E6] text-[#111827] flex items-center justify-center border border-[#111827]/10">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#111827]" id="modalTitle">
                {modalData?.id ? "Edit Your Expense" : "Add New Expense"}
              </h3>
              <p className="text-xs text-[#6B7280]" id="modalSubtitle">
                Enter details to record this transaction
              </p>
            </div>
          </div>

          <button
            onClick={closeAndClean}
            type="button"
            id="closeModalBtn"
            aria-label="Close modal"
            className="w-8 h-8 rounded-xl bg-[#FFF5E6] hover:bg-[#FAD4C0] text-[#111827] flex items-center justify-center transition-colors cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="expenseTitle"
              className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
            >
              Expense Title <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="text"
              id="expenseTitle"
              name="title"
              value={modalData.title ?? ""}
              onChange={handleChange}
              placeholder="e.g. Grocery shopping, House rent, Electricity bill"
              className="w-full px-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="expenseAmount"
                className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
              >
                Amount ($) <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-[#6B7280] font-mono text-sm font-semibold">
                  $
                </span>
                <input
                  type="number"
                  id="expenseAmount"
                  name="amount"
                  value={modalData.amount ?? ""}
                  onChange={handleChange}
                  step="0.01"
                  min="0.01"
                  placeholder="0.00"
                  className="w-full pl-8 pr-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm font-mono text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all"
                  required
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="expenseCategory"
                className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
              >
                Category <span className="text-[#DC2626]">*</span>
              </label>
              <div className="relative">
                <select
                  id="expenseCategory"
                  name="category"
                  value={modalData.category ?? ""}
                  onChange={(e) => {
                    const selected = e.target.selectedOptions[0];
                    setModaldata((prev) => ({
                      ...prev,
                      category: selected.value,
                      icon: selected.dataset.icon ?? "",
                    }));
                  }}
                  className="w-full appearance-none px-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all cursor-pointer"
                  required
                >
                  <option value="">Select category</option>
                  <option value="Food" data-icon="🍱">🍱 Food</option>
                  <option value="Rent" data-icon="🏠">🏠 Rent</option>
                  <option value="Entertainment" data-icon="🎬">🎬 Entertainment</option>
                  <option value="Medical" data-icon="💊">💊 Medical</option>
                  <option value="Utilities" data-icon="⚡">⚡ Utilities</option>
                  <option value="Shopping" data-icon="🛍️">🛍️ Shopping</option>
                  <option value="Education" data-icon="📚">📚 Education</option>
                  <option value="Other" data-icon="✨">✨ Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-[#111827]">
                  <svg
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div>
            <label
              htmlFor="expenseDate"
              className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
            >
              Date <span className="text-[#DC2626]">*</span>
            </label>
            <input
              type="date"
              id="expenseDate"
              name="date"
              value={toDateInputValue(modalData.date)}
              onChange={handleChange}
              className="w-full px-4 py-2.5 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all"
              required
            />
          </div>

          <div>
            <label
              htmlFor="expenseNote"
              className="block text-xs font-semibold text-[#111827] uppercase tracking-wider mb-1.5"
            >
              Note / Description{" "}
              <span className="text-xs font-normal text-[#6B7280] lowercase">
                (optional)
              </span>
            </label>
            <textarea
              id="expenseNote"
              rows="2"
              name="description"
              value={modalData.description ?? ""}
              onChange={handleChange}
              placeholder="Add brief details about this expense..."
              className="w-full px-4 py-2 bg-[#FFF5E6]/40 border border-[#111827]/15 rounded-xl text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#80A1C1] focus:bg-white transition-all resize-none"
            />
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-[#111827]/10">
            <button
              onClick={closeAndClean}
              type="button"
              id="cancelModalBtn"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-[#111827] bg-[#FFF5E6] hover:bg-[#FAD4C0]/40 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              id="submitExpenseBtn"
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-[#111827] bg-[#FAD4C0] hover:bg-[#f5c0a7] active:scale-[0.98] transition-all shadow-sm border border-[#111827]/10 cursor-pointer"
            >
              Save Expense
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default Ultimate_MODAL;
