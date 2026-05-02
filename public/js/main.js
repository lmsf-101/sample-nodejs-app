/* Scroll Effect */
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

/* Menu (Mobile) */
const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobileMenu");

burger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

function closeMenu() {
  mobileMenu.classList.remove("open");
}

/* Scroll Helper */
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

/* Fade in Cards */
const observerOptions = { threshold: 0.15 };

const cardObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = (el.dataset.index || 0) * 100;
      setTimeout(() => el.classList.add("visible"), delay);
      cardObserver.unobserve(el);
    }
  });
}, observerOptions);

document.querySelectorAll(".service-card, .team-card").forEach((el) => {
  cardObserver.observe(el);
});

/* Stat Animation */
function animateCounter(el, target, duration = 1800) {
  let start = 0;
  const step = (timestamp) => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    // Ease-out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  };
  requestAnimationFrame(step);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll(".stat__number").forEach((numEl) => {
          animateCounter(numEl, parseInt(numEl.dataset.target));
        });
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);

const statsSection = document.querySelector(".stats");
if (statsSection) statsObserver.observe(statsSection);

/* Contact Form */
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

form?.addEventListener("submit", async (e) => {
  e.preventDefault();

  const submitBtn = form.querySelector("button[type='submit']");
  submitBtn.textContent = "Sending…";
  submitBtn.disabled = true;
  formStatus.className = "form-status";
  formStatus.textContent = "";

  const body = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    service: document.getElementById("service").value,
    message: document.getElementById("message").value,
  };

  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (data.success) {
      formStatus.className = "form-status success";
      formStatus.textContent = "✓ Message sent! We'll be in touch within 24 hours.";
      form.reset();
    } else {
      throw new Error("Server error");
    }
  } catch {
    formStatus.className = "form-status error";
    formStatus.textContent = "✗ Something went wrong. Please try again.";
  } finally {
    submitBtn.textContent = "Send Message";
    submitBtn.disabled = false;
  }
});