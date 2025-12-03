import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../utils/axiosClient";

export default function Goals() {
  const [form, setForm] = useState({ goalAmount: "", targetDate: "" });
  const [goal, setGoal] = useState(null);

  const loadGoal = async () => {
    const res = await API.get("/goal");
    setGoal(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await API.post("/goal", form);
    loadGoal();
  };

  useEffect(() => {
    loadGoal();
  }, []);

  return (
    <div className="flex">
      <Sidebar />
      <div className="ml-64 p-10 text-white min-h-screen bg-gray-800">
        <h1 className="text-3xl font-bold mb-6">Savings Goal</h1>

        <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">

          <input
            className="w-full p-3 bg-gray-700 rounded-lg"
            type="number"
            placeholder="Goal Amount"
            onChange={(e) => setForm({ ...form, goalAmount: e.target.value })}
          />

          <input
            className="w-full p-3 bg-gray-700 rounded-lg"
            type="date"
            onChange={(e) => setForm({ ...form, targetDate: e.target.value })}
          />

          <button className="bg-blue-600 p-3 rounded-lg">
            Save Goal
          </button>
        </form>

        {goal && (
          <div className="mt-8 bg-gray-700 p-6 rounded-lg">
            <h2 className="text-xl font-semibold">Your Goal</h2>
            <p className="mt-2">Amount: <b>₹{goal.goalAmount}</b></p>
            <p>Target Date: <b>{goal.targetDate}</b></p>
          </div>
        )}
      </div>
    </div>
  );
}
