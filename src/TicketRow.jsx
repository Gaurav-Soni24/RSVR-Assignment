import { useState } from 'react'
import { updateStatus } from './api'

const statuses = ['Open', 'In progress', 'Resolved']

function TicketRow({ ticket, onSaved }) {
  const [saving, setSaving] = useState(false)
  const [failed, setFailed] = useState(null) // status that didnt save
  const [error, setError] = useState('')
  const [saved, setSaved] = useState(false)

  async function save(newStatus) {
    setSaving(true)
    setFailed(null)
    setSaved(false)
    try {
      const updated = await updateStatus(ticket.id, newStatus)
      onSaved(updated)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000) // hide it after 2 sec
    } catch (err) {
      setFailed(newStatus)
      setError(err.message)
    }
    setSaving(false)
  }

  return (
    <li className="border border-black p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm">#{ticket.id}</p>
          <p className="font-medium">{ticket.title}</p>
          <p className="text-sm">Status: {ticket.status}</p>
        </div>

        <div className="flex items-center gap-2">
          {saving && <span className="text-sm text-blue-600">Saving...</span>}
          {saved && <span className="text-sm text-green-600">Saved</span>}
          {/* value is always the saved status, so on error it goes back by itself */}
          <select
            aria-label={`Change status of ticket ${ticket.id}`}
            className="border border-black bg-white px-2 py-1 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
            value={ticket.status}
            disabled={saving}
            onChange={(e) => save(e.target.value)}
          >
            {statuses.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      {failed && (
        <div role="alert" className="mt-3 flex items-center gap-3 border border-red-600 p-3 text-sm text-red-600">
          <span>{error}. "{failed}" was not saved, status is still {ticket.status}.</span>
          <button
            className="bg-blue-600 px-3 py-1 text-white hover:bg-blue-700 focus:outline-2 focus:outline-offset-2 focus:outline-blue-600"
            onClick={() => save(failed)}
          >
            Retry
          </button>
        </div>
      )}
    </li>
  )
}

export default TicketRow
