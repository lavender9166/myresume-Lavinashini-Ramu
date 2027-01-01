document.addEventListener("DOMContentLoaded", () => {
  // 1. ACTIVE NAVIGATION LINK HIGHLIGHTER
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll("nav ul li a");
  navLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  // 2. ADHAM DANNAWAY INSPIRED SKILL BARS ANIMATION
  const skillBars = document.querySelectorAll(".skill-bar-inner");
  if (skillBars.length > 0) {
    const animateSkills = () => {
      skillBars.forEach(bar => {
        const targetPercent = bar.getAttribute("data-percent");
        bar.style.width = `${targetPercent}%`;
      });
    };

    // Trigger animations immediately or when visible
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkills();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    const skillsSection = document.querySelector(".skills-split");
    if (skillsSection) {
      observer.observe(skillsSection);
    } else {
      setTimeout(animateSkills, 200);
    }
  }

  // 3. INTERACTIVE HERO SPLIT CARD EFFECT (Hovering changes state / sparks)
  const splitCard = document.querySelector(".split-card-interactive");
  if (splitCard) {
    splitCard.addEventListener("mousemove", (e) => {
      const rect = splitCard.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      
      const angleX = (yc - y) / 18;
      const angleY = (x - xc) / 18;
      
      splitCard.style.transform = `perspective(600px) rotateX(${angleX}deg) rotateY(${angleY}deg) scale(1.03)`;
    });

    splitCard.addEventListener("mouseleave", () => {
      splitCard.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg) scale(1)";
    });
  }

  // 4. INTERACTIVE FORM FEEDBACK
  const contactForm = document.querySelector("form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector("button[type='submit']");
      const originalText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = "Sending Message... ✉️";
      submitBtn.style.background = "#1e4ed8";

      setTimeout(() => {
        submitBtn.innerHTML = "Message Sent! ✓";
        submitBtn.style.background = "#10b981";
        
        const feedback = document.createElement("div");
        feedback.style.marginTop = "1rem";
        feedback.style.padding = "1rem";
        feedback.style.background = "rgba(16, 185, 129, 0.08)";
        feedback.style.border = "1px solid #10b981";
        feedback.style.borderRadius = "8px";
        feedback.style.fontSize = "0.92rem";
        feedback.style.color = "#065f46";
        feedback.innerHTML = `<strong>Thank you, ${contactForm.name.value}!</strong> Your message has been sent successfully. I will get back to you soon.`;
        
        contactForm.appendChild(feedback);
        contactForm.reset();

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
          submitBtn.style.background = "";
          feedback.remove();
        }, 4000);
      }, 1200);
    });
  }

  // 5. STAGGERED ENTRANCE ANIMATION FOR CARDS
  const cards = document.querySelectorAll(".interactive-card, .card-item");
  cards.forEach((card, index) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(12px)";
    card.style.transition = `opacity 0.4s ease, transform 0.4s ease`;
    setTimeout(() => {
      card.style.opacity = "1";
      card.style.transform = "translateY(0)";
    }, index * 80);
  });
  
  // 6. CAMPUS LIFE PAGE INTERACTIVITY
  const campusTables = document.querySelectorAll(".table-wrap");
  if (campusTables.length > 0) {
    // a) Staggered entrance animation for timetable & activity tables
    campusTables.forEach((wrap, index) => {
      wrap.style.opacity = "0";
      wrap.style.transform = "translateY(14px)";
      wrap.style.transition = "opacity 0.45s ease, transform 0.45s ease";
      setTimeout(() => {
        wrap.style.opacity = "1";
        wrap.style.transform = "translateY(0)";
      }, index * 150);
    });

    // b) Highlight today's column header in the Weekly Timetable
    const timetable = campusTables[0].querySelector("table:not(.campus-table)");
    if (timetable) {
      const today = new Date().getDay(); // 1 = Mon ... 5 = Fri
      if (today >= 1 && today <= 5) {
        const headerCell = timetable.querySelector(`thead th:nth-child(${today + 1})`);
        if (headerCell) {
          headerCell.style.background = "#6366f1"; // Indigo accent for today
          headerCell.textContent += " (Today)";
        }
      }
    }
  }

  // c) Lightbox preview when clicking Campus Activity photos
  const campusImages = document.querySelectorAll(".campus-table tbody td img");
  if (campusImages.length > 0) {
    campusImages.forEach(img => {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", () => {
        const overlay = document.createElement("div");
        overlay.style.cssText = `
          position: fixed;
          inset: 0;
          background: rgba(15, 23, 42, 0.8);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          z-index: 9999;
          cursor: zoom-out;
          backdrop-filter: blur(4px);
        `;

        const fullImg = document.createElement("img");
        fullImg.src = img.src;
        fullImg.alt = img.alt;
        fullImg.style.cssText = `
          max-width: 90%;
          max-height: 80vh;
          border-radius: 12px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
          border: 3px solid #ffffff;
        `;

        const caption = document.createElement("p");
        caption.textContent = img.alt;
        caption.style.cssText = "color: #ffffff; font-size: 0.95rem; text-align: center;";

        overlay.appendChild(fullImg);
        overlay.appendChild(caption);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => overlay.remove());
      });
    });
  }
});