const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  bloodGroup: { type: String, required: true },
  phone: String,
  email: { type: String, required: true, unique: true },
  location: String,
  dob: String,
});

// prevents OverwriteModelError
module.exports =
  mongoose.models.ProfileUser || mongoose.model("ProfileUser", userSchema);
