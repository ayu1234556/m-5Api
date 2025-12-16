import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// Middleware
app.use(cors()); // frontend se requests allow
app.use(express.json()); 

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/entertainmentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("MongoDB Error:", err));

// Schema
const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  city: String,
  email: { type: String, unique: true },
  password: String
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

/// Signup Route
app.post("/signup", async (req, res) => {
  try {
    const { email } = req.body;

    // ❌ Email pehle se registered
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already registered" });
    }

    // ✅ New user
    const user = new User(req.body);
    await user.save();

    res.json({ message: "Signup Successful", user });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

// Login Route
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    // ❌ Email nahi mila
    if (!user) {
      return res.status(404).json({ message: "Wrong Email" });
    }

    // ❌ Password galat
    if (user.password !== password) {
      return res.status(400).json({ message: "Wrong Password" });
    }

    // ✅ Email + Password correct
    res.json({ message: "Login Successful", user });

  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});

app.get("/test", (req, res) => {
  res.json({ msg: "Backend working" });
});


// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
