const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB Local Connection
mongoose.connect("mongodb://localhost:27017/entertainmentDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// SCHEMA
const UserSchema = new mongoose.Schema({
  name: String,
  age: Number,
  interest: String,
  city: String,
  email: String,
  password: String
});

const User = mongoose.model("users", UserSchema);

// SIGNUP (POST)
app.post("/signup", async (req, res) => {
  try {
    let data = new User(req.body);
    await data.save();
    res.json({ message: "Signup Successful!", data });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// LOGIN (GET)
// /login?email=ayushi@gmail.com&password=1234
app.get("/login", async (req, res) => {
  const { email, password } = req.query;

  const user = await User.findOne({ email });

  if (!user) return res.json({ message: "User Not Found" });

  if (user.password !== password)
    return res.json({ message: "Wrong Password" });

  res.json({ message: "Login Successful", user });
});

// Start Server
app.listen(5000, () => console.log("Server running at PORT 5000"));
