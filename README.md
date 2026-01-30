# Customer Payment Dashboard 

This project is a simple **Customer Payment Dashboard** built for a frontend technical assessment.

The main goal was to match the given design, keep the UI clean, and implement basic customer management using modern React tools.

---

## What the app does

* Shows a list of customers and their payment details
* Lets you search customers by name
* Allows adding, viewing, editing, and deleting customers
* Saves data locally so it stays after refresh
* Works on desktop and mobile

---

## Features

* Customer table with columns:

  * Name
  * Description
  * Status
  * Rate
  * Balance
  * Deposit
* Status shown with simple color tags (Open, Paid, Due, Inactive)
* Currency shown as **CAD** under rate, balance, and deposit
* Row selection with actions (view, edit, delete)
* Empty state when no data is available

---

## Tech used

* React (Vite)
* TypeScript
* Tailwind CSS
* shadcn/ui
* Zustand (for UI state)
* TanStack Query (for data handling)

---

## How to run the project

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the dev server

   ```bash
   npm run dev
   ```

3. Open in browser

   ```
   http://localhost:5173
   ```

---

## Mock data

On first load, the app starts with one customer:

* John Doe
* Web Development Project
* Status: Paid

This data is stored in `localStorage` and updates when you add or edit customers.

---

## Notes

The project keeps things simple on purpose. It focuses on clear UI behavior, basic state management, and clean code rather than adding unnecessary complexity.