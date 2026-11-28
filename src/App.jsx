import { useEffect, useState } from 'react'
import { getTickets, resetData } from './api'
import TicketRow from './TicketRow'

function App() {
  const [tickets, setTickets] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('All')

  useEffect(() => {
    getTickets().then((data) => {
      setTickets(data)
      setLoading(false)
    })
  }, [])

  function handleSaved(updated) {
    setTickets((old) => old.map((t) => (t.id === updated.id ? updated : t)))
  }

  function reset() {
    resetData()
    window.location.reload()
  }

  const visible = filter === 'All' ? tickets : tickets.filter((t) => t.status === filter)

  return (
    <div className="min-h-screen bg-white text-black">
      <div className="mx-auto max-w-2xl px-4 py-10">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Support Tickets</h1>
          <button
            onClick={reset}
            className="border border-black px-3 py-1 text-sm hover:bg-black hover:text-white focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
          >
            Reset data
          </button>
        </div>

        <div className="mb-4 flex items-center gap-2">
          <label htmlFor="filter">Filter by status:</label>
          <select
            id="filter"
            className="border border-black bg-white px-2 py-1 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>All</option>
            <option>Open</option>
            <option>In progress</option>
            <option>Resolved</option>
          </select>
        </div>

        {loading ? (
          <p>Loading tickets...</p>
        ) : visible.length === 0 ? (
          <p className="border border-dashed border-black p-4">No tickets with status "{filter}".</p>
        ) : (
          <ul className="space-y-3">
            {visible.map((t) => (
              <TicketRow key={t.id} ticket={t} onSaved={handleSaved} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default App
