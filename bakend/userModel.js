import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  age: Number,
  interest: String,
  city: String,
  email: { type: String, unique: true },
  password: String // hashed
}, { timestamps: true });

export default mongoose.model("User", userSchema);
