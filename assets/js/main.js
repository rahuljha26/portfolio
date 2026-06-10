document.addEventListener("DOMContentLoaded", () => {
  // Initialize Layout and Theme
  injectHeader();
  injectFooter();
  initTheme();
  initMobileMenu();
  highlightActiveLink();
  animateOnScroll();
});

/* ──────────────────────────────────────────────────────────────────────────
   1. LAYOUT INJECTION (HEADER & FOOTER)
   ────────────────────────────────────────────────────────────────────────── */

function injectHeader() {
  const header = document.createElement("header");
  header.className = "site-header";
  header.id = "site-header";

  // Check which page is active based on body data-page attribute
  const activePage = document.body.dataset.page || "home";

  header.innerHTML = `
    <div class="container nav-container">
      <a href="index.html" class="logo-text">RAHUL<span>JHA</span></a>
      
      <nav class="main-nav">
        <ul class="nav-links">
          <li><a href="index.html" class="nav-link ${activePage === "home" ? "active" : ""}">Home</a></li>
          <li><a href="about.html" class="nav-link ${activePage === "about" ? "active" : ""}">About</a></li>
          <li><a href="experience.html" class="nav-link ${activePage === "experience" ? "active" : ""}">Experience</a></li>
          <li><a href="skills.html" class="nav-link ${activePage === "skills" ? "active" : ""}">Skills</a></li>
          <li><a href="projects.html" class="nav-link ${activePage === "projects" ? "active" : ""}">Projects</a></li>
          <li><a href="certifications.html" class="nav-link ${activePage === "certifications" ? "active" : ""}">Certifications</a></li>
          <li><a href="services.html" class="nav-link ${activePage === "services" ? "active" : ""}">Services</a></li>
          <li><a href="blog.html" class="nav-link ${activePage === "blog" ? "active" : ""}">Blog</a></li>
          <li><a href="contact.html" class="nav-link ${activePage === "contact" ? "active" : ""}">Contact</a></li>
        </ul>
        
        <button class="theme-toggle" id="theme-btn" aria-label="Toggle theme">
          <!-- Moon icon -->
          <svg class="icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
          <!-- Sun icon -->
          <svg class="icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none;">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        </button>
        
        <a href="resume.html" class="btn btn-primary" style="padding: 8px 16px; font-size: 13px; border-radius: 8px;">Resume</a>
      </nav>

      <div style="display: flex; gap: 12px; align-items: center;">
        <button class="theme-toggle mobile-only-toggle" id="theme-btn-mobile" aria-label="Toggle theme" style="display:none;">
          <svg class="icon-moon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
          <svg class="icon-sun" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:none;">
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        </button>
        <button class="mobile-menu-toggle" id="mobile-toggle" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>
  `;

  document.body.insertBefore(header, document.body.firstChild);

  // Inject Mobile Drawer elements
  const overlay = document.createElement("div");
  overlay.className = "mobile-drawer-overlay";
  overlay.id = "drawer-overlay";
  document.body.appendChild(overlay);

  const drawer = document.createElement("div");
  drawer.className = "mobile-drawer";
  drawer.id = "mobile-drawer";
  drawer.innerHTML = `
    <button class="mobile-drawer-close" id="drawer-close">&times;</button>
    <div style="font-family: 'Outfit', sans-serif; font-size: 24px; font-weight: 800; color: var(--accent); margin-bottom: 24px;">RAHUL JHA</div>
    <ul class="mobile-nav-links">
      <li><a href="index.html" class="mobile-nav-link ${activePage === "home" ? "active" : ""}">Home</a></li>
      <li><a href="about.html" class="mobile-nav-link ${activePage === "about" ? "active" : ""}">About Me</a></li>
      <li><a href="experience.html" class="mobile-nav-link ${activePage === "experience" ? "active" : ""}">Experience</a></li>
      <li><a href="skills.html" class="mobile-nav-link ${activePage === "skills" ? "active" : ""}">Skills</a></li>
      <li><a href="projects.html" class="mobile-nav-link ${activePage === "projects" ? "active" : ""}">Projects</a></li>
      <li><a href="certifications.html" class="mobile-nav-link ${activePage === "certifications" ? "active" : ""}">Certifications</a></li>
      <li><a href="services.html" class="mobile-nav-link ${activePage === "services" ? "active" : ""}">Services</a></li>
      <li><a href="blog.html" class="mobile-nav-link ${activePage === "blog" ? "active" : ""}">Blog</a></li>
      <li><a href="contact.html" class="mobile-nav-link ${activePage === "contact" ? "active" : ""}">Contact</a></li>
      <li><a href="resume.html" class="mobile-nav-link ${activePage === "resume" ? "active" : ""}">Resume / CV</a></li>
    </ul>
  `;
  document.body.appendChild(drawer);

  // Show theme toggle on mobile too
  const toggleMobile = header.querySelector("#theme-btn-mobile");
  if (toggleMobile && window.innerWidth <= 768) {
    toggleMobile.style.display = "flex";
  }

  // Header scroll class
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

function injectFooter() {
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-content">
      <div>
        <p>&copy; 2026 <strong>Rahul Jha</strong>. Built for a better India 🇮🇳</p>
        <p style="font-size: 12px; color: var(--text-muted); margin-top: 4px;">BCA Student & Python Developer | Virar, Maharashtra</p>
      </div>
      <div class="footer-socials">
        <a href="https://github.com/rahuljha26" target="_blank" class="footer-social-link" aria-label="GitHub">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
          </svg>
        </a>
        <a href="https://linkedin.com/in/rahul-jha-21a94532a" target="_blank" class="footer-social-link" aria-label="LinkedIn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
            <rect x="2" y="9" width="4" height="12"></rect>
            <circle cx="4" cy="4" r="2"></circle>
          </svg>
        </a>
        <a href="mailto:Jharahul8481@gmail.com" class="footer-social-link" aria-label="Email">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
            <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
        </a>
      </div>
    </div>
  `;
  document.body.appendChild(footer);
}

/* ──────────────────────────────────────────────────────────────────────────
   2. THEME SWITCHING (DARK / LIGHT)
   ────────────────────────────────────────────────────────────────────────── */

function initTheme() {
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcons(savedTheme);

  const toggleBtn = document.getElementById("theme-btn");
  const toggleBtnMobile = document.getElementById("theme-btn-mobile");

  const handleToggle = () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    updateThemeIcons(newTheme);
  };

  if (toggleBtn) toggleBtn.addEventListener("click", handleToggle);
  if (toggleBtnMobile) toggleBtnMobile.addEventListener("click", handleToggle);
}

function updateThemeIcons(theme) {
  const sunIcons = document.querySelectorAll(".icon-sun");
  const moonIcons = document.querySelectorAll(".icon-moon");

  if (theme === "light") {
    sunIcons.forEach(icon => icon.style.display = "block");
    moonIcons.forEach(icon => icon.style.display = "none");
  } else {
    sunIcons.forEach(icon => icon.style.display = "none");
    moonIcons.forEach(icon => icon.style.display = "block");
  }
}

/* ──────────────────────────────────────────────────────────────────────────
   3. MOBILE DRAWER NAVIGATION
   ────────────────────────────────────────────────────────────────────────── */

function initMobileMenu() {
  const toggle = document.getElementById("mobile-toggle");
  const close = document.getElementById("drawer-close");
  const drawer = document.getElementById("mobile-drawer");
  const overlay = document.getElementById("drawer-overlay");

  if (!toggle || !drawer || !overlay) return;

  const openDrawer = () => {
    drawer.classList.add("open");
    overlay.classList.add("open");
    document.body.style.overflow = "hidden"; // Prevent back scroll
  };

  const closeDrawer = () => {
    drawer.classList.remove("open");
    overlay.classList.remove("open");
    document.body.style.overflow = "";
  };

  toggle.addEventListener("click", openDrawer);
  if (close) close.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);

  // Close drawer if user clicks a nav link
  const drawerLinks = drawer.querySelectorAll(".mobile-nav-link");
  drawerLinks.forEach(link => {
    link.addEventListener("click", closeDrawer);
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   4. ACTIVE NAV LINK FALLBACK HIGHLIGHT
   ────────────────────────────────────────────────────────────────────────── */
function highlightActiveLink() {
  const pathname = window.location.pathname;
  const filename = pathname.substring(pathname.lastIndexOf('/') + 1) || "index.html";

  const links = document.querySelectorAll(".nav-link, .mobile-nav-link");
  links.forEach(link => {
    const href = link.getAttribute("href");
    if (href === filename) {
      link.classList.add("active");
    } else {
      // Keep dataset active checked
    }
  });
}

/* ──────────────────────────────────────────────────────────────────────────
   5. DYNAMIC INTERSECTION OBSERVER FOR ON-SCROLL ANIMATIONS
   ────────────────────────────────────────────────────────────────────────── */
function animateOnScroll() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });

  document.querySelectorAll("section, .glass-card, .timeline-item, .project-card").forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
    observer.observe(el);
  });
}
