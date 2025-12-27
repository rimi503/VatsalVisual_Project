      // 1. REGISTER GSAP
      gsap.registerPlugin(ScrollTrigger, Draggable);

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

      // 4. MAGNETIC BUTTONS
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

      // =========================================
      //   DYNAMIC WORK CARDS (SUBTYPE ARRAYS)
      // =========================================

      const workData = {
        production: [
          {
            title: "Pravas",
            genre: "Family Drama",
            year: "2025",
            image: "Assets/PRODUCTION/PRAVAS/Pravas.jpg",
            videoUrl: "Assets/PRODUCTION/PRAVAS/Pravas.mp4",
          },
          {
            title: "ANTRAL",
            genre: "Family DraMa",
            year: "2025",
            image: "Assets/PRODUCTION/ANTRAL/Antral.jpg",
            videoUrl: "Assets/PRODUCTION/ANTRAL/Antral.mp4",
          },
          {
            title: "BICHARO BACHELOR",
            genre: "Family Drama",
            year: "2025",
            image: "Assets/PRODUCTION/BICHARO BACHELOR/Bicharo.jpg",
            videoUrl: "Assets/PRODUCTION/BICHARO BACHELOR/Bicharo.mp4",
          },
          {
            title: "કર્મ Wallet",
            genre: "Drama-Thriller",
            year: "2024",
            image: "Assets/PRODUCTION/KARMA Wallet/Karma.jpg",
            videoUrl: "Assets/PRODUCTION/KARMA Wallet/Karma.mp4",
          },
          {
            title: "SAMJHE KAHAN SONG",
            genre: "Drama-Thriller",
            year: "2024",
            image: "Assets/PRODUCTION/SAMJHE KAHAN SONG/Samjhe.jpg",
            videoUrl: "Assets/PRODUCTION/SAMJHE KAHAN SONG/Samje.mp4",
          },
        ],

        brands: [
          {
            title: "ANCHOR",
            genre: "Commercial",
            year: "2025",
            image: "Assets/BRANDS/ANCHOR/ANCHOR.jpg",
            videoUrl: "Assets/BRANDS/ANCHOR/ANCHOR.mp4",
          },
          {
            title: "GHAR SANSAR",
            genre: "Commercial",
            year: "2025",
            image: "Assets/BRANDS/GHAR SANSAR/GS.jpg",
            videoUrl: "Assets/BRANDS/GHAR SANSAR/GS.mp4",
          },
          {
            title: "GTC",
            genre: "Commercial",
            year: "2025",
            image: "Assets/BRANDS/GTC/GTC.jpg",
            videoUrl: "Assets/BRANDS/GTC/GTC.mp4",
          },
          {
            title: "SOUTHERN STORIES",
            genre: "Commercial",
            year: "2025",
            image: "Assets/BRANDS/SOUTHERN STORIES/SS.jpg",
            videoUrl: "Assets/BRANDS/SOUTHERN STORIES/SS.mp4",
          },
        ],
        fmcg: [
          {
            title: "CCI",
            genre: "Commercial",
            year: "2025",
            image: "Assets/FMGC/CCI/Cci.jpg",
            videoUrl: "Assets/FMGC/CCI/Cci.mp4",
          },
          {
            title: "RUCHI BEVERAGE",
            genre: "Commercial",
            year: "2025",
            image: "Assets/FMGC/RUCHI BEVERAGE/Ruchi.jpg",
            videoUrl: "Assets/FMGC/RUCHI BEVERAGE/Ruchi.mp4",
          },
          {
            title: "VAANI",
            genre: "Commercial",
            year: "2025",
            image: "Assets/FMGC/VAANI/Vaani.jpg",
            videoUrl: "Assets/FMGC/VAANI/Vaani.mp4",
          },
        ],

        religious: [
          {
            title: "DIKSHA RELEGIOUS",
            genre: "Commercial",
            year: "2025",
            image: "Assets/RELIGIOUS/DIKSHA RELEGIOUS/DR.jpg",
            videoUrl: "Assets/RELIGIOUS/DIKSHA RELEGIOUS/DR.mp4",
          },
          {
            title: "INFOGRAPHIC RELEGIOUS",
            genre: "Commercial",
            year: "2025",
            image: "Assets/RELIGIOUS/INFOGRAPHIC RELEGIOUS/IR.jpg",
            videoUrl: "Assets/RELIGIOUS/INFOGRAPHIC RELEGIOUS/IR.mp4",
          },
          {
            title: "RELEGIPUS EVENT",
            genre: "Commercial",
            year: "2025",
            image: "Assets/RELIGIOUS/RELEGIPUS EVENT/RE.jpg",
            videoUrl: "Assets/RELIGIOUS/RELEGIPUS EVENT/RE.mp4",
          },
          {
            title: "RELEGOUS EVENT HIGHLIGHTS",
            genre: "Commercial",
            year: "2025",
            image: "Assets/RELIGIOUS/RELEGOUS EVENT HIGHLIGHTS/REH.jpg",
            videoUrl: "Assets/RELIGIOUS/RELEGOUS EVENT HIGHLIGHTS/REH.mp4",
          },
        ],
        commercial: [
          {
            title: "AHMEDABAD SHOPPING FESTIVAL",
            genre: "Commercial",
            year: "2025",
            image: "Assets/COMMERCIAL/AHMEDABAD SHOPPING FESTIVAL/ASF.jpg",
            videoUrl: "Assets/COMMERCIAL/AHMEDABAD SHOPPING FESTIVAL/ASF.mp4",
          },
          {
            title: "CM RELEGIOUS",
            genre: "Commercial",
            year: "2025",
            image: "Assets/COMMERCIAL/CM RELEGIOUS/CM.jpg",
            videoUrl: "Assets/COMMERCIAL/CM RELEGIOUS/CM.mp4",
          },
          {
            title: "INVITATIONAL INVITE",
            genre: "Commercial",
            year: "2025",
            image: "Assets/COMMERCIAL/INVITATIONAL INVITE/INVITE.jpg",
            videoUrl: "Assets/COMMERCIAL/INVITATIONAL INVITE/INVITE.mp4",
          },
          {
            title: "R SHAH INTRO",
            genre: "Commercial",
            year: "2025",
            image: "Assets/COMMERCIAL/R SHAH INTRO/R.jpg",
            videoUrl: "Assets/COMMERCIAL/R SHAH INTRO/R.mp4",
          },
          {
            title: "RAAS RATRI",
            genre: "Commercial",
            year: "2025",
            image: "Assets/COMMERCIAL/RAAS RATRI/RR.jpg",
            videoUrl: "Assets/COMMERCIAL/RAAS RATRI/RR.mp4",
          },
          {
            title: "ROYALS PROPERTY",
            genre: "Commercial",
            year: "2025",
            image: "Assets/COMMERCIAL/ROYALS PROPERTY/RP.jpg",
            videoUrl: "Assets/COMMERCIAL/ROYALS PROPERTY/RP.mp4",
          },
          {
            title: "TVACHA HERBAL",
            genre: "Commercial",
            year: "2025",
            image: "Assets/COMMERCIAL/TVACHA HERBAL/TH.jpg",
            videoUrl: "Assets/COMMERCIAL/TVACHA HERBAL/TH.mp4",
          },
        ],
      };

      // 7. WORK SECTION - FILTER LOGIC & RENDERING
      const filterToggleBtn = document.querySelector(".filter-toggle-btn");
      const filterMenu = document.querySelector(".filter-menu");
      const filterButtons = document.querySelectorAll(".filter-menu button");

      if (filterToggleBtn && filterMenu) {
        filterToggleBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          filterMenu.classList.toggle("open");
        });
        document.addEventListener("click", (e) => {
          if (
            !filterToggleBtn.contains(e.target) &&
            !filterMenu.contains(e.target)
          ) {
            filterMenu.classList.remove("open");
          }
        });
      }

      // Handle Filter Clicks
      filterButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
          // 1. Visual Active State
          filterButtons.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          // 2. Get Data
          const category = btn.getAttribute("data-category");
          const selectedText = btn.textContent; 

          // 3. UPDATE BUTTON TEXT
          if (category === "all") {
            filterToggleBtn.innerHTML = `Filter by Category <span class="icon">▾</span>`;
          } else {
            filterToggleBtn.innerHTML = `${selectedText} <span class="icon">▾</span>`;
          }

          // 4. Smooth Scroll to start of section
          lenis.scrollTo("#work", { offset: -50, duration: 1 });

          // 5. Re-render the cards
          renderWorkCards(category);

          // 6. Close the dropdown menu
          filterMenu.classList.remove("open");
        });
      });

      // Helper function to shuffle array
      function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
      }

      // RENDER FUNCTION
      function renderWorkCards(filterCategory = "all") {
        const track = document.getElementById("work-track");
        if (!track) return;

        // Clear existing
        track.innerHTML = "";

        // Add Start Spacer
        const startSpacer = document.createElement("div");
        startSpacer.className = "work-spacer";
        track.appendChild(startSpacer);

        // Gather Projects based on filter
        let projectsToRender = [];

        if (filterCategory === "all") {
          let featuredCards = [];   
          let remainingCards = [];  

          for (const [key, items] of Object.entries(workData)) {
            if (items.length > 0) {
              const randomIndex = Math.floor(Math.random() * items.length);
              items.forEach((item, index) => {
                const itemWithCategory = { ...item, category: key };
                if (index === randomIndex) {
                  featuredCards.push(itemWithCategory);
                } else {
                  remainingCards.push(itemWithCategory);
                }
              });
            }
          }
          remainingCards = shuffleArray(remainingCards);
          projectsToRender = [...featuredCards, ...remainingCards];

        } else {
          const items = workData[filterCategory];
          if (items) {
             projectsToRender = items.map((item) => ({
              ...item,
              category: filterCategory,
            }));
          }
        }

        // Generate Cards
        projectsToRender.forEach((proj) => {
          const card = document.createElement("div");
          card.classList.add("film-card");
          card.setAttribute("data-category", proj.category);

          const videoHTML = proj.videoUrl
            ? `<video src="${proj.videoUrl}" muted loop playsinline preload="none"></video>`
            : "";

          card.innerHTML = `
        ${videoHTML}
        <img src="${proj.image}" alt="${proj.title}" loading="lazy" onerror="this.src='https://placehold.co/400x600?text=No+Image'">
        <div class="film-card-overlay"></div>
        <div class="film-card-info">
            <h3>${proj.title}</h3>
            <div class="film-card-info-meta">
                <span style="text-transform: capitalize;">${proj.category}</span><span>•</span><span>${proj.year}</span>
            </div>
            <div class="film-card-buttons">
                <button class="btn-primary">Play</button>
                <button class="btn-secondary">More Info</button>
            </div>
        </div>
      `;

          track.appendChild(card);

          // Hover Logic
          if (proj.videoUrl) {
            const video = card.querySelector("video");
            card.addEventListener("mouseenter", () => {
              if (video) {
                const playPromise = video.play();
                if (playPromise !== undefined) {
                  playPromise.catch((error) => {});
                }
              }
            });
            card.addEventListener("mouseleave", () => {
              if (video) {
                video.pause();
                video.currentTime = 0;
              }
            });
          }
        });

        // Add End Spacer
        const endSpacer = document.createElement("div");
        endSpacer.className = "work-spacer";
        track.appendChild(endSpacer);
        
        // RE-INITIALIZE SCROLL TRIGGER
        initHorizontalScroll();
      }


      // GSAP HORIZONTAL SCROLL FUNCTION
      function initHorizontalScroll() {
        const workSection = document.querySelector("#work");
        const workTrack = document.querySelector("#work-track");

        if (workSection && workTrack) {
          // KILL OLD TRIGGERS
          ScrollTrigger.getAll().forEach((st) => {
            if (st.trigger === workSection) st.kill();
          });

          ScrollTrigger.matchMedia({
            "(min-width: 769px)": function () {
              setTimeout(() => {
                const getScrollAmount = () =>
                  -(workTrack.scrollWidth - window.innerWidth);

                const scrollTween = gsap.to(workTrack, {
                  x: getScrollAmount,
                  ease: "none",
                  scrollTrigger: {
                    trigger: workSection,
                    pin: true,
                    scrub: 1,
                    end: () => `+=${workTrack.scrollWidth - window.innerWidth}`,
                    invalidateOnRefresh: true,
                  },
                });

                gsap.utils.toArray(".film-card").forEach((card) => {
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
                ScrollTrigger.refresh();
              }, 100);
            },
          });
        }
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

      // ABOUT REVEAL
      ScrollTrigger.getById("about-reveal")?.kill();
      let aboutTl = gsap.timeline({
        id: "about-reveal",
        scrollTrigger: {
          trigger: "#about",
          start: "top 65%",
          toggleActions: "play none none reverse",
        },
      });
      aboutTl.from(".text-reveal-item", {
        y: "100%",
        opacity: 0,
        duration: 1.1,
        stagger: 0.1,
        ease: "power3.out",
      });

      // PRELOADER
      function startPreloader() {
        document.body.style.overflow = "hidden";
        window.scrollTo(0, 0);
        const tl = gsap.timeline({
          onComplete: () => {
            document.body.style.overflow = "";
            document.body.style.overflowX = "hidden";
          },
        });
        const counter = { value: 0 };
        const countElement = document.querySelector(".count");
        const progressElement = document.querySelector(".loader-progress");
        tl.to(counter, {
          value: 100,
          duration: 2.5,
          ease: "power2.inOut",
          onUpdate: function () {
            if (countElement)
              countElement.textContent = Math.round(counter.value);
            if (progressElement)
              progressElement.style.width = Math.round(counter.value) + "%";
          },
        });
        tl.to(".loader-content", {
          y: -50,
          opacity: 0,
          duration: 0.5,
          ease: "power2.in",
        });
        tl.to(".preloader", {
          yPercent: -100,
          duration: 1.2,
          ease: "power4.inOut",
        });
        tl.set(".preloader", { display: "none" });
      }
      startPreloader();

     // =========================================
      // 10. BTS PARALLAX & SKEW (Awwwards Style)
      // =========================================
      function initBTSParallax() {
        const section = document.querySelector("#bts");
        const wrapper = document.querySelector(".gallery-wrapper");
        const colFast = document.querySelectorAll(".col-fast");
        const colSlow = document.querySelector(".col-slow");
        const colRev = document.querySelector(".col-fast-rev");
        
        // 1. Hover Play Video Logic
        const items = document.querySelectorAll(".gallery-item");
        items.forEach(item => {
            const video = item.querySelector("video");
            item.addEventListener("mouseenter", () => video.play());
            item.addEventListener("mouseleave", () => {
                video.pause();
                video.currentTime = 0;
            });
        });

        // If Mobile, stop here (Simple layout is better for phone)
        if (window.innerWidth < 768) return;

        // 2. PARALLAX EFFECT (Columns moving at different speeds)
        // Col 1 goes UP fast
        gsap.to(colFast, {
            yPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        // Col 2 (Center) goes DOWN slowly
        gsap.to(colSlow, {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        // Col 3 goes UP very fast
        gsap.to(colRev, {
            yPercent: -35,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });

        // 3. VELOCITY SKEW EFFECT (The "Jelly" Scroll)
        let proxy = { skew: 0 },
            skewSetter = gsap.quickSetter(wrapper, "skewY", "deg"), // Fast setter
            clamp = gsap.utils.clamp(-15, 15); // Don't skew too much

        ScrollTrigger.create({
            trigger: section,
            onUpdate: (self) => {
                let skew = clamp(self.getVelocity() / -300);
                // Smoothly animate to the skew value
                if (Math.abs(skew) > Math.abs(proxy.skew)) {
                    proxy.skew = skew;
                    gsap.to(proxy, {
                        skew: 0,
                        duration: 0.8,
                        ease: "power3",
                        overwrite: true,
                        onUpdate: () => skewSetter(proxy.skew)
                    });
                }
            }
        });
      }

      // =========================================
      // MAIN INIT
      // =========================================
      window.addEventListener("load", () => {
        
initBTSParallax();       // NEW ONE ADD        
        // Initial Render for Work
        renderWorkCards("all");
      });
    