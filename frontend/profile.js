// ---------- GET LOGGED IN EMAIL ----------
const LOGGED_IN_EMAIL = localStorage.getItem("lifelink_user_email");

if (!LOGGED_IN_EMAIL) {
  alert("Please login first!");
  window.location.href = "/login";
}

// ---------- SELECTORS ----------
const form = document.querySelector(".profile-form");
const profileTitle = document.querySelector(".profile-header h2");
const profileAvatar = document.querySelector(".profile-avatar");
const navAvatar = document.querySelector(".profile .avatar");
const navName = document.querySelector(".profile span");
const bloodGroupText = document.querySelector(".blood-group strong");

const fullNameInput = document.getElementById("fullname");
const bloodGroupInput = document.getElementById("bloodgroup");
const phoneInput = document.getElementById("phone");
const emailInput = document.getElementById("email");
const locationInput = document.getElementById("location");
const dobInput = document.getElementById("dob");

// Email should not be changed
emailInput.value = LOGGED_IN_EMAIL;
emailInput.readOnly = true;

// ---------- LIVE UI UPDATES ----------
fullNameInput.addEventListener("input", () => {
  const name = fullNameInput.value.trim() || "User";

  profileTitle.textContent = `${name}`;
  navName.textContent = name;

  const initial = name.charAt(0).toUpperCase();
  profileAvatar.textContent = initial;
  navAvatar.textContent = initial;
});

// ---------- LOAD PROFILE ON PAGE OPEN ----------
window.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch(
      `http://localhost:5000/api/profile/${encodeURIComponent(LOGGED_IN_EMAIL)}`
    );

    if (!res.ok) {
      console.log("No saved profile found.");
      return;
    }

    const user = await res.json();

    fullNameInput.value = user.fullName || "";
    bloodGroupInput.value = user.bloodGroup || "";
    phoneInput.value = user.phone || "";
    locationInput.value = user.location || "";
    dobInput.value = user.dob || "";

    const name = user.fullName || "User";
    profileTitle.textContent = `Mr. ${name}`;
    navName.textContent = name;

    const initial = name.charAt(0).toUpperCase();
    profileAvatar.textContent = initial;
    navAvatar.textContent = initial;

    bloodGroupText.textContent = user.bloodGroup || "O+";
  } catch (err) {
    console.error("Error loading profile:", err);
  }
});

// ---------- SAVE / UPDATE PROFILE ----------
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    fullName: fullNameInput.value,
    bloodGroup: bloodGroupInput.value,
    phone: phoneInput.value,
    email: LOGGED_IN_EMAIL,
    location: locationInput.value,
    dob: dobInput.value,
  };

  try {
    const res = await fetch("http://localhost:5000/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    const result = await res.json();

    if (!res.ok) {
      alert("Error saving profile: " + result.message);
      return;
    }

    alert("Profile updated successfully!");
  } catch (err) {
    console.error(err);
    alert("Server error.");
  }
});

// ---------- DELETE ACCOUNT ----------
document.getElementById("deleteAccountBtn").addEventListener("click", async () => {
  const email = LOGGED_IN_EMAIL;

  const confirmDelete = confirm(
    "Are you sure you want to delete your account? This action cannot be undone."
  );

  if (!confirmDelete) return;

  try {
    const res = await fetch("http://localhost:5000/delete-account", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.message);
      return;
    }

    alert("Your account has been deleted permanently.");

    localStorage.removeItem("lifelink_user_email");
    window.location.href = "/login";
  } catch (err) {
    console.error(err);
    alert("Server error while deleting account.");
  }
});
