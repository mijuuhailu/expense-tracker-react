import { useState } from 'react'
import ExpenseItem from './components/ExpenseItem'

function App() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [darkMode, setDarkMode] = useState(false)




    function addExpense() {

    if (title.trim() === "" || amount === "") return

    const newExpense = {
      id: Date.now(),
      title: title,
      amount: amount
    }

    setExpenses([...expenses, newExpense])

    setTitle("")
    setAmount("")
  }

  function removeExpense(id) {

  const updatedExpenses = expenses.filter(
    (expense) => expense.id !== id
  )

  setExpenses(updatedExpenses)
}

return (

  <div className={`
  min-h-screen
  flex
  justify-center
  items-start
  p-10
  transition-colors
  duration-300

  ${darkMode ? "bg-gray-900" : "bg-gray-100"}
`}>

      <div className={`
    w-full
    max-w-3xl
    p-8
    rounded-2xl
    shadow-xl
    transition-colors
    duration-300

    ${darkMode ? "bg-gray-800 text-white" : "bg-white text-black"}
  `}>
      <div className="flex justify-end mb-4">

    <button
      onClick={() => setDarkMode(!darkMode)}
      className="
        px-4
        py-2
        rounded-xl
        font-semibold
        transition
        bg-gray-800
        text-white
      "
    >
      {darkMode ? "Light Mode" : "Dark Mode"}
    </button>

  </div>

      <h1 className={`
          text-4xl
          font-bold
          text-center
          mb-8
          ${darkMode ? "text-white" : "text-gray-800"}
        `}>
        Expense Tracker
      </h1>

      <div className="
        flex
        gap-4
        mb-6
      ">

        <input
          type="text"
          placeholder="Expense title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={`
            flex-1
            p-3
            border
            rounded-xl
            outline-none
            focus:ring-2
            focus:ring-blue-400

            ${darkMode
              ? "bg-gray-700 text-white border-gray-600"
              : "bg-white text-black"}
          `}
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className={`
            flex-1
            p-3
            border
            rounded-xl
            outline-none
            focus:ring-2
            focus:ring-blue-400

            ${darkMode
              ? "bg-gray-700 text-white border-gray-600"
              : "bg-white text-black"}
          `}
        />

        <button
          onClick={addExpense}
          className="
            bg-blue-500
            hover:bg-blue-600
            text-white
            px-6
            rounded-xl
            transition
            font-semibold
          "
        >
          Add
        </button>

      </div>

      {
        expenses.length > 0 && (

          <table className="
            w-full
            border-collapse
            shadow-lg
            rounded-xl
            overflow-hidden
          ">

            <thead className={`
              ${darkMode
                ? "bg-gray-900 text-white"
                : "bg-gray-600 text-white"}
            `}>

              <tr>
                <th className="p-4 text-left">Title</th>
                <th className="p-4 text-left">Amount</th>
                <th className="p-4 text-left">Action</th>
              </tr>

            </thead>

            <tbody>

              {
                expenses.map((expense) => (
                  <ExpenseItem
                    key={expense.id}
                    expense={expense}
                    removeExpense={removeExpense}
                  />
                ))
              }

            </tbody>

          </table>
        )
      }

    </div>

  </div>
)
}

export default App
