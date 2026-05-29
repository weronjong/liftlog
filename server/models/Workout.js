const mongoose = require("mongoose");

const setSchema = new mongoose.Schema({
  setNumber: Number,
  reps: Number,
  weight: Number,
});

const workoutSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    exercise: { type: String, required: true, trim: true },
    muscleGroup: { type: String, required: true },
    sets: [setSchema],
    date: { type: Date, default: Date.now },
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Workout", workoutSchema);
