/* -------------------------------------
   Lok Pragati Dal Website Script
   Author: Dipak Kumar
------------------------------------- */

// 🌅 Smooth Scroll + Section Reveal
document.addEventListener("scroll", () => {
  document.querySelectorAll("section").forEach((section) => {
    const rect = section.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) section.classList.add("visible");
  });
});

// 🌐 Sticky Navbar Transition
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("topnav");
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
  }
});

// 📱 Mobile Menu Toggle
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// 🌀 Loader Control
function showLoader(message = "Processing...") {
  const loader = document.getElementById("page-loader");
  if (!loader) return;
  const msg = loader.querySelector("p");
  if (msg) msg.textContent = message;
  loader.classList.remove("hidden");
}
function hideLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) return;
  loader.classList.add("hidden");
}

// 📜 Load States & Districts
const stateSelect = document.getElementById("state");
const districtSelect = document.getElementById("district");

async function loadStates() {
  if (!stateSelect || !districtSelect) return;
  try {
    const res = await fetch("states-districts.json");
    const data = await res.json();

    for (const state in data) {
      const opt = document.createElement("option");
      opt.value = state;
      opt.textContent = state;
      stateSelect.appendChild(opt);
    }

    stateSelect.addEventListener("change", () => {
      const districts = data[stateSelect.value] || [];
      districtSelect.innerHTML = "<option value=''>Select District</option>";
      districts.forEach((d) => {
        const opt = document.createElement("option");
        opt.value = d;
        opt.textContent = d;
        districtSelect.appendChild(opt);
      });
    });
  } catch (err) {
    console.error("❌ Could not load state list:", err);
  }
}
loadStates();

// ✋ Oath Section
const oathButton = document.getElementById("oath-btn");
if (oathButton) {
  oathButton.addEventListener("click", () => {
    oathButton.disabled = true;
    oathButton.textContent = "Oath Taken ✅";
    showSuccessPopup("Oath Confirmed", "Thank you for pledging to uphold democracy and serve India 🇮🇳");
  });
}

// 🌈 Success Popup
const popup = document.getElementById("success-popup");
const popupTitle = document.getElementById("popup-title");
const popupMsg = document.getElementById("popup-message");
const popupClose = document.getElementById("popup-close");

function showSuccessPopup(title, message) {
  if (!popup) return;
  popupTitle.textContent = title;
  popupMsg.textContent = message;
  popup.classList.remove("hidden");
  popup.style.opacity = "1";
  popup.style.visibility = "visible";
}

function hideSuccessPopup() {
  if (!popup) return;
  popup.style.opacity = "0";
  popup.style.visibility = "hidden";
  setTimeout(() => popup.classList.add("hidden"), 400);
}
if (popupClose) popupClose.addEventListener("click", hideSuccessPopup);

// 📧 Form Handling (Join + Contact)
const joinForm = document.getElementById("join-form");
const contactForm = document.getElementById("contact-form");

if (joinForm) {
  joinForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("full-name").value.trim();
    const email = document.getElementById("email").value.trim();
    const motivation = document.getElementById("motivation").value.trim();

    if (!name || !email || !motivation) {
      alert("Please fill all required fields!");
      return;
    }

    showLoader("Submitting your application...");
    setTimeout(() => {
      hideLoader();
      showSuccessPopup("Application Submitted 🎉", "Thank you for joining Lok Pragati Dal. We’ll contact you soon 🇮🇳");
      joinForm.reset();
    }, 2000);
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const cname = document.getElementById("contact-name").value.trim();
    const cemail = document.getElementById("contact-email").value.trim();
    const cmsg = document.getElementById("contact-message").value.trim();

    if (!cname || !cemail || !cmsg) {
      alert("Please fill all fields before submitting!");
      return;
    }

    showLoader("Sending your message...");
    setTimeout(() => {
      hideLoader();
      showSuccessPopup("Message Sent ✅", "Your message has been sent successfully. Thank you for reaching out!");
      contactForm.reset();
    }, 1800);
  });
}

