/**
 * Zenith Career Institute - Interactive Script (Phase 1)
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Sticky Header Animation & Shadow ---
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // --- 2. Mobile Menu Toggle ---
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      nav.classList.toggle('active');
      // Toggle icon
      const icon = hamburger.querySelector('i');
      if (icon) {
        if (nav.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });

    // Close menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('active');
        const icon = hamburger.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }

  // --- 3. Scroll Fade-in Up Animation ---
  const fadeUpElements = document.querySelectorAll('.fade-in-up');
  const observerOptions = {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const fadeObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, observerOptions);

  fadeUpElements.forEach(element => {
    fadeObserver.observe(element);
  });

  // --- 4. Animated Counting-Up Stats/Results ---
  const counterElements = document.querySelectorAll('.count-number');
  
  const countUp = (element) => {
    const target = parseInt(element.getAttribute('data-target'), 10);
    const suffix = element.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds animation duration
    const stepTime = 15; // Ms per tick
    const totalSteps = Math.ceil(duration / stepTime);
    let stepCount = 0;

    const timer = setInterval(() => {
      stepCount++;
      const progress = stepCount / totalSteps;
      // Easing function: easeOutQuad
      const easedProgress = progress * (2 - progress);
      const currentValue = Math.floor(easedProgress * target);

      element.textContent = currentValue + suffix;

      if (stepCount >= totalSteps) {
        element.textContent = target + suffix;
        clearInterval(timer);
      }
    }, stepTime);
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, { threshold: 0.5 });

  counterElements.forEach(counter => {
    counterObserver.observe(counter);
  });

  // --- 5. FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Collapse all other items first for a clean experience
        faqItems.forEach(otherItem => {
          otherItem.classList.remove('active');
        });

        // Toggle active status
        if (!isActive) {
          item.classList.add('active');
        }
      });
    }
  });

  // --- 6. Testimonial Carousel ---
  const testimonialTrack = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const nextBtn = document.querySelector('.carousel-btn.next');
  const prevBtn = document.querySelector('.carousel-btn.prev');
  const dotsContainer = document.querySelector('.carousel-dots');

  if (testimonialTrack && slides.length > 0) {
    let currentSlide = 0;

    // Create dot indicators
    slides.forEach((_, index) => {
      const dot = document.createElement('div');
      dot.className = `carousel-dot ${index === 0 ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        goToSlide(index);
      });
      dotsContainer.appendChild(dot);
    });

    const dots = document.querySelectorAll('.carousel-dot');

    const updateSlider = () => {
      testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      dots.forEach((dot, index) => {
        dot.className = `carousel-dot ${index === currentSlide ? 'active' : ''}`;
      });
    };

    const goToSlide = (index) => {
      currentSlide = index;
      updateSlider();
    };

    const nextSlide = () => {
      currentSlide = (currentSlide + 1) % slides.length;
      updateSlider();
    };

    const prevSlide = () => {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      updateSlider();
    };

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-advance slide every 6 seconds
    let autoPlay = setInterval(nextSlide, 6000);

    // Pause autoplay on mouse hover over the slider
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
      carouselContainer.addEventListener('mouseenter', () => clearInterval(autoPlay));
      carouselContainer.addEventListener('mouseleave', () => {
        clearInterval(autoPlay);
        autoPlay = setInterval(nextSlide, 6000);
      });
    }
  }

  // --- 7. Brochure Lead-Capture Modal ---
  const brochureBtn = document.getElementById('open-brochure-btn');
  const scholarshipBtn = document.getElementById('apply-scholarship-btn');
  const footerBrochureLink = document.getElementById('footer-brochure-link');
  const modalOverlay = document.getElementById('brochure-modal-overlay');
  const modalClose = document.getElementById('modal-close-btn');
  const brochureForm = document.getElementById('brochure-capture-form');
  const brochureModalBody = document.getElementById('brochure-modal-body');

  const openBrochureModal = (e) => {
    if (e) e.preventDefault();
    if (modalOverlay) {
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop page scrolling background
    }
  };

  const closeBrochureModal = () => {
    if (modalOverlay) {
      modalOverlay.classList.remove('active');
      document.body.style.overflow = 'auto'; // Restore scroll
      // Reset form view in case they submitted
      setTimeout(() => {
        if (brochureForm && brochureModalBody) {
          brochureForm.reset();
          brochureModalBody.innerHTML = originalModalBodyContent;
          // Re-attach listener
          const newForm = document.getElementById('brochure-capture-form');
          if (newForm) newForm.addEventListener('submit', handleBrochureSubmit);
        }
      }, 300);
    }
  };

  if (brochureBtn) brochureBtn.addEventListener('click', openBrochureModal);
  if (scholarshipBtn) scholarshipBtn.addEventListener('click', openBrochureModal);
  if (footerBrochureLink) footerBrochureLink.addEventListener('click', openBrochureModal);
  if (modalClose) modalClose.addEventListener('click', closeBrochureModal);

  // Close modal when clicking outside content area
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeBrochureModal();
      }
    });
  }

  // Capture original modal HTML to restore on reset
  let originalModalBodyContent = '';
  if (brochureModalBody) {
    originalModalBodyContent = brochureModalBody.innerHTML;
  }

  const handleBrochureSubmit = (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('modal-name');
    const phoneInput = document.getElementById('modal-phone');
    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';

    if (!name || !phone) {
      alert('Please fill out all required fields.');
      return;
    }

    const text = `*Brochure/Syllabus Request - Zenith Career Institute*\n` +
                 `-----------------------------------------\n` +
                 `👤 *Name:* ${name}\n` +
                 `📞 *WhatsApp/Phone:* ${phone}\n` +
                 `-----------------------------------------\n` +
                 `Hello, I would like to download the course brochure and syllabus details.`;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=918329931123&text=${encodeURIComponent(text)}`;

    // High fidelity confirmation screen inside modal
    if (brochureModalBody) {
      brochureModalBody.innerHTML = `
        <div class="download-success">
          <i class="fa-solid fa-circle-check"></i>
          <h3>Thank you, ${name}!</h3>
          <p style="color: var(--text-muted); margin: 1rem 0 1.5rem 0;">Your brochure/syllabus packet is preparing. Click below to download your copies directly, or click the WhatsApp button to chat directly with us:</p>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            <a href="https://placehold.co/file" class="btn btn-accent" download style="width: 100%;">
              <i class="fa-solid fa-file-pdf"></i> Download Syllabus & Brochure (PDF)
            </a>
            <a href="${whatsappUrl}" target="_blank" class="btn btn-accent" style="width: 100%; background-color: #25D366; border-color: #25D366; display: flex; align-items: center; justify-content: center; gap: 0.5rem; color: white;">
              <i class="fa-brands fa-whatsapp" style="font-size: 1.25rem;"></i> Connect on WhatsApp
            </a>
            <button class="btn btn-outline-accent" onclick="document.getElementById('brochure-modal-overlay').classList.remove('active'); document.body.style.overflow='auto';" style="width: 100%;">
              Back to Website
            </button>
          </div>
          <p style="font-size: 0.75rem; color: var(--text-light); margin-top: 1rem;">
            Note: We are redirecting you to WhatsApp at +91 83299 31123 to share details directly.
          </p>
        </div>
      `;
    }

    // Auto-redirect to WhatsApp
    setTimeout(() => {
      window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
    }, 1500);
  };

  if (brochureForm) {
    brochureForm.addEventListener('submit', handleBrochureSubmit);
  }

  // --- 8. Contact & Admission Enquiry Form Validation ---
  const enquiryForm = document.getElementById('admission-enquiry-form');
  const alertSuccess = document.getElementById('alert-success');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const name = document.getElementById('form-name').value.trim();
      const phone = document.getElementById('form-phone').value.trim();
      const course = document.getElementById('form-course').value;
      const batch = document.querySelector('input[name="preferred-batch"]:checked')?.value;
      const message = document.getElementById('form-message').value.trim();

      if (!name || !phone || !course || !batch) {
        alert('Please complete all required fields (*)');
        return;
      }

      const text = `*New Admission Enquiry - Zenith Career Institute*\n` +
                   `-----------------------------------------\n` +
                   `👤 *Name:* ${name}\n` +
                   `📞 *WhatsApp/Phone:* ${phone}\n` +
                   `📚 *Course:* ${course}\n` +
                   `🏫 *Preferred Batch:* ${batch}\n` +
                   `📝 *Message:* ${message || "None"}\n` +
                   `-----------------------------------------\n` +
                   `Hello, I would like to book a free demo and counseling session.`;
      const whatsappUrl = `https://api.whatsapp.com/send?phone=918329931123&text=${encodeURIComponent(text)}`;

      // Hide form contents, show rich success alert and redirect
      if (alertSuccess) {
        alertSuccess.innerHTML = `
          <i class="fa-solid fa-circle-check" style="font-size: 1.25rem; color: #25D366;"></i>
          <div>
            <strong>Enquiry Received Successfully!</strong><br>
            Hi <strong>${name}</strong>, thank you for choosing Zenith Career Institute.<br>
            We are redirecting you to our admissions support on WhatsApp (<strong>+91 83299 31123</strong>) to instantly book your Free Demo Class for <strong>${course}</strong> (${batch} Batch).<br>
            <span style="font-size: 0.8rem; opacity: 0.8; display: block; margin-top: 0.5rem;">If redirection doesn't start, <a href="${whatsappUrl}" target="_blank" style="color: var(--accent); text-decoration: underline;">click here to connect on WhatsApp</a></span>
          </div>
        `;
        alertSuccess.style.display = 'flex';
        
        // Reset the form
        enquiryForm.reset();

        // Smooth scroll to success message
        alertSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

        // Auto-redirect after 2 seconds so they read the info
        setTimeout(() => {
          window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
        }, 2000);
      } else {
        // Fallback immediate redirect
        window.open(whatsappUrl, '_blank') || (window.location.href = whatsappUrl);
      }
    });
  }
});
