const nav = document.getElementById("nav");
if (nav) {
  window.addEventListener("scroll", () => {
    nav.style.background =
      window.scrollY > 40 ? "rgba(8,8,15,0.98)" : "rgba(8,8,15,0.88)";
  });
}

const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
if (burger && navLinks) {
  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

const hero = document.getElementById("inicio");
if (hero) {
  hero.addEventListener("mousemove", (event) => {
    const rect = hero.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    hero.style.setProperty("--mx", `${x}px`);
    hero.style.setProperty("--my", `${y}px`);
  });
}

const fadeEls = document.querySelectorAll(
  ".card, .tl-item, .proj-card, .skill-pill, .skill-box, .week-card, .week-layout > *, .reflection-card",
);

if (fadeEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );

  fadeEls.forEach((el, index) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = `opacity 0.45s ease ${(index % 6) * 0.07}s, transform 0.45s ease ${(index % 6) * 0.07}s`;
    observer.observe(el);
  });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const btn = this.querySelector(".form-btn");
    const feedback = document.getElementById("formFeedback");

    if (!btn) {
      return;
    }

    btn.textContent = "Enviando...";
    btn.disabled = true;

    setTimeout(() => {
      if (feedback) {
        feedback.textContent = "Mensaje enviado. Pronto me pondré en contacto.";
      }

      btn.innerHTML =
        'Enviar mensaje <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
      btn.disabled = false;
      this.reset();

      setTimeout(() => {
        if (feedback) {
          feedback.textContent = "";
        }
      }, 5000);
    }, 1400);
  });
}
