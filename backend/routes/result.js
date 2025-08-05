const express = require('express');
const router = express.Router();
const Result = require('../models/Result');

router.post("/submit", async (req, res) => {
  try {
    const { name, sampleText, typedText, wpm, accuracy } = req.body;
    const result = new Result({ name, sampleText, typedText, wpm, accuracy });
    await result.save();
    res.status(201).json({ message: "Result saved successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error saving result", error });
  }
});

router.get("/all", async (req, res) => {
  try {
    const results = await Result.find().sort({ createdAt: -1 });
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Error fetching results", error });
  }
});

module.exports = router;
