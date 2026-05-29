const express = require("express");
const Workout = require("../models/Workout");
const { protect } = require("../middleware/auth");

const router = express.Router();

// All routes are protected
router.use(protect);

// GET /api/workouts — get all workouts for logged-in user
router.get("/", async (req, res) => {
  try {
    const workouts = await Workout.find({ user: req.user._id }).sort({ date: -1 });
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET /api/workouts/today — get today's workouts
router.get("/today", async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const workouts = await Workout.find({
      user: req.user._id,
      date: { $gte: start, $lte: end },
    }).sort({ createdAt: -1 });

    res.json(workouts);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// GET /api/workouts/exercise/:name — get history for a specific exercise (for progress chart)
router.get("/exercise/:name", async (req, res) => {
  try {
    const workouts = await Workout.find({
      user: req.user._id,
      exercise: { $regex: new RegExp(req.params.name, "i") },
    }).sort({ date: 1 });
    res.json(workouts);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// POST /api/workouts — log a new workout
router.post("/", async (req, res) => {
  try {
    const { exercise, muscleGroup, sets, notes } = req.body;

    if (!exercise || !muscleGroup || !sets)
      return res.status(400).json({ message: "Exercise, muscle group, and sets are required" });

    const workout = await Workout.create({
      user: req.user._id,
      exercise,
      muscleGroup,
      sets,
      notes,
    });

    res.status(201).json(workout);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// DELETE /api/workouts/:id — delete a workout
router.delete("/:id", async (req, res) => {
  try {
    const workout = await Workout.findOne({ _id: req.params.id, user: req.user._id });
    if (!workout) return res.status(404).json({ message: "Workout not found" });

    await workout.deleteOne();
    res.json({ message: "Workout deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

module.exports = router;
