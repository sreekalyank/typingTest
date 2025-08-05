const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const resultRoutes = require('./routes/result');

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/results", resultRoutes);

mongoose.connect('mongodb://localhost:27017/typingTest', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error", err));

app.get("/", (req, res) => {
  res.send("Typing Test API running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
