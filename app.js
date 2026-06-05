document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     SHRINKING HEADER (PERFORMANCE-OPTIMIZED JS FALLBACK)
     ========================================================================== */
  const header = document.getElementById('main-header');
  const initialHeight = 110;
  const finalHeight = 70;
  const scrollDistance = 150;
  let ticking = false;

  function updateHeader() {
    const scrollY = window.scrollY;
    // Calculate the percentage of scroll completed up to 150px
    const scrollPercent = Math.min(1, scrollY / scrollDistance);
    
    // Linearly interpolate the header height
    const newHeight = initialHeight - (initialHeight - finalHeight) * scrollPercent;
    header.style.height = `${newHeight}px`;

    // Toggle background blending class
    if (scrollY > 50) {
      header.classList.add('scrolled-fallback');
    } else {
      header.classList.remove('scrolled-fallback');
    }
    ticking = false;
  }

  // Check feature support for native CSS scroll timeline
  const supportsScrollTimeline = CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');
  
  if (!supportsScrollTimeline && header) {
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });

    // Initial check in case page was reloaded already scrolled
    updateHeader();
  }

  /* ==========================================================================
     INTERSECTION OBSERVER FOR SCROLL REVEALS (FALLBACK)
     ========================================================================== */
  const revealElements = document.querySelectorAll('.scroll-reveal');
  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry 5% cover 30%)');

  if (!supportsViewTimeline && revealElements.length > 0) {
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px 0px -10% 0px', // trigger slightly before entering viewport
      threshold: 0.1 // 10% of element visible
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once animated, we don't need to observe it again
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  }

  /* ==========================================================================
     MENU TAB SWITCHING
     ========================================================================== */
  const menuTabs = document.querySelectorAll('.menu-tab-btn');
  const menuGrids = document.querySelectorAll('.menu-grid');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.dataset.tab;
      
      // Update active state of buttons
      menuTabs.forEach(btn => btn.classList.remove('active'));
      tab.classList.add('active');

      // Hide all menu grids with a small fade out transition
      menuGrids.forEach(grid => {
        grid.classList.remove('active');
      });

      // Show the selected grid
      const targetGrid = document.getElementById(`menu-${targetTab}`);
      if (targetGrid) {
        targetGrid.classList.add('active');
      }
    });
  });

  /* ==========================================================================
     BOOKING & RESERVATION FORM HANDLING
     ========================================================================== */
  const dateInput = document.getElementById('form-date');
  if (dateInput) {
    // Restrict date picker to current day onwards (no booking in the past)
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  const bookingForm = document.getElementById('booking-form');
  const bookingSuccessMsg = document.getElementById('booking-success-msg');

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Check validation states before submission
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }

      // Collect data
      const formData = {
        name: document.getElementById('form-name').value,
        phone: document.getElementById('form-phone').value,
        guests: document.getElementById('form-guests').value,
        date: document.getElementById('form-date').value,
        type: document.getElementById('form-type').value,
        notes: document.getElementById('form-message').value
      };

      // Mock API call to simulate booking delay
      const submitBtn = document.getElementById('form-submit-btn');
      const originalBtnText = submitBtn.textContent;
      
      submitBtn.textContent = 'Reserving your spot...';
      submitBtn.disabled = true;

      // Simulate network response
      setTimeout(() => {
        // Log raw details for simulation verification
        console.log('Reservation Submitted Successfully:', formData);
        
        // Hide form fields
        bookingForm.style.display = 'none';
        
        // Display animated success feedback
        if (bookingSuccessMsg) {
          bookingSuccessMsg.style.display = 'block';
          bookingSuccessMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 1200);
    });
  }
});
