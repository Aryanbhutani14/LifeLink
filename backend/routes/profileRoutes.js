const express = require("express");
const router = express.Router();
const User = require("../models/User");

// -------- get profile by email --------
router.get("/:email", async (req, res) => {
  try {
    const email = decodeURIComponent(req.params.email);

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------- create or update profile --------
router.post("/", async (req, res) => {
  try {
    const { fullName, bloodGroup, phone, email, location, dob } = req.body;

    if (!email) return res.status(400).json({ message: "Email required" });

    const user = await User.findOneAndUpdate(
      { email },
      { fullName, bloodGroup, phone, location, dob },
      { new: true, upsert: true }
    );

    res.json({ message: "Profile saved", user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
