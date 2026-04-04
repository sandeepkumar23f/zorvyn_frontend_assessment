"use client";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Reusable Summary Card
function SummaryCard({ title, value, note, noteColor }: { title: string; value: string; note: string; noteColor: string }) {
  return (
    <div className="bg-gray-800 rounded-lg p-4">
      <p className="text-sm text-gray-400">{title}</p>
      <h2 className="text-xl font-bold">{value}</h2>
      <p className={`text-xs ${noteColor}`}>{note}</p>
    </div>
  );
}

// Balance Trend Chart
function BalanceTrendChart({ data }: { data: any[] }) {
  return (
    <div className="md:col-span-2 bg-gray-800 rounded-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Balance Trend</h3>
        <div className="flex gap-2 text-sm text-gray-400">
          <button className="px-2 py-1 bg-gray-700 rounded">6M</button>
          <button className="px-2 py-1 hover:bg-gray-700 rounded">1Y</button>
        </div>
      </div>
      <p className="text-sm text-gray-400 mb-2">Income vs Expenses over time</p>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="month" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Line type="monotone" dataKey="income" stroke="#3b82f6" strokeWidth={2} />
            <Line type="monotone" dataKey="expenses" stroke="#ef4444" strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// Category Pie Chart
function CategoryPieChart({ data, colors }: { data: any[]; colors: string[] }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6">
      <h3 className="text-lg font-semibold mb-4">Spending by Category</h3>
      <p className="text-sm text-gray-400 mb-2">This month’s breakdown</p>
      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} cx="50%" cy="50%" outerRadius={70} fill="#8884d8" dataKey="value" label>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// Transactions Table
function TransactionsTable({ transactions }: { transactions: any[] }) {
  return (
    <div className="bg-gray-800 rounded-lg p-6 mt-10">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <button className="text-sm text-blue-400 hover:underline">View all →</button>
      </div>
      <p className="text-sm text-gray-400 mb-4">Latest activity ●</p>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-gray-400 border-b border-gray-700">
              <th className="text-left py-2">Description</th>
              <th className="text-left py-2">Category</th>
              <th className="text-left py-2">Date</th>
              <th className="text-left py-2">Amount</th>
              <th className="text-left py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t, i) => (
              <tr key={i} className="border-b border-gray-700">
                <td className="py-2">{t.desc}</td>
                <td className="py-2">{t.category}</td>
                <td className="py-2">{t.date}</td>
                <td className={`py-2 ${t.amount.startsWith("+") ? "text-green-400" : "text-red-400"}`}>
                  {t.amount}
                </td>
                <td className="py-2 flex gap-2">
                  <button className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600">Edit</button>
                  <button className="px-2 py-1 bg-red-600 rounded hover:bg-red-500">Del</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Hero() {
  const transactions = [
    { desc: "RD Restaurant Dinner (Expense)", category: "🍔 Food", date: "Dec 15, 2024", amount: "-$87.60" },
    { desc: "DI Dividend Income (Income)", category: "💰 Investment", date: "Dec 14, 2024", amount: "+$340.00" },
    { desc: "AS Amazon Shopping (Expense)", category: "🛍️ Shopping", date: "Dec 12, 2024", amount: "-$213.40" },
    { desc: "GM Gym Membership (Expense)", category: "💪 Health", date: "Dec 11, 2024", amount: "-$49.00" },
    { desc: "UR Uber Rides (Expense)", category: "🚗 Transport", date: "Dec 10, 2024", amount: "-$67.20" },
  ];

  // Compute monthly totals for Balance Trend
  const trendData = [
    { month: "Nov", income: 0, expenses: 0 },
    { month: "Dec", income: 340, expenses: 417.2 },
    { month: "Jan", income: 0, expenses: 0 },
    { month: "Feb", income: 0, expenses: 0 },
    { month: "Mar", income: 0, expenses: 0 },
    { month: "Apr", income: 0, expenses: 0 },
  ];

  const categoryData = [
    { name: "Food", value: 87.6 },
    { name: "Transport", value: 67.2 },
    { name: "Shopping", value: 213.4 },
    { name: "Health", value: 49 },
    { name: "Investment", value: 340 },
  ];

  const COLORS = ["#3b82f6", "#ef4444", "#22c55e", "#eab308", "#a855f7"];

  return (
    <div className="flex-1 bg-gray-900 text-white p-8 font-sans">
      <h1 className="text-2xl font-semibold mb-2">Good morning ✨</h1>
      <p className="text-gray-400 mb-8">Here’s your financial overview for Saturday, April 4.</p>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <SummaryCard title="Total Balance" value="$18,878.01" note="Net +$18,878.01" noteColor="text-green-400" />
        <SummaryCard title="Monthly Income" value="$340.00" note="1 transaction" noteColor="text-green-400" />
        <SummaryCard title="Monthly Expenses" value="$417.20" note="4 transactions" noteColor="text-red-400" />
        <SummaryCard title="Net Savings" value="-$77.20" note="Negative savings" noteColor="text-red-400" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <BalanceTrendChart data={trendData} />
        <CategoryPieChart data={categoryData} colors={COLORS} />
      </div>

      {/* Transactions */}
      <TransactionsTable transactions={transactions} />
    </div>
  );
}
