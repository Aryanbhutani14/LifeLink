class Donor {
  constructor(name, age, email, phone, bloodType, weight, lastDonation, medicalHistory, address, emergencyContact) {
    this.name = name;
    this.age = age;
    this.email = email;
    this.phone = phone;
    this.bloodType = bloodType;
    this.weight = weight;
    this.lastDonation = lastDonation;
    this.medicalHistory = medicalHistory;
    this.address = address;
    this.emergencyContact = emergencyContact;
  }

  validate() {
    return (
      this.name &&
      this.age > 0 &&
      this.email &&
      this.phone &&
      this.bloodType &&
      this.weight > 0 &&
      this.address &&
      this.emergencyContact
    );
  }

  showConfirmation() {
    alert(`🩸 Donor Registered Successfully!

Name: ${this.name}
Blood Type: ${this.bloodType}
Phone: ${this.phone}

Thank you for saving lives ❤️`);
  }
}


// ------------------- FIXED SCRIPT BELOW -------------------
document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const donor = new Donor(
    document.querySelector('input[placeholder="Full Name*"]').value,
    document.querySelector('input[placeholder="Age*"]').value,
    document.querySelector('input[placeholder="Email*"]').value,
    document.querySelector('input[placeholder="Phone Number*"]').value,
    document.querySelector('input[placeholder="Blood Type*"]').value,
    document.querySelector('input[placeholder="Weight*"]').value,
    document.querySelector('input[type="date"]').value,
    document.querySelector('input[placeholder="Medical History & Medications"]').value,
    document.querySelector('input[placeholder="Address*"]').value,

    // ******* FIX: This matches your REAL placeholder ********
    document.querySelector('input[placeholder="Emergency Contact* (Name & Phone No.)"]').value
  );

  if (!donor.validate()) {
    alert("⚠️ Please fill all required fields correctly.");
    return;
  }

  try {
    const response = await fetch("http://localhost:5000/donor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: donor.name,
        age: donor.age,
        email: donor.email,
        phone: donor.phone,
        bloodType: donor.bloodType,
        weight: donor.weight,
        lastDonation: donor.lastDonation,
        medicalHistory: donor.medicalHistory,
        address: donor.address,
        emergencyContact: donor.emergencyContact
      })
    });

    const data = await response.json();

    if (data.message === "Donor registered successfully!") {
      donor.showConfirmation();
      e.target.reset();
    } else {
      alert("❌ Error saving donor.");
    }

  } catch (err) {
    alert("❌ Could not connect to server. Make sure backend is running.");
  }
});
