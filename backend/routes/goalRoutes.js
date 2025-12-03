const express = require("express");
const auth = require("../middleware/authMiddleware");
const { setGoal, getGoal, predictSavings } = require("../controllers/goalController");

const router = express.Router();

router.post("/", auth, setGoal);
router.get("/", auth, getGoal);
router.get("/predict", auth, predictSavings);

module.exports = router;