// 🗺️ Static Light Grey India Map (Safe SVG Background)
async function loadIndiaMap() {
  const mapContainer = document.getElementById("map-bg");
  if (!mapContainer) return;

  try {
    const response = await fetch("in.json");
    const geoData = await response.json();

    // Create SVG background with a simple pattern
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 1000 1000");
    svg.style.position = "absolute";
    svg.style.top = "0";
    svg.style.right = "0";
    svg.style.width = "100%";
    svg.style.height = "100%";
    svg.style.opacity = "0.06";
    svg.style.zIndex = "-1";
    svg.style.stroke = "#999";
    svg.style.fill = "none";

    // Draw each state polygon (approximate safe rendering)
    geoData.features.forEach((feature) => {
      const coordinates = feature.geometry.coordinates[0];
      if (!coordinates || !Array.isArray(coordinates)) return;

      let d = "M" + coordinates.map((pt) => pt.join(",")).join(" L ") + " Z";
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      svg.appendChild(path);
    });

    mapContainer.appendChild(svg);
  } catch (err) {
    console.warn("⚠️ Could not render India map:", err);
  }
}
loadIndiaMap();

// 🌀 Scroll to Top Button
const scrollBtn = document.createElement("button");
scrollBtn.innerHTML = "🌀";
Object.assign(scrollBtn.style, {
  position: "fixed",
  bottom: "30px",
  right: "30px",
  background: "linear-gradient(90deg, #ff6b00, #007a33)",
  border: "none",
  borderRadius: "50%",
  width: "48px",
  height: "48px",
  fontSize: "22px",
  cursor: "pointer",
  color: "#fff",
  boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
  zIndex: "99",
  display: "none",
});
document.body.appendChild(scrollBtn);

window.addEventListener("scroll", () => {
  scrollBtn.style.display = window.scrollY > 400 ? "block" : "none";
});
scrollBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ✨ Hero Section Animation
window.addEventListener("load", () => {
  const title = document.getElementById("hero-title");
  const hindi = document.getElementById("hero-title-hindi");
  const slogan = document.getElementById("hero-slogan");
  const buttons = document.getElementById("hero-buttons");

  setTimeout(() => title?.classList.add("glow-title"), 600);
  setTimeout(() => hindi?.classList.add("slide-up"), 1200);
  setTimeout(() => slogan?.classList.add("slide-up", "shimmer"), 1600);
  setTimeout(() => buttons?.classList.add("slide-up"), 2000);

  // Hide loader after intro
  setTimeout(() => hideLoader(), 1000);
});
// 🗺️ India Map Renderer (D3.js Version)
async function loadIndiaMap() {
  const mapContainer = document.getElementById("map-bg");
  if (!mapContainer) return;

  try {
    const response = await fetch("./in.json");
    const geoData = await response.json();

    // Remove any previous SVG
    mapContainer.innerHTML = "";

    const width = mapContainer.offsetWidth;
    const height = mapContainer.offsetHeight || 600;

    const svg = d3
      .select(mapContainer)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .style("position", "absolute")
      .style("top", 0)
      .style("right", 0)
      .style("opacity", 0.08)
      .style("z-index", -1);

    // Create a geographic projection
    const projection = d3
      .geoMercator()
      .scale(1000) // adjust for zoom level
      .center([82.8, 22.5]) // center of India
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    // Draw the map
    svg
      .append("g")
      .selectAll("path")
      .data(geoData.features)
      .enter()
      .append("path")
      .attr("d", path)
      .attr("fill", "none")
      .attr("stroke", "#0b3d91")
      .attr("stroke-width", 0.6);
  } catch (err) {
    console.error("Failed to load India GeoJSON map:", err);
  }
}

window.addEventListener("load", loadIndiaMap);
