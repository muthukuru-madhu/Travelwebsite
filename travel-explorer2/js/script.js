/**
 * Travel Explorer - Modern Tourism Website Core JavaScript
 * Implementations: Sticky Navbar, Responsive Menu, Slider, Filter, Lightbox, Validation, Counters, Ripple
 */

document.addEventListener('DOMContentLoaded', () => {
  
  /* ==========================================================
     1. STICKY NAVBAR
     ========================================================== */
  const header = document.getElementById('header');
  const scrollThreshold = 50;

  function handleNavbarScroll() {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Initial invocation in case page is loaded already scrolled

  /* ==========================================================
     2. MOBILE RESPONSIVE HAMBURGER MENU
     ========================================================== */
  const hamburger = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking outside of it
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });

    // Close mobile menu when clicking on any nav link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  /* ==========================================================
     3. HERO IMAGE SLIDER
     ========================================================== */
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  let currentSlide = 0;
  let slideInterval;

  if (slides.length > 0) {
    function showSlide(index) {
      // Deactivate current slide
      slides[currentSlide].classList.remove('active');
      dots[currentSlide].classList.remove('active');

      // Set new current slide
      currentSlide = (index + slides.length) % slides.length;

      // Activate new slide
      slides[currentSlide].classList.add('active');
      dots[currentSlide].classList.add('active');
    }

    function nextSlide() {
      showSlide(currentSlide + 1);
    }

    // Initialize slide timer
    function startSlideShow() {
      slideInterval = setInterval(nextSlide, 5000); // 5 seconds interval
    }

    function resetSlideShow() {
      clearInterval(slideInterval);
      startSlideShow();
    }

    // Attach click events to dots
    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        showSlide(index);
        resetSlideShow();
      });
    });

    // Start auto-play
    startSlideShow();
  }

  /* ==========================================================
     4. BUTTON RIPPLE EFFECT
     ========================================================== */
  const rippleButtons = document.querySelectorAll('.btn-ripple');

  rippleButtons.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // Find coordinates of click
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Create ripple span element
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      // Append to button
      this.appendChild(ripple);

      // Remove after animation finishes
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  });

  /* ==========================================================
     5. DYNAMIC ROUTE PRE-FILL FOR BOOKING FORM
     ========================================================== */
  const destinationSelect = document.getElementById('book-destination');
  if (destinationSelect) {
    const urlParams = new URLSearchParams(window.location.search);
    const destParam = urlParams.get('destination');

    if (destParam) {
      // Find matching select option
      for (let i = 0; i < destinationSelect.options.length; i++) {
        const option = destinationSelect.options[i];
        if (destParam.toLowerCase().includes(option.value.toLowerCase()) || 
            option.value.toLowerCase().includes(destParam.toLowerCase())) {
          destinationSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  /* ==========================================================
     6. BOOKING FORM VALIDATION
     ========================================================== */
  const bookingForm = document.getElementById('booking-form');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isValid = true;

      // Select fields and their respective error elements
      const fields = [
        {
          id: 'book-name',
          validate: (val) => val.trim().length >= 3,
          errId: 'err-name'
        },
        {
          id: 'book-email',
          validate: (val) => {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(val.trim());
          },
          errId: 'err-email'
        },
        {
          id: 'book-phone',
          validate: (val) => {
            const phoneRegex = /^[0-9]{10}$/;
            return phoneRegex.test(val.trim());
          },
          errId: 'err-phone'
        },
        {
          id: 'book-destination',
          validate: (val) => val !== "",
          errId: 'err-destination'
        },
        {
          id: 'book-date',
          validate: (val) => {
            if (!val) return false;
            const selectedDate = new Date(val);
            const today = new Date();
            today.setHours(0,0,0,0);
            return selectedDate >= today;
          },
          errId: 'err-date'
        },
        {
          id: 'book-people',
          validate: (val) => {
            const num = parseInt(val, 10);
            return !isNaN(num) && num >= 1 && num <= 100;
          },
          errId: 'err-people'
        }
      ];

      fields.forEach(field => {
        const inputElement = document.getElementById(field.id);
        const parentContainer = inputElement.parentElement;
        const value = inputElement.value;

        if (!field.validate(value)) {
          parentContainer.classList.add('error');
          isValid = false;
        } else {
          parentContainer.classList.remove('error');
        }
      });

      if (isValid) {
        // Form is perfectly valid! Show success message
        const successAlert = document.getElementById('booking-success');
        successAlert.classList.add('show');
        bookingForm.reset();

        // Scroll to the success alert smoothly
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Auto-hide success message after 10 seconds
        setTimeout(() => {
          successAlert.classList.remove('show');
        }, 10000);
      }
    });

    // Real-time error removal on input keyups/changes
    const inputFields = bookingForm.querySelectorAll('input, select, textarea');
    inputFields.forEach(input => {
      input.addEventListener('input', () => {
        if (input.parentElement.classList.contains('error')) {
          input.parentElement.classList.remove('error');
        }
      });
      input.addEventListener('change', () => {
        if (input.parentElement.classList.contains('error')) {
          input.parentElement.classList.remove('error');
        }
      });
    });
  }

  /* ==========================================================
     7. NEWSLETTER FORM VALIDATION
     ========================================================== */
  const newsletterForm = document.getElementById('newsletter-form');

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const emailInput = document.getElementById('newsletter-email');
      const messageElement = document.getElementById('newsletter-message');
      const emailValue = emailInput.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(emailValue)) {
        messageElement.style.color = '#EF4444'; // Red
        messageElement.textContent = "Please enter a valid email address.";
      } else {
        messageElement.style.color = '#FFC107'; // Accent Yellow
        messageElement.textContent = "Thank you! You have successfully subscribed to our newsletter.";
        newsletterForm.reset();

        setTimeout(() => {
          messageElement.textContent = "";
        }, 5000);
      }
    });
  }

  /* ==========================================================
     8. SCROLL TO TOP BUTTON
     ========================================================== */
  const scrollToTopBtn = document.getElementById('scroll-to-top');

  if (scrollToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        scrollToTopBtn.classList.add('show');
      } else {
        scrollToTopBtn.classList.remove('show');
      }
    });

    scrollToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================================
     9. PACKAGES CATEGORY FILTER SYSTEM
     ========================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const packageCards = document.querySelectorAll('.package-card');

  if (filterButtons.length > 0 && packageCards.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Toggle Active class in button list
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filterValue = button.getAttribute('data-filter');

        packageCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');

          if (filterValue === 'all' || cardCategory === filterValue) {
            card.classList.remove('hide');
            // Retrigger animation
            card.style.animation = 'none';
            card.offsetHeight; // trigger reflow
            card.style.animation = null;
          } else {
            card.classList.add('hide');
          }
        });
      });
    });
  }

  /* ==========================================================
     10. GALLERY LIGHTBOX POPUP SYSTEM
     ========================================================== */
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  
  let currentGalleryIndex = 0;
  const galleryData = [];

  // Populate local gallery details array
  galleryItems.forEach((item, index) => {
    const img = item.querySelector('img');
    const title = item.querySelector('h3') ? item.querySelector('h3').textContent : '';
    const category = item.querySelector('.category') ? item.querySelector('.category').textContent : '';
    
    galleryData.push({
      src: img.getAttribute('src'),
      alt: img.getAttribute('alt') || '',
      caption: `${title} (${category})`
    });

    item.addEventListener('click', () => {
      currentGalleryIndex = index;
      openLightbox();
    });
  });

  if (lightbox) {
    function openLightbox() {
      updateLightboxContent();
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop page scrolling
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      document.body.style.overflow = ''; // Restore page scrolling
    }

    function updateLightboxContent() {
      const data = galleryData[currentGalleryIndex];
      lightboxImg.setAttribute('src', data.src);
      lightboxImg.setAttribute('alt', data.alt);
      lightboxCaption.textContent = data.caption;
    }

    function navigateLightbox(dir) {
      currentGalleryIndex = (currentGalleryIndex + dir + galleryData.length) % galleryData.length;
      updateLightboxContent();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));

    // Close on clicking the dark background of the lightbox
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard navigation support
    document.addEventListener('keydown', (e) => {
      if (lightbox.classList.contains('active')) {
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
      }
    });
  }

  /* ==========================================================
     11. ANIMATED STATISTICS COUNTERS (Intersection Observer)
     ========================================================== */
  const statNumbers = document.querySelectorAll('.stat-number');

  if (statNumbers.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetValue = parseInt(target.getAttribute('data-target'), 10);
          let startValue = 0;
          const duration = 2000; // 2 seconds animation duration
          const increment = targetValue / (duration / 16); // ~60fps calculation

          function updateCounter() {
            startValue += increment;
            if (startValue < targetValue) {
              target.textContent = Math.ceil(startValue).toLocaleString() + (targetValue === 98 ? '%' : '+');
              requestAnimationFrame(updateCounter);
            } else {
              target.textContent = targetValue.toLocaleString() + (targetValue === 98 ? '%' : '+');
            }
          }

          updateCounter();
          observer.unobserve(target); // Stop observing once triggered
        }
      });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
      counterObserver.observe(stat);
    });
  }

  /* ==========================================================
     12. FADE-IN SCROLL ANIMATION
     ========================================================== */
  const fadeElements = document.querySelectorAll('.fade-in');

  if (fadeElements.length > 0) {
    const fadeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('appear');
          fadeObserver.unobserve(entry.target); // Stop observing once revealed
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px" // Trigger slightly before the element fully enters viewport
    });

    fadeElements.forEach(el => {
      fadeObserver.observe(el);
    });
  }

});
