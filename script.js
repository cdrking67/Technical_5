// Product catalog data
const products = {
  "Daily Trainers": ["Asics Novablast 5", "Adidas Adizero EVO SL"],
  "Race Day Shoes": ["Puma Fast-R Nitro", "Hoka Rocket X 3"],
  "Cushion Shoes": ["Brooks Glycerin Max", "On Cloudsurfer Max"],
  "Trail": ["HOKA Tecton X 3", "Adidas Terrex Agravic 4"]
};

// Display products
const catalogDiv = document.getElementById("catalog");
for (let category in products) {
  const section = document.createElement("div");
  section.classList.add("product");
  section.innerHTML = `<h3>${category}</h3><ul>${products[category].map(item => `<li>${item}</li>`).join("")}</ul>`;
  catalogDiv.appendChild(section);
}

// Dark mode toggle
document.getElementById("darkModeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// Form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("formMessage");

  if (name === "" || email === "") {
    message.textContent = "Please fill in all fields.";
    message.style.color = "red";
  } else {
    message.textContent = "Form submitted successfully!";
    message.style.color = "green";
  }
});
