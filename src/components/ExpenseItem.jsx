function ExpenseItem({ expense, removeExpense }) {

  const bgColor =
    expense.amount > 1000
      ? "bg-red-100"
      : expense.amount >= 500
      ? "bg-yellow-100"
      : "bg-green-100"

  return (
    <tr className={`${bgColor} border-b`}>

      <td className="p-4 text-gray-900">
        {expense.title}
      </td>

      <td className="p-4 text-gray-900">
        ${expense.amount}
      </td>

      <td className="p-4">
        <button
          onClick={() => removeExpense(expense.id)}
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            px-4
            py-2
            rounded-lg
            transition
          "
        >
          Remove
        </button>
      </td>

    </tr>
  )
}

export default ExpenseItem