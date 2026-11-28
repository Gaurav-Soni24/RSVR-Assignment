# Support Ticket Dashboard

Small ticket dashboard for the RSVR internship task. Built with React + Vite + Tailwind CSS.
There is no backend. `src/api.js` is a fake async API that keeps the tickets in localStorage.

## How to run

```bash
npm install
npm run dev
```

Then open http://localhost:5173

Live demo: <add vercel link here>

## What it does

- Loads the tickets from the mock API (shows "Loading tickets..." first)
- Filters by status (All / Open / In progress / Resolved)
- Changes a ticket's status from the dropdown on each row
- Shows a message when the filter has no tickets
- Uses only native selects and buttons, so everything works with Tab, the arrow keys and Enter

## Reproduce the failed save

The **first save after every page load always fails**. This is on purpose (see `updateStatus` in `src/api.js`).

1. Load the page and wait for the tickets
2. Change ticket 101 from "Open" to "Resolved"
3. You get an error saying "Server error, could not save". The ticket still shows "Open" because that was the last saved status

## Verify the retry

1. Click **Retry** under the error (or Tab to it and press Enter)
2. The ticket now shows "Resolved"
3. Set the filter to "Resolved". Ticket 101 is in the list, and under "Open" it is gone
4. Reload the page and it is still "Resolved" (saved in localStorage)

Reloading the page makes the next save fail again, so you can repeat this anytime.
**Reset data** puts the 3 original tickets back.

## Files

- `src/api.js` - mock API (delay, localStorage, first save fails)
- `src/App.jsx` - loading, filter, list
- `src/TicketRow.jsx` - one ticket row with the status change, error and retry

## What I would do next

- Clear the error when the user picks a different status instead of retrying
- Keep the error visible even if the filter hides the row
- Add a few tests for the failure and retry flow

## AI usage

I used Claude (AI) for:

- Understanding the assignment: what was in scope and what I needed to build
- Help writing the code for the components and the mock API
- Writing this README and the project notes

What I checked myself:

- Went through every file and made sure I understand how it works
- Tested the full flow in the browser: loading, filter, empty message, failed save, retry, and the filter updating after the retry
- Tested it using only the keyboard
- Checked that changes stay after a reload (localStorage)

Time: about 42 minutes to finish the requirements, and about 10 more minutes to push it to GitHub and deploy it on Vercel.
