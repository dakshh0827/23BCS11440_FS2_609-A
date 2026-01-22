import { useState } from "react"
import "./App.css"

function App() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState("")
  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")
  const [filter, setFilter] = useState("All")

  const addExpense = () => {
    if (!title || !amount || !category) return
    setExpenses([
      ...expenses,
      {
        id: Date.now(),
        title,
        amount: Number(amount),
        category
      }
    ])
    setTitle("")
    setAmount("")
    setCategory("")
  }

  const filteredExpenses =
    filter === "All"
      ? expenses
      : expenses.filter(e => e.category === filter)

  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0)

  return (
    <div className="app">
      <h1>Personal Expense Tracker</h1>

      <div className="form">
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder="Title"
        />
        <input
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value)}
          placeholder="Amount"
        />
        <input
          value={category}
          onChange={e => setCategory(e.target.value)}
          placeholder="Category"
        />
        <button onClick={addExpense}>Add</button>
      </div>

      <div className="filter">
        <select value={filter} onChange={e => setFilter(e.target.value)}>
          <option>All</option>
          {[...new Set(expenses.map(e => e.category))].map(cat => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      {filteredExpenses.length === 0 && (
        <p className="empty">No expenses</p>
      )}

      <ul className="list">
        {filteredExpenses.map(e => (
          <li key={e.id}>
            <span>{e.title}</span>
            <span>₹{e.amount}</span>
          </li>
        ))}
      </ul>

      <div className="total">
        Total: ₹{total}
      </div>
    </div>
  )
}

export default App
