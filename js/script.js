const hamburger = document.querySelector(".hamburger-menu");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

document.addEventListener("DOMContentLoaded", () => {
  const videoContainer = document.querySelector(".features-video");
  const videoPlayer = document.querySelector(".feature-video-player");

  if (videoContainer && videoPlayer) {
    videoContainer.addEventListener("click", () => {
      if (videoPlayer.paused) {
        videoPlayer.play();
      } else {
        videoPlayer.pause();
      }
    });

    videoPlayer.addEventListener("play", () => {
      videoContainer.classList.add("is-playing");
    });

    videoPlayer.addEventListener("pause", () => {
      videoContainer.classList.remove("is-playing");
    });

    videoPlayer.addEventListener("ended", () => {
      videoPlayer.load();
    });
  }
});

(function () {
  const testimonials = [
    {
      img: "../assest/image/ibm.png",
      text: "Most calendars are designed for teams. Slate is designed for freelancers who want a simple way to plan their schedule.",
      userPhoto: "assest/image/user.png",
      userName: "Jane Smith",
      userPosition: "UI Designer",
    },
    {
      img: "../assest/image/amazon.png",
      text: "Slate helps you organize your schedule easily and efficiently.",
      userPhoto: "assest/image/user.png",
      userName: "Jane Doe",
      userPosition: "Product Manager",
    },
    {
      img: "assest/image/google.png",
      text: "A great tool for freelancers and small teams.",
      userPhoto: "assest/image/user.png",
      userName: "John Smith",
      userPosition: "Developer",
    },
  ];

  const slideContainer = document.querySelector(".testimonial-slide");
  const dotsContainer = document.querySelector(".testimonial-dots");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");

  if (!slideContainer) return;

  let currentIndex = 0;
  let slideInterval;

  function renderSlide(index) {
    const t = testimonials[index];
    slideContainer.innerHTML = `
      <img class="testimonial-img" src="${t.img}" alt="Company logo">
      <p class="testimonial-text">"${t.text}"</p>
      <div class="testimonial-user">
        <img class="testimonial-user-photo" src="${t.userPhoto}" alt="User photo">
        <div class="testimonial-user-info">
          <p class="testimonial-user-name">${t.userName}</p>
          <p class="testimonial-user-position">${t.userPosition}</p>
        </div>
      </div>
    `;
    renderDots(index);
  }

  function renderDots(activeIndex) {
    dotsContainer.innerHTML = "";
    testimonials.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.classList.add("testimonial-dot");
      if (i === activeIndex) {
        dot.classList.add("active");
      }
      dot.addEventListener("click", () => {
        currentIndex = i;
        renderSlide(currentIndex);
        resetInterval();
      });
      dotsContainer.appendChild(dot);
    });
  }

  function nextSlide() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    renderSlide(currentIndex);
  }

  function prevSlide() {
    currentIndex =
      (currentIndex - 1 + testimonials.length) % testimonials.length;
    renderSlide(currentIndex);
  }

  function resetInterval() {
    clearInterval(slideInterval);
    slideInterval = setInterval(nextSlide, 5000);
  }

  nextBtn.addEventListener("click", () => {
    nextSlide();
    resetInterval();
  });

  prevBtn.addEventListener("click", () => {
    prevSlide();
    resetInterval();
  });

  renderSlide(currentIndex);
  resetInterval();
})();

// Contact Form --->

(function () {
  function createModal(message) {
    document.body.style.overflow = "hidden";

    const modalOverlay = document.createElement("div");
    modalOverlay.className = "modal-overlay";

    const modalContent = document.createElement("div");
    modalContent.className = "modal-content";

    const modalMessage = document.createElement("p");
    modalMessage.textContent = message;

    const closeButton = document.createElement("button");
    closeButton.textContent = "Close";
    closeButton.className = "cta-button";

    // Assemble modal
    modalContent.appendChild(modalMessage);
    modalContent.appendChild(closeButton);
    modalOverlay.appendChild(modalContent);

    document.body.appendChild(modalOverlay);

    function closeModal() {
      document.body.removeChild(modalOverlay);
      document.body.style.overflow = "";
    }

    closeButton.addEventListener("click", closeModal);
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) {
        closeModal();
      }
    });
  }

  // --- Form Logic ---
  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      let isValid = true;

      const fields = contactForm.querySelectorAll("[required]");
      fields.forEach((field) => {
        if (!field.value.trim()) {
          isValid = false;
          field.style.borderColor = "red";
        } else {
          field.style.borderColor = "";
        }
      });

      const emailField = contactForm.querySelector('input[type="email"]');
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (emailField && !emailPattern.test(emailField.value)) {
        isValid = false;
        emailField.style.borderColor = "red";
      }

      if (isValid) {
        createModal("Your query sent successfully");
        contactForm.reset();
        fields.forEach((field) => (field.style.borderColor = ""));
      }
    });
  }
})();
