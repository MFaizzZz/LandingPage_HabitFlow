const featureCards = document.querySelectorAll(".feature");

    featureCards.forEach((card) => {
      const activateFeature = (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX ? event.clientX - rect.left : rect.width / 2;
        const y = event.clientY ? event.clientY - rect.top : rect.height / 2;

        featureCards.forEach((item) => {
          item.classList.remove("is-active");
          item.setAttribute("aria-pressed", "false");
        });

        card.style.setProperty("--tap-x", `${x}px`);
        card.style.setProperty("--tap-y", `${y}px`);
        card.classList.add("is-active");
        card.setAttribute("aria-pressed", "true");
      };

      card.addEventListener("click", activateFeature);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activateFeature(event);
        }
      });
    });

    const fiturLink = document.querySelector('a[href="#fitur"]');
    fiturLink?.addEventListener("click", () => {
      window.setTimeout(() => {
        featureCards.forEach((card, index) => {
          window.setTimeout(() => {
            card.classList.remove("is-pulsing");
            void card.offsetWidth;
            card.classList.add("is-pulsing");
          }, index * 80);
        });
      }, 320);
    });

    const revealItems = document.querySelectorAll(
      ".phone, .feature, .workflow-card, .testimonial-card, .download-card, .section-head, .parent-panel, .cta h2, .cta p"
    );

    revealItems.forEach((item) => item.classList.add("reveal"));

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));

