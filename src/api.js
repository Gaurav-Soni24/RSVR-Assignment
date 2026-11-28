const KEY = 'tickets'

const startData = [
  { id: 101, title: 'Invoice PDF fails to download', status: 'Open' },
  { id: 102, title: 'Update billing contact', status: 'In progress' },
  { id: 103, title: 'Duplicate confirmation email', status: 'Resolved' },
]

let saveCount = 0

function wait(ms) {
  return new Promise((res) => setTimeout(res, ms))
}

function readTickets() {
  const data = localStorage.getItem(KEY)
  if (!data) {
    localStorage.setItem(KEY, JSON.stringify(startData))
    return startData
  }
  return JSON.parse(data)
}

export async function getTickets() {
  await wait(800)
  return readTickets()
}

export async function updateStatus(id, status) {
  await wait(600)
  saveCount++

  // first save after page load always fails, on purpose
  if (saveCount === 1) {
    throw new Error('Server error, could not save')
  }

  const tickets = readTickets().map((t) => (t.id === id ? { ...t, status } : t))
  localStorage.setItem(KEY, JSON.stringify(tickets))
  return tickets.find((t) => t.id === id)
}

export function resetData() {
  localStorage.removeItem(KEY)
}
