document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Greeting based on time of day ---------- */
  const greeting = document.getElementById("greeting");
  if (greeting) {
    const hour = new Date().getHours();
    const part = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
    greeting.textContent = part + "! Welcome to My Portfolio Website!";
  }

  /* ---------- Dark / light mode toggle (remembered) ---------- */
  const toggle = document.getElementById("theme-toggle");
  const applyTheme = (light) => {
    document.body.classList.toggle("light", light);
    toggle.textContent = light ? "☾ Dark" : "☀ Light";
    toggle.setAttribute("aria-pressed", String(light));
  };
  applyTheme(localStorage.getItem("theme") === "light");
  toggle.addEventListener("click", () => {
    const light = !document.body.classList.contains("light");
    localStorage.setItem("theme", light ? "light" : "dark");
    applyTheme(light);
  });

  /* ---------- Active nav link on scroll ---------- */
  const navLinks = document.querySelectorAll(".nav-link");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
      });
    });
  }, { rootMargin: "-20% 0px -60% 0px", threshold: 0 });
  document.querySelectorAll("section[id]").forEach((sec) => sectionObserver.observe(sec));

  /* ---------- Animate progress bars when visible ---------- */
  const barObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.dataset.level + "%";
        barObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll(".progress-bar").forEach((bar) => barObserver.observe(bar));

  /* ---------- Contact form: validation + thank-you alert ---------- */
  const form = document.getElementById("contact-form");
  const fields = {
    name: { el: document.getElementById("name"), check: (v) => v.length >= 2 || "Please enter your name." },
    email: { el: document.getElementById("email"), check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Please enter a valid email address." },
    message: { el: document.getElementById("message"), check: (v) => v.length >= 10 || "Message should be at least 10 characters." }
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    let valid = true;
    Object.entries(fields).forEach(([key, { el, check }]) => {
      const result = check(el.value.trim());
      const errorEl = document.getElementById(key + "-error");
      el.classList.toggle("invalid", result !== true);
      errorEl.textContent = result === true ? "" : result;
      if (result !== true) valid = false;
    });
    if (!valid) return;
    alert("Thank you for contacting me, " + fields.name.el.value.trim() + "!");
    form.reset();
  });
});

/* ---------- Download the business card as an image ---------- */
function downloadBusinessCard() {
  const btn = document.getElementById("download-card");
  const originalText = btn.innerText;
  btn.innerText = "Generating...";
  btn.style.pointerEvents = "none";

  const reset = (text) => {
    btn.innerText = text;
    setTimeout(() => { btn.innerText = originalText; btn.style.pointerEvents = "auto"; }, 3000);
  };

  html2canvas(document.getElementById("business-card-element"), {
    backgroundColor: "#000000",
    scale: 3,
    useCORS: true
  }).then((canvas) => {
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/jpeg", 1.0);
    link.download = "Marky_Cortezo_Business_Card.jpg";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    reset("✓ Downloaded Successfully!");
  }).catch((err) => {
    console.error("Failed to generate business card image: ", err);
    reset("Error! Please try again.");
  });
}
