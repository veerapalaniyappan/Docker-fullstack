const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://localhost:27017/UniversityDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Error:", err));

app.get('/', (req, res) => {
  res.send("Hello from Backend!");
});

// ⭐ Test DB API route added here
app.get("/test-db", async (req, res) => {
  try {
    await mongoose.connection.db.admin().ping();
    res.send("Database is working!");
  } catch (err) {
    res.status(500).send("DB Error: " + err);
  }
});

// Starting server
app.listen(5000, () => console.log("✅ Server running on port 5000"));
