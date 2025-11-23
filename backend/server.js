const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../frontend"));   

// Static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, "../frontend")));

// CORS
app.use(
  cors({
    origin: ["http://127.0.0.1:5000", "http://localhost:5000"],
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());

// -------------------- MongoDB Connection --------------------
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.log("❌ MongoDB Error:", err));

// -------------------- AUTH USER MODEL --------------------
const authUserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const AuthUser = mongoose.model("AuthUser", authUserSchema);

// -------------------- PROFILE MODEL --------------------
const profileSchema = new mongoose.Schema({
  fullName: String,
  bloodGroup: String,
  phone: String,
  email: { type: String, unique: true },
  location: String,
  dob: String,
});

const ProfileUser =
  mongoose.models.ProfileUser ||
  mongoose.model("ProfileUser", profileSchema);

// -------------------- DONOR MODEL --------------------
const donorSchema = new mongoose.Schema({
  fullName: String,
  age: Number,
  email: String,
  phone: String,
  bloodType: String,
  weight: Number,
  lastDonation: String,
  medicalHistory: String,
  address: String,
  emergencyContact: String,
  createdAt: { type: Date, default: Date.now },
});

const Donor = mongoose.model("Donor", donorSchema);

// -------------------- EMERGENCY REQUEST MODEL --------------------
const requestSchema = new mongoose.Schema({
  patientName: String,
  patientAge: Number,
  bloodType: String,
  unitsNeeded: Number,
  hospitalName: String,
  hospitalAddress: String,
  requesterName: String,
  requesterPhone: String,
  requesterEmail: String,
  relation: String,
  requiredDate: String,
  additionalNotes: String,
  createdAt: { type: Date, default: Date.now },
});

const EmergencyRequest = mongoose.model("EmergencyRequest", requestSchema);

// -------------------- AUTH ROUTES --------------------

// REGISTER
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  try {
    const exists = await AuthUser.findOne({ email });
    if (exists)
      return res.status(400).json({ message: "User already exists!" });

    await AuthUser.create({ email, password });
    res.json({ message: "Registration successful!" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await AuthUser.findOne({ email });

    if (!user)
      return res.status(404).json({ message: "User not found!" });

    if (user.password !== password)
      return res.status(400).json({ message: "Incorrect password!" });

    res.json({ message: "Login successful!" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- DELETE ACCOUNT --------------------
app.post("/delete-account", async (req, res) => {
  const { email } = req.body;

  try {
    const user = await AuthUser.findOneAndDelete({ email });

    if (!user)
      return res.status(404).json({ message: "User not found!" });

    await ProfileUser.findOneAndDelete({ email });

    res.json({ message: "Account deleted successfully!" });
  } catch (err) {
    console.error("Delete account error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- DONOR ROUTE --------------------
app.post("/donor", async (req, res) => {
  try {
    await Donor.create(req.body);
    res.json({ message: "Donor registered successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving donor" });
  }
});

// -------------------- EMERGENCY REQUEST ROUTE --------------------
app.post("/request", async (req, res) => {
  try {
    await EmergencyRequest.create(req.body);
    res.json({ message: "Emergency request submitted!" });
  } catch (err) {
    res.status(500).json({ message: "Error saving request" });
  }
});

// -------------------- PROFILE ROUTES --------------------
app.get("/api/profile/:email", async (req, res) => {
  try {
    const user = await ProfileUser.findOne({ email: req.params.email });
    if (!user) return res.status(404).json({ message: "No profile found" });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/profile", async (req, res) => {
  try {
    const updated = await ProfileUser.findOneAndUpdate(
      { email: req.body.email },
      req.body,
      { new: true, upsert: true }
    );

    res.json({ message: "Profile saved successfully", updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error saving profile" });
  }
});

// -------------------- VIEW ROUTES (EJS TEMPLATES) --------------------

// Home page
app.get("/", (req, res) => {
  res.redirect("/home");
});

app.get("/home", (req, res) => {
  res.render("home", { activePage: "home" });
});

// Login page
app.get("/login", (req, res) => {
  res.render("login");
});

// Donation page
app.get("/donation", (req, res) => {
  res.render("donation", { activePage: "donation" });
});

// Request page
app.get("/request", (req, res) => {
  res.render("request", { activePage: "request" });
});

// Blood Bank page
app.get("/bloodbank", (req, res) => {
  res.render("bloodbank", { activePage: "bloodbank" });
});

// Emergency page
app.get("/emergency", (req, res) => {
  res.render("emergency", { activePage: "emergency" });
});

// Profile page
app.get("/profile", (req, res) => {
  res.render("profile", { activePage: "profile" });
});

// Testimonials page
app.get("/testimonials", (req, res) => {
  res.render("testimonials", { activePage: "testimonials" });
});

// -------------------- START SERVER --------------------
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
