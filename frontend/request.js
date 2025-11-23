class BloodRequest {
  constructor(patientName, age, bloodType, units, hospital, requesterName, phone, email, relation, date, notes) {
    this.patientName = patientName;
    this.age = age;
    this.bloodType = bloodType;
    this.units = units;
    this.hospital = hospital;
    this.requesterName = requesterName;
    this.phone = phone;
    this.email = email;
    this.relation = relation;
    this.date = date;
    this.notes = notes;
  }

  validate() {
    return (
      this.patientName &&
      this.age > 0 &&
      this.bloodType &&
      this.units > 0 &&
      this.hospital &&
      this.requesterName &&
      this.phone &&
      this.email &&
      this.relation &&
      this.date
    );
  }

  showConfirmation() {
    alert(`✅ Blood request submitted successfully!

Patient: ${this.patientName} (${this.bloodType})
Units Needed: ${this.units}
Hospital: ${this.hospital}

We’ll connect you with donors shortly.`);
  }
}


// ------------------- ADD BACKEND CONNECTION HERE -------------------
document.querySelector("form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const form = e.target;

  const request = new BloodRequest(
    form[0].value,  
    form[1].value,  
    form[2].value,  
    form[3].value,  
    form[4].value,  
    form[6].value,  
    form[7].value, 
    form[8].value,  
    form[9].value,  
    form[10].value, 
    form[11].value  
  );

  if (!request.validate()) {
    alert("⚠️ Please fill all required fields correctly before submitting.");
    return;
  }

  // -------------- SEND DATA TO BACKEND -----------------
  try {
    const response = await fetch("http://localhost:5000/request", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        patientName: request.patientName,
        patientAge: request.age,
        bloodType: request.bloodType,
        unitsNeeded: request.units,
        hospitalName: request.hospital,
        hospitalAddress: request.hospital,
        requesterName: request.requesterName,
        requesterPhone: request.phone,
        requesterEmail: request.email,
        relation: request.relation,
        requiredDate: request.date,
        additionalNotes: request.notes
      })
    });

    const data = await response.json();
    if (data.message === "Emergency request submitted!") {
      request.showConfirmation();
      form.reset();
    } else {
      alert("❌ Error saving request.");
    }

  } catch (err) {
    alert("❌ Could not connect to the server. Make sure backend is running.");
  }
});


// ------------------- PAGE CONTENT (UNCHANGED) -------------------
const pageData = {
  hero: {
    title: "Request Blood Urgently 🩸",
    subtitle: "Submit your request and get connected with donors quickly and safely."
  },
  footerLinks: [
    { name: "Home", url: "/home" },
    { name: "Become a Donor", url: "/donation" },
    { name: "Request Blood", url: "/request" },
    { name: "Blood Inventory", url: "/bloodbank" },
    { name: "Emergency Requests", url: "/emergency" }
  ]
};

document.querySelector(".hero h1").textContent = pageData.hero.title;
document.querySelector(".hero p").textContent = pageData.hero.subtitle;

const footerList = document.querySelector(".footer-links ul");
footerList.innerHTML = "";

pageData.footerLinks.forEach(link => {
  const li = document.createElement("li");
  const a = document.createElement("a");
  a.href = link.url;
  a.textContent = link.name;
  li.appendChild(a);
  footerList.appendChild(li);
});
