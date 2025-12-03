import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import API from "../utils/axiosClient";

export default function Prediction() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/goal/predict")
      .then((res) => setData(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="flex">
      <Sidebar />

      <div className="ml-64 p-10 text-white w-full h-screen bg-gray-800">
        <h1 className="text-3xl font-bold mb-6">Savings Prediction</h1>

        {data ? (
          <div className="bg-gray-700 p-6 rounded-xl max-w-xl">
            <p>Monthly Budget: <b>₹{data.budget}</b></p>
            <p>Total Spent: <b>₹{data.spent}</b></p>

            <p className="text-2xl mt-4">
              Expected Savings:
              <span className="font-bold text-green-400 ml-2">
                ₹{data.expectedSavings}
              </span>
            </p>

            <p className="mt-2 text-sm text-gray-300">
              (Prediction is auto-calculated based on your monthly spending.)
            </p>
          </div>
        ) : (
          <p>Loading prediction...</p>
        )}
      </div>
    </div>
  );
}
