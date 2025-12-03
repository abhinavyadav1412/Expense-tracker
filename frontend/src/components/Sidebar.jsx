import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-5 space-y-6 fixed">
      <h1 className="text-2xl font-bold mb-10">💸 Expense Tracker</h1>

      <nav className="space-y-4">
        <Link to="/dashboard" className="block p-3 rounded bg-gray-800 hover:bg-gray-700">Dashboard</Link>
        <Link to="/add-expense" className="block p-3 rounded bg-gray-800 hover:bg-gray-700">Add Expense</Link>
        <Link to="/goals" className="block p-3 rounded bg-gray-800 hover:bg-gray-700">Savings Goals</Link>
        <Link to="/predict" className="block p-3 rounded bg-gray-800 hover:bg-gray-700">
  Predict Savings
</Link>

      </nav>
    </div>
  );
}
