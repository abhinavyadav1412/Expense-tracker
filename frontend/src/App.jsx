import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import Goals from "./pages/Goals";
import AuthProvider from "./context/AuthContext";
import Prediction from "./pages/Prediction";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/add-expense" element={<AddExpense />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/predict" element={<Prediction />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
