import { useState } from 'react'
import ExpenseItem from './components/ExpenseItem'

function App() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")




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

  <div className="
    min-h-screen
    bg-gray-100
    flex
    justify-center
    items-start
    p-10
  ">

    <div className="
      w-full
      max-w-3xl
      bg-white
      p-8
      rounded-2xl
      shadow-xl
    ">

      <h1 className="
        text-4xl
        font-bold
        text-center
        mb-8
        text-gray-800
      ">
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
          className="
            flex-1
            p-3
            border
            rounded-xl
            outline-none
            focus:ring-2
            focus:ring-blue-400
          "
        />

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="
            w-40
            p-3
            border
            rounded-xl
            outline-none
            focus:ring-2
            focus:ring-blue-400
          "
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

            <thead className="bg-gray-800 text-white">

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
