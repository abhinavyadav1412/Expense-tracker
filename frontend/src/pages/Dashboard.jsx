import Sidebar from "../components/Sidebar";
import { useEffect, useState } from "react";
import API from "../utils/axiosClient";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    API.get("/expenses").then((res) => setExpenses(res.data));
  }, []);

  const data = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
    return acc;
  }, {});

  const pieData = Object.keys(data).map((key) => ({
    name: key,
    value: data[key],
  }));

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 p-10 text-white w-full min-h-screen bg-gray-800">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

        <div className="grid grid-cols-3 gap-6">
          <div className="bg-gray-700 p-6 rounded-xl">
            <h2 className="text-lg">Total Expenses</h2>
            <p className="text-4xl font-bold mt-3">
              ₹{expenses.reduce((a, b) => a + b.amount, 0)}
            </p>
          </div>

          <div className="bg-gray-700 p-6 rounded-xl col-span-2">
            <h2 className="text-lg mb-3">Category Breakdown</h2>
            <PieChart width={400} height={200}>
              <Pie dataKey="value" data={pieData} outerRadius={80}>
                {pieData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={["#60A5FA", "#F87171", "#34D399", "#FBBF24"][i % 4]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </div>
        </div>
      </div>
    </div>
  );
}
