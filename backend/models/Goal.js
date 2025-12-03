const mongoose = require("mongoose");

const goalSchema = new mongoose.Schema({
  userId: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  goalAmount: {
    type: Number,
    required: true
  },
  targetDate: {
    type: Date,
    required: true
  }
}, 
{ timestamps: true }
);

module.exports = mongoose.model("Goal", goalSchema);
