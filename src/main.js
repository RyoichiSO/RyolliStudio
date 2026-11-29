import "./style.css";
import { booths, packages, prints, addons, surcharges, eventTypes, peso } from "./data.js";

const ICON = `
<svg viewBox="0 0 120 100" xmlns="http://www.w3.org/2000/svg" fill="currentColor" aria-hidden="true">
  <path fill-rule="evenodd" d="M50 6C28 6 12 22 12 44s16 38 38 38c10 0 18-3 26-9 8-3 18-3 26 2l8-6c-10-10-22-13-34-10 6-7 10-14 10-25C86 22 70 6 50 6Zm0 8c17 0 30 13 30 30S67 74 50 74 20 61 20 44s13-30 30-30Z"/>
  <path d="M50 24c2 12 6 16 18 20-12 4-16 8-18 20-2-12-6-16-18-20 12-4 16-8 18-20Z"/>
  <path d="M82 58l16 4 6-5-4 10-14 3-8-6Z"/>
</svg>`;

document.querySelectorAll("[data-icon]").forEach((el) => (el.innerHTML = ICON));
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.getElementById("navToggle");
const links = document.getElementById("navLinks");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
links.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    links.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
});

// Booths
document.getElementById("boothGrid").innerHTML = booths
  .map(
    (b) => `
  <article class="card reveal">
    <span class="chip">${b.tag}</span>
    <h3>${b.name}</h3>
    <p>${b.desc}</p>
    <h4>Great for</h4>
    <ul class="bullets">${b.events.map((e) => `<li>${e}</li>`).join("")}</ul>
  </article>`
  )
  .join("");

// Packages
document.getElementById("packageGrid").innerHTML = packages
  .map(
    (p) => `
  <article class="card pkg ${p.color} ${p.featured ? "featured" : ""} reveal">
    ${p.featured ? '<span class="ribbon">Most popular</span>' : ""}
    <h3>${p.name}</h3>
    <div class="pills">
      <span class="pill">${p.duration}</span>
      <span class="pill">+1 hour</span>
    </div>
    <div class="pills">
      <span class="pill price">${peso(p.price)}</span>
      <span class="pill price">+${peso(p.extraHour)}</span>
    </div>
    <h4>Inclusions</h4>
    <ul class="bullets">${p.inclusions.map((i) => `<li>${i}</li>`).join("")}</ul>
    <a href="#contact" class="btn btn-small" data-pkg="${p.name}">Book ${p.name}</a>
  </article>`
  )
  .join("");

// Prints
document.getElementById("printGrid").innerHTML = prints
  .map(
    (p) => `
  <div class="print reveal">
    <div class="print-frame ${p.color}" style="aspect-ratio:${p.w}/${p.h}">
      <div class="print-photo"></div>
      <span class="print-logo">RYOLLI</span>
    </div>
    <h3>${p.name}</h3>
    <p>${p.size}</p>
  </div>`
  )
  .join("");

// Add-ons
document.getElementById("addonList").innerHTML = addons
  .map((a) => `<li><span>${a.label}</span><strong>${a.price}</strong></li>`)
  .join("");
document.getElementById("surchargeList").innerHTML = surcharges
  .map(
    (s) =>
      `<li><span>${s.label}<small>${s.note}</small></span><strong>${s.price}</strong></li>`
  )
  .join("");

// Form selects
const pkgSelect = document.getElementById("packageSelect");
pkgSelect.innerHTML =
  `<option value="">Not sure yet</option>` +
  packages.map((p) => `<option>${p.name}</option>`).join("");
document.getElementById("eventSelect").innerHTML = eventTypes
  .map((e) => `<option>${e}</option>`)
  .join("");

document.querySelectorAll("[data-pkg]").forEach((a) =>
  a.addEventListener("click", () => (pkgSelect.value = a.dataset.pkg))
);

// Form: opens the user's email client (static site, no backend)
// TODO: replace with your real email address.
const CONTACT_EMAIL = "hello@ryolli.studio";
document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const note = document.getElementById("formNote");
  if (!f.get("name") || !f.get("email")) {
    note.textContent = "Please add your name and email.";
    return;
  }
  const body = [
    `Name: ${f.get("name")}`,
    `Email: ${f.get("email")}`,
    `Event: ${f.get("event")}`,
    `Package: ${f.get("package") || "Not sure yet"}`,
    `Date: ${f.get("date") || "TBD"}`,
    "",
    f.get("message") || "",
  ].join("\n");
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
    "Booking inquiry - " + f.get("name")
  )}&body=${encodeURIComponent(body)}`;
  note.textContent = "Opening your email app...";
});

// Scroll reveal
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("in");
        io.unobserve(en.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// Nav shadow on scroll
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 10);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
