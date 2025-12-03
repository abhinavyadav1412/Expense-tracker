const express = require("express");
const auth = require("../middleware/authMiddleware");
const {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense
} = require("../controllers/expenseController");

const router = express.Router();

router.post("/add", auth, addExpense);           // Create
router.get("/", auth, getExpenses);             // Read
router.put("/:id", auth, updateExpense);        // Update
router.delete("/:id", auth, deleteExpense);     // Delete

module.exports = router;
