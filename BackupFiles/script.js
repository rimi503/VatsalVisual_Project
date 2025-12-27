      // 1. REGISTER GSAP
      gsap.registerPlugin(ScrollTrigger);

      // 2. INITIALIZE LENIS (Smooth Scroll)
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smooth: true,
      });
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      // 3. SLIDE UP REVEAL ANIMATION
      const revealItems = document.querySelectorAll(".gsap-reveal");
      revealItems.forEach((item) => {
        gsap.to(item, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 85%" },
        });
      });

      // 4. MAGNETIC BUTTONS (Only on desktop for performance/UX)
      const buttons = document.querySelectorAll(
        ".nav-contact-btn, .btn-primary, .btn-secondary, .slider-arrow"
      );
      buttons.forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;
          gsap.to(btn, {
            x: x * 0.3,
            y: y * 0.3,
            duration: 0.3,
            ease: "power2.out",
          });
        });
        btn.addEventListener("mouseleave", () => {
          gsap.to(btn, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "elastic.out(1, 0.3)",
          });
        });
      });

      // 5. INTRO ANIMATIONS
      (function () {
        gsap.from(".page1-globe", {
          y: 100,
          opacity: 0,
          duration: 1.5,
          ease: "power2.out",
        });
        gsap.from(".vatsal-logo", { opacity: 0, duration: 1.0, delay: 0.5 });
      })();

      // 6. NAVBAR SCROLL LOGIC
      const navbar = document.querySelector(".navbar");
      let lastScrollY = window.scrollY;
      window.addEventListener(
        "scroll",
        () => {
          const currentScrollY = window.scrollY;
          if (currentScrollY > lastScrollY && currentScrollY > 100)
            navbar.classList.add("navbar-hidden");
          else navbar.classList.remove("navbar-hidden");
          if (currentScrollY > 50) navbar.classList.add("scrolled");
          else navbar.classList.remove("scrolled");
          lastScrollY = currentScrollY;
        },
        { passive: true }
      );

      const navToggle = document.querySelector(".nav-toggle");
      if (navToggle) {
        navToggle.addEventListener("click", () =>
          document.body.classList.toggle("nav-open")
        );
        document
          .querySelectorAll(".nav-links a")
          .forEach((l) =>
            l.addEventListener("click", () =>
              document.body.classList.remove("nav-open")
            )
          );
      }

      // 7. WORK SECTION - FILTER LOGIC
      const filterToggleBtn = document.querySelector(".filter-toggle-btn");
      const filterMenu = document.querySelector(".filter-menu");
      const filterButtons = document.querySelectorAll(".filter-menu button");
      
      // Toggle Dropdown
      if(filterToggleBtn && filterMenu) {
          filterToggleBtn.addEventListener("click", (e) => {
              e.stopPropagation();
              filterMenu.classList.toggle("open");
          });
          
          // Close when clicking outside
          document.addEventListener("click", (e) => {
              if (!filterToggleBtn.contains(e.target) && !filterMenu.contains(e.target)) {
                  filterMenu.classList.remove("open");
              }
          });
      }

      // Filter Logic
      filterButtons.forEach(btn => {
          btn.addEventListener("click", () => {
              // Active State
              filterButtons.forEach(b => b.classList.remove("active"));
              btn.classList.add("active");
              
              const category = btn.getAttribute("data-category");
              const cards = document.querySelectorAll(".film-card");
              
              // Filter cards
              cards.forEach(card => {
                  if (category === "all" || card.getAttribute("data-category") === category) {
                      card.style.display = "block";
                  } else {
                      card.style.display = "none";
                  }
              });
              
              // Close Menu
              filterMenu.classList.remove("open");
              
              // IMPORTANT: Refresh ScrollTrigger because track width changed
              setTimeout(() => {
                  ScrollTrigger.refresh();
              }, 100); // Small delay to ensure DOM updated
          });
      });


      // 7b. WORK SECTION - HORIZONTAL SCROLL (DESKTOP ONLY)
      // Used matchMedia to ensure this only runs on screens larger than 1024px
      const workSection = document.querySelector("#work");
      const workTrack = document.querySelector("#work-track");

      if (workSection && workTrack) {
        ScrollTrigger.matchMedia({
          // Large screens (Desktop) - Enable Horizontal Scroll
          "(min-width: 769px)": function () {
            const filmCards = gsap.utils.toArray(".film-card");
            
            // Function to calculate scroll width properly
            function getScrollAmount() {
              let trackWidth = workTrack.scrollWidth;
              return -(trackWidth - window.innerWidth);
            }

            const scrollTween = gsap.to(workTrack, {
              x: getScrollAmount,
              ease: "none",
              scrollTrigger: {
                trigger: workSection,
                pin: true,
                scrub: 1,
                // Recalculate on resize
                end: () => `+=${workTrack.scrollWidth - window.innerWidth}`, 
                invalidateOnRefresh: true,
              },
            });

            filmCards.forEach((card) => {
              gsap.fromTo(
                card,
                { opacity: 0.4, scale: 0.85 },
                {
                  opacity: 1,
                  scale: 1,
                  ease: "power1.inOut",
                  scrollTrigger: {
                    trigger: card,
                    containerAnimation: scrollTween,
                    start: "left right",
                    end: "center center",
                    scrub: true,
                  },
                }
              );
            });
          },
          // Small screens - CSS handles vertical layout, GSAP does nothing here
          "(max-width: 768px)": function () {
            // Kill any existing scrolltriggers if resizing from large to small
            ScrollTrigger.getAll().forEach(st => {
               if(st.trigger === workSection) st.kill();
             });
          },
        });
      }

      // 8. DOCK MAGNIFICATION
      const dock = document.getElementById("dock");
      if (dock) {
        const dIcons = gsap.utils.toArray(".dock-icon");
        const baseSz = 44,
          maxSz = 72,
          maxDist = 80;
        dock.addEventListener("mousemove", (e) => {
          // Only run on desktop for performance
          if (window.innerWidth < 1024) return;

          const rect = dock.getBoundingClientRect();
          const mx = e.clientX - rect.left;
          dIcons.forEach((icon) => {
            const iRect = icon.getBoundingClientRect();
            const ix = iRect.left - rect.left + iRect.width / 2;
            const dist = Math.abs(mx - ix);
            const size =
              dist < maxDist
                ? baseSz + (maxSz - baseSz) * (1 - dist / maxDist)
                : baseSz;
            gsap.to(icon, {
              width: size,
              height: size,
              duration: 0.2,
              ease: "power2.out",
            });
          });
        });
        dock.addEventListener("mouseleave", () => {
          gsap.to(dIcons, {
            width: baseSz,
            height: baseSz,
            duration: 0.2,
            ease: "power2.out",
          });
        });
      }

      // 9. TYPEWRITER SLIDER
      (function () {
        const slides = document.querySelectorAll(".testimonial-slide");
        const nextBtn = document.getElementById("slider-next");
        const prevBtn = document.getElementById("slider-prev");
        let currentSlide = 0,
          slideInterval,
          typeWriterTimeout,
          isTyping = false;

        function typeWriter(text, element, speed = 30) {
          let i = 0;
          element.innerHTML = "";
          isTyping = true;
          function type() {
            if (i < text.length) {
              element.innerHTML += text.charAt(i);
              i++;
              typeWriterTimeout = setTimeout(type, speed);
            } else isTyping = false;
          }
          type();
        }
        function showSlide(n) {
          clearTimeout(typeWriterTimeout);
          slides.forEach((s) => s.classList.remove("active"));
          currentSlide = (n + slides.length) % slides.length;
          const active = slides[currentSlide];
          active.classList.add("active");
          const txt = active.getAttribute("data-quote");
          const area = active.querySelector(".quote-text-area");
          if (txt && area) typeWriter(txt, area);
        }
        function startSlideShow() {
          clearInterval(slideInterval);
          // CHANGED TO 5000 (5 seconds)
          slideInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
        }

        if (nextBtn && prevBtn) {
          nextBtn.addEventListener("click", () => {
            showSlide(currentSlide + 1);
            startSlideShow();
          });
          prevBtn.addEventListener("click", () => {
            showSlide(currentSlide - 1);
            startSlideShow();
          });
        }
        showSlide(0);
        startSlideShow();
      })();

