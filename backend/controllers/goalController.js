const Goal = require("../models/Goal");
const Expense = require("../models/Expense");
const User = require("../models/User");

// SET GOAL
exports.setGoal = async (req, res) => {
  try {
    const { goalAmount, targetDate } = req.body;

    const goal = await Goal.create({
      userId: req.user.id,
      goalAmount,
      targetDate
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// GET USER GOAL
exports.getGoal = async (req, res) => {
  try {
    const goal = await Goal.findOne({ userId: req.user.id });

    res.json(goal);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// PREDICT SAVINGS
exports.predictSavings = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    const monthStart = new Date();
    monthStart.setDate(1);

    const expenses = await Expense.find({
      userId: req.user.id,
      date: { $gte: monthStart }
    });

    const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);

    const expectedSavings = user.monthlyBudget - totalSpent;

    res.json({
      budget: user.monthlyBudget,
      spent: totalSpent,
      expectedSavings
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
