(function () {
  // DOM elements
  const toggleBtn = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navLinks');
  const searchInput = document.getElementById('globalSearch');

  // Helper: Check if mobile viewport
  function isMobile() {
    return window.innerWidth <= 767;
  }

  // Toggle mobile menu (only when mobile)
  function toggleMobileMenu(e) {
    if (isMobile()) {
      // get current computed display
      const computedDisplay = window.getComputedStyle(navMenu).display;
      if (computedDisplay === 'none' || navMenu.style.display === 'none') {
        navMenu.style.display = 'flex';
      } else {
        navMenu.style.display = 'none';
      }
    } else {
      // ensure desktop menu visible without inline styles
      navMenu.style.display = '';
    }
  }

  // Close mobile menu when a link is clicked (professional UX)
  function closeMobileMenuOnLinkClick() {
    const navLinksItems = document.querySelectorAll('.nav-links li a');
    navLinksItems.forEach(link => {
      link.addEventListener('click', function () {
        if (isMobile()) {
          navMenu.style.display = 'none';
        }
      });
    });
  }

  // Reset inline styles on resize to avoid breaking desktop layout
  function handleResize() {
    if (!isMobile()) {
      // desktop: remove any inline display style so CSS flex takes over
      navMenu.style.display = '';
    } else {
      // On mobile, if menu was closed/has no explicit style, keep CSS default (none)
      // but if user had it open and resizes but stays mobile, preserve the state? 
      // Safer: keep whatever state, but if style is empty, set to none to match CSS default.
      if (!navMenu.style.display) {
        // default mobile hidden via CSS
        navMenu.style.display = '';
      }
      // if the menu was opened on mobile and screen resizes within mobile range, keep visible? 
      // It's fine, we don't force-close unintentionally.
    }
  }

  // Event listeners
  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleMobileMenu);
  }

  window.addEventListener('resize', function () {
    handleResize();
  });

  // Close menu on link click (mobile)
  closeMobileMenuOnLinkClick();

  // Search functionality: highlight cards that match query (professional feedback)
  if (searchInput) {
    searchInput.addEventListener('input', function (e) {
      const query = e.target.value.trim().toLowerCase();
      const allCards = document.querySelectorAll('.card');

      if (query === "") {
        // Reset all cards to normal
        allCards.forEach(card => {
          card.style.opacity = "1";
          card.style.boxShadow = "";
          card.style.border = "1px solid #edf2f7";
          card.style.transition = "all 0.2s";
        });
        return;
      }

      // Filter cards based on text content (title + description)
      allCards.forEach(card => {
        const cardText = card.innerText.toLowerCase();
        if (cardText.includes(query)) {
          card.style.opacity = "1";
          card.style.boxShadow = "0 12px 24px -10px rgba(0, 114, 176, 0.12)";
          card.style.border = "1px solid #cbdde9";
        } else {
          card.style.opacity = "0.45";
          card.style.boxShadow = "none";
          card.style.border = "1px solid #edf2f7";
        }
      });
    });

    // Reset styles when input is cleared and blurred
    searchInput.addEventListener('blur', function () {
      if (searchInput.value.trim() === "") {
        const allCards = document.querySelectorAll('.card');
        allCards.forEach(card => {
          card.style.opacity = "1";
          card.style.boxShadow = "";
          card.style.border = "1px solid #edf2f7";
        });
      }
    });
  }

  // Ensure that on load, the desktop has correct display (no inline conflicts)
  if (!isMobile()) {
    navMenu.style.display = '';
  } else {
    // On mobile start with menu hidden (CSS default)
    if (navMenu.style.display !== 'flex') {
      navMenu.style.display = '';
    }
  }

  // Add slight improvement: remove any leftover inline style on orientation change
  window.addEventListener('orientationchange', function () {
    setTimeout(() => {
      if (!isMobile()) {
        navMenu.style.display = '';
      }
    }, 10);
  });

  // Smooth scroll for anchor links if any (future)
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId !== "#" && targetId !== "" && targetId !== "#") {
        const targetElem = document.querySelector(targetId);
        if (targetElem) {
          e.preventDefault();
          targetElem.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });
})();