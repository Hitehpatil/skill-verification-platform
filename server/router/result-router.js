

const express = require("express");
const Result = require("../models/result-model");
const router = express.Router();
const cors = require("cors"); // Adding CORS middleware

// Allow all domains (You can restrict this to specific domains in production)
router.use(cors());

// Route to save the result
router.post("/save-result", async (req, res) => {
  try {
    const { name, email, score, totalQuestions } = req.body;

    const result = new Result({
      name,
      email,  // Save the email as well
      score,
      totalQuestions,
    });

    await result.save();
    res.status(200).json({ message: "Result saved successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to save result", error });
  }
});

// Route to get all results
router.get("/results", async (req, res) => {
  try {
    const results = await Result.find();  // Fetch all results
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch results", error });
  }
});

module.exports = router;
