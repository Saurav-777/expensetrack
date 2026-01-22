import { useState } from 'react'

function App() {
  const [expenses, setExpenses] = useState([])
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState('Food')
  const [filter, setFilter] = useState('All')

  const addExpense = () => {
    if (title && amount) {
      setExpenses([...expenses, { id: Date.now(), title, amount: parseFloat(amount), category }])
      setTitle('')
      setAmount('')
    }
  }

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id))
  }

  const filteredExpenses = filter === 'All' ? expenses : expenses.filter(e => e.category === filter)
  const total = filteredExpenses.reduce((sum, e) => sum + e.amount, 0)
  const categories = ['Food', 'Transport', 'Entertainment', 'Shopping', 'Other']

  return (
    <div>
      <h1>Expense Tracker</h1>

      <div>
        <h2>Add Expense</h2>
        <input 
          type="text" 
          value={title} 
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <input 
          type="number" 
          value={amount} 
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount"
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <button onClick={addExpense}>Add</button>
      </div>

      <div>
        <h2>Filter</h2>
        {['All', ...categories].map(cat => (
          <button key={cat} onClick={() => setFilter(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <div>
        <h2>Total: ${total.toFixed(2)}</h2>
      </div>

      <div>
        <h2>Expenses</h2>
        {filteredExpenses.map(e => (
          <div key={e.id}>
            <span>{e.title} - ${e.amount.toFixed(2)} ({e.category})</span>
            <button onClick={() => deleteExpense(e.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
