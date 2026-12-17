const menuToggle = document.getElementById("menuToggle");
      const navLinks = document.getElementById("navLinks");
      menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("open");
        menuToggle.textContent = navLinks.classList.contains("open")
          ? "✕"
          : "☰";
      });
      document.querySelectorAll(".nav-link").forEach((link) =>
        link.addEventListener("click", () => {
          navLinks.classList.remove("open");
          menuToggle.textContent = "☰";
        }),
      );

      const themeToggle = document.getElementById("themeToggle");
      if (localStorage.getItem("portfolio-theme") === "light") {
        document.body.classList.add("light-theme");
        themeToggle.textContent = "☾";
      }
      themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");
        const light = document.body.classList.contains("light-theme");
        themeToggle.textContent = light ? "☾" : "☀";
        localStorage.setItem("portfolio-theme", light ? "light" : "dark");
      });

      document
        .getElementById("photoUpload")
        .addEventListener("change", (event) => {
          const file = event.target.files[0];
          if (!file) return;
          if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
          }
          const reader = new FileReader();
          reader.onload = () =>
            (document.getElementById("profileImage").src = reader.result);
          reader.readAsDataURL(file);
        });

      const revealObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          }),
        { threshold: 0.12 },
      );
      document
        .querySelectorAll(".reveal")
        .forEach((el) => revealObserver.observe(el));

      
      const sectionObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (entry.isIntersecting)
              document
                .querySelectorAll(".nav-link")
                .forEach((link) =>
                  link.classList.toggle(
                    "active",
                    link.getAttribute("href") === `#${entry.target.id}`,
                  ),
                );
          }),
        { rootMargin: "-35% 0px -55% 0px" },
      );
      document
        .querySelectorAll("main section[id]")
        .forEach((section) => sectionObserver.observe(section));

      
      const CONTACT_INFO = {
        email: "sufiyanhasen12@gmail.com",
        phone: "+251908667768", 
        socials: {
          telegram: "https://t.me/orokooo430",
          tiktok: "https://www.tiktok.com/@suufishaaman",
          github: "https://github.com/FurqanDev-s430",
          facebook: "https://www.facebook.com/sufiyan.dev430",
          instagram: "https://www.instagram.com/sufiyan.hasen/",
        },
      };

      
      const emailLink = document.querySelector('[data-contact="email"]');
      const phoneLink = document.querySelector('[data-contact="phone"]');

      if (emailLink) {
        emailLink.href = `mailto:${CONTACT_INFO.email}`;
        emailLink.querySelector('[data-contact-label="email"]').textContent =
          CONTACT_INFO.email;
      }
      if (phoneLink) {
        phoneLink.href = `tel:${CONTACT_INFO.phone.replace(/\\s+/g, "")}`;
        phoneLink.querySelector('[data-contact-label="phone"]').textContent =
          CONTACT_INFO.phone;
      }

      document.querySelectorAll("[data-social]").forEach((link) => {
        const platform = link.dataset.social;
        const url = CONTACT_INFO.socials[platform];
        if (url) link.href = url;
        else link.hidden = true;
      });

      const contactForm = document.getElementById("contactForm");
      const formStatus = document.getElementById("formStatus");
      const sendButton = document.getElementById("sendMessageButton");

      contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (!contactForm.reportValidity()) return;

        const originalButtonText = sendButton.textContent;
        sendButton.disabled = true;
        sendButton.textContent = "Sending...";
        formStatus.textContent = "";
        formStatus.classList.remove("error");

        try {
          const response = await fetch(
            `https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_INFO.email)}`,
            {
              method: "POST",
              body: new FormData(contactForm),
              headers: { Accept: "application/json" },
            },
          );

          const result = await response.json();
          if (
            !response.ok ||
            result.success === false ||
            result.success === "false"
          ) {
            throw new Error(result.message || "Message could not be sent.");
          }

          formStatus.textContent =
            "Thank you! Your message has been sent successfully.";
          contactForm.reset();
        } catch (error) {
          formStatus.textContent =
            "Message could not be sent. Please use the email link to contact me directly.";
          formStatus.classList.add("error");
          console.error("Contact form error:", error);
        } finally {
          sendButton.disabled = false;
          sendButton.textContent = originalButtonText;
        }
      });
