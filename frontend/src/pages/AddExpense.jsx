import { useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../utils/axiosClient";

export default function AddExpense() {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    date: "",
    note: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/expenses/add", form);
    alert("Expense Added!");
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-10 text-white w-full min-h-screen bg-gray-800">
        <h1 className="text-3xl font-bold mb-8">Add New Expense</h1>

        <form onSubmit={handleSubmit} className="space-y-6 max-w-xl">

          <input
            className="w-full p-3 rounded bg-gray-700"
            placeholder="Amount"
            type="number"
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
          />

          <select
            className="w-full p-3 rounded bg-gray-700"
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option>Select Category</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Other</option>
          </select>

          <input
            className="w-full p-3 rounded bg-gray-700"
            type="date"
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />

          <textarea
            className="w-full p-3 rounded bg-gray-700"
            placeholder="Note (optional)"
            onChange={(e) => setForm({ ...form, note: e.target.value })}
          ></textarea>

          <button className="bg-blue-600 p-3 rounded-lg">
            Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}
