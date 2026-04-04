Finance Dashboard UI
Overview
This is a small finance dashboard I built to show how I approach frontend development. The goal was to keep the design clean, interactive, and easy to understand. It is not connected to any backend, all data is mock/static, but the UI demonstrates how I structure components, handle state, and present information clearly.
The project only has two files:
- app/dashboard/Hero.tsx → main dashboard with summary cards, charts, and transactions
- app/dashboard/Sidebar.tsx → sidebar navigation and role switcher

Features
Dashboard Overview
- Summary cards: Total Balance, Monthly Income, Monthly Expenses, Net Savings
- Line chart: Income vs Expenses trend
- Pie chart: Spending by Category
Transactions Section
- Transaction list with date, category, amount, and type (income/expense)
- Edit and Delete buttons that update state
- All totals and charts are computed dynamically from the same data
Role-Based UI
- Viewer role: can only view data
- Admin role: can edit and delete transactions
- Role switching simulated with a dropdown in the sidebar
Insights
- Shows highest spending category
- Monthly comparison of income vs expenses
- Net savings observation (positive or negative)
State Management
- Used React useState for transactions and role
- All summary cards, charts, and categories are derived from the same state

Tech Stack
- React (Next.js structure)
- Tailwind CSS for styling
- Recharts for charts
- React Hooks for state management

Setup
- Clone the repo:
git clone <your-repo-url>
cd finance-dashboard
- Install dependencies:
npm install
- Run dev server:
npm run dev
- Open http://localhost:3000/dashboard to view the app.
