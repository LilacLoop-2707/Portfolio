/**
 * =======================================================================
 * PROFESSIONAL PERSONAL PORTFOLIO — JAVASCRIPT
 * Vanilla JS: Theme Toggle, Spotlight Cursor, Canvas Geometry,
 * Scroll Progress, Section Reveals & Contact Dispatcher
 * =======================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initScrollProgress();
  initBackToTop();
  initMobileNavigation();
  initScrollReveals();
  initSpotlightCursor();
  initAbstractHeroCanvas();
  initContactForm();
});

/* --- 1. Dark / Light Theme Toggle (Dark Mode Default) --- */
function initThemeToggle() {
  const themeToggleBtn = document.getElementById('theme-toggle-btn');
  if (!themeToggleBtn) return;

  const currentTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', currentTheme);
  updateThemeIcon(themeToggleBtn, currentTheme);

  themeToggleBtn.addEventListener('click', () => {
    const activeTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('portfolio-theme', newTheme);
    updateThemeIcon(themeToggleBtn, newTheme);
  });
}

function updateThemeIcon(btn, theme) {
  if (theme === 'light') {
    // Moon icon for switching back to dark
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>
    `;
    btn.setAttribute('aria-label', 'Switch to dark theme');
  } else {
    // Sun icon for switching to light
    btn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
    `;
    btn.setAttribute('aria-label', 'Switch to light theme');
  }
}

/* --- 2. Scroll Progress Indicator & Navbar Scroll State --- */
function initScrollProgress() {
  const progressBar = document.getElementById('scroll-progress');
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }

    if (navbar) {
      if (scrollTop > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
  }, { passive: true });
}

/* --- 3. Back to Top Button --- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --- 4. Responsive Mobile Navigation Drawer --- */
function initMobileNavigation() {
  const toggleBtn = document.querySelector('.mobile-nav-toggle');
  const drawer = document.querySelector('.mobile-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = drawer.classList.contains('open');
    if (isOpen) {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      drawer.classList.add('open');
      toggleBtn.classList.add('active');
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  });

  // Close when clicking any nav link inside drawer
  drawer.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      drawer.classList.remove('open');
      toggleBtn.classList.remove('active');
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });
}

/* --- 5. Scroll Reveals (Intersection Observer) --- */
function initScrollReveals() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.reveal-on-scroll').forEach(el => el.classList.add('revealed'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
  });
}

/* --- 6. Interactive Spotlight Cursor (Desktop) --- */
function initSpotlightCursor() {
  const spotlight = document.getElementById('cursor-spotlight');
  if (!spotlight || window.matchMedia('(hover: none)').matches) return;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let currentX = mouseX;
  let currentY = mouseY;
  let isMoving = false;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    if (!isMoving) {
      isMoving = true;
      requestAnimationFrame(updateCursor);
    }
  }, { passive: true });

  function updateCursor() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;
    spotlight.style.transform = `translate(${currentX}px, ${currentY}px)`;

    const diff = Math.abs(mouseX - currentX) + Math.abs(mouseY - currentY);
    if (diff > 0.1) {
      requestAnimationFrame(updateCursor);
    } else {
      isMoving = false;
    }
  }
}

/* --- 7. Abstract Floating Geometric Visual (Canvas) --- */
function initAbstractHeroCanvas() {
  const canvas = document.getElementById('hero-visual-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;
  let width, height;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    width = rect.width;
    height = rect.height;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // 3D Icosahedron Vertices
  const phi = (1 + Math.sqrt(5)) / 2; // Golden ratio
  const rawVertices = [
    [-1,  phi, 0], [ 1,  phi, 0], [-1, -phi, 0], [ 1, -phi, 0],
    [ 0, -1,  phi], [ 0,  1,  phi], [ 0, -1, -phi], [ 0,  1, -phi],
    [ phi, 0, -1], [ phi, 0,  1], [-phi, 0, -1], [-phi, 0,  1]
  ];

  // Normalize vertices
  const scale = 110;
  const vertices = rawVertices.map(v => {
    const len = Math.sqrt(v[0]*v[0] + v[1]*v[1] + v[2]*v[2]);
    return [v[0] / len * scale, v[1] / len * scale, v[2] / len * scale];
  });

  // Unique edges of icosahedron
  const edges = [];
  for (let i = 0; i < vertices.length; i++) {
    for (let j = i + 1; j < vertices.length; j++) {
      const d2 = Math.pow(vertices[i][0] - vertices[j][0], 2) +
                 Math.pow(vertices[i][1] - vertices[j][1], 2) +
                 Math.pow(vertices[i][2] - vertices[j][2], 2);
      // Distance between adjacent vertices in normalized icosahedron ~ 1.05 * scale
      if (d2 < Math.pow(scale * 1.15, 2)) {
        edges.push([i, j]);
      }
    }
  }

  let angleX = 0.2;
  let angleY = 0.4;
  let mouseTiltX = 0;
  let mouseTiltY = 0;

  window.addEventListener('mousemove', (e) => {
    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;
    mouseTiltX = (e.clientX - centerX) * 0.0003;
    mouseTiltY = (e.clientY - centerY) * 0.0003;
  }, { passive: true });

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function render() {
    ctx.clearRect(0, 0, width, height);

    if (!prefersReducedMotion) {
      angleX += 0.0035 + mouseTiltY * 0.1;
      angleY += 0.005 + mouseTiltX * 0.1;
    }

    const cx = width / 2;
    const cy = height / 2;

    // Rotation matrices
    const cosX = Math.cos(angleX);
    const sinX = Math.sin(angleX);
    const cosY = Math.cos(angleY);
    const sinY = Math.sin(angleY);

    const projected = vertices.map(v => {
      // Rotate Y
      let x1 = v[0] * cosY - v[2] * sinY;
      let y1 = v[1];
      let z1 = v[0] * sinY + v[2] * cosY;

      // Rotate X
      let x2 = x1;
      let y2 = y1 * cosX - z1 * sinX;
      let z2 = y1 * sinX + z1 * cosX;

      // Perspective projection
      const fov = 350;
      const pScale = fov / (fov + z2);
      return {
        x: cx + x2 * pScale,
        y: cy + y2 * pScale,
        z: z2,
        scale: pScale
      };
    });

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const champagneColor = isLight ? 'rgba(164, 131, 72, ' : 'rgba(214, 189, 145, ';
    const burgundyColor = isLight ? 'rgba(102, 37, 59, ' : 'rgba(104, 44, 64, ';

    // Draw Ambient Depth Glow at Core
    const coreGrad = ctx.createRadialGradient(cx, cy, 10, cx, cy, scale * 1.2);
    coreGrad.addColorStop(0, burgundyColor + '0.45)');
    coreGrad.addColorStop(0.6, burgundyColor + '0.1)');
    coreGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, scale * 1.2, 0, Math.PI * 2);
    ctx.fill();

    // Draw Edges
    edges.forEach(edge => {
      const p1 = projected[edge[0]];
      const p2 = projected[edge[1]];
      const avgZ = (p1.z + p2.z) / 2;
      const alpha = Math.max(0.12, Math.min(0.75, (avgZ + scale) / (2 * scale)));

      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.strokeStyle = champagneColor + alpha + ')';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    });

    // Draw Vertices (Champagne Glowing Nodes)
    projected.forEach(p => {
      const alpha = Math.max(0.25, Math.min(0.9, (p.z + scale) / (2 * scale)));
      const radius = 3 * p.scale;

      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = champagneColor + alpha + ')';
      ctx.fill();

      // Delicate halo on foreground points
      if (p.z > 0) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = champagneColor + (alpha * 0.25) + ')';
        ctx.fill();
      }
    });

    animationFrameId = requestAnimationFrame(render);
  }

  render();
}

/* --- 8. Contact Form Handling & Genuine Dispatch --- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const alertBox = document.getElementById('form-status-alert');
  if (!form || !alertBox) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.elements['name']?.value.trim();
    const email = form.elements['email']?.value.trim();
    const subject = form.elements['subject']?.value.trim() || 'Portfolio Inquiry';
    const message = form.elements['message']?.value.trim();

    // Validate
    if (!name || !email || !message) {
      showAlert(alertBox, 'Please complete all required fields.', 'error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showAlert(alertBox, 'Please enter a valid email address.', 'error');
      return;
    }

    if (message.length < 10) {
      showAlert(alertBox, 'Message should be at least 10 characters.', 'error');
      return;
    }

    // Recipient email from config / data attribute
    const recipient = form.getAttribute('data-recipient') || 'nehal.vyas.ju@gmail.com';
    const encodedSubject = encodeURIComponent(`[Portfolio] ${subject} - from ${name}`);
    const encodedBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;

    // Genuine feedback: provide direct mailto action + copy text option
    showAlert(alertBox, `
      <strong>Message Prepared!</strong><br>
      Opening your default email client to send to <code>${recipient}</code>.<br>
      <div style="margin-top: 0.75rem; display: flex; gap: 0.75rem; flex-wrap: wrap;">
        <a href="${mailtoUrl}" class="btn-primary" style="padding: 0.5rem 1rem; font-size: 0.76rem;">Open Email Client</a>
        <button type="button" id="copy-message-btn" class="btn-secondary" style="padding: 0.5rem 1rem; font-size: 0.76rem;">Copy Text to Clipboard</button>
      </div>
    `, 'success');

    const copyBtn = document.getElementById('copy-message-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const fullContent = `To: ${recipient}\nSubject: ${subject}\nFrom: ${name} (${email})\n\n${message}`;
        navigator.clipboard.writeText(fullContent).then(() => {
          copyBtn.textContent = '✓ Copied to Clipboard';
          setTimeout(() => { copyBtn.textContent = 'Copy Text to Clipboard'; }, 2500);
        });
      });
    }

    // Launch mailto
    setTimeout(() => {
      window.location.href = mailtoUrl;
    }, 400);

    form.reset();
  });
}

function showAlert(box, html, type) {
  box.innerHTML = html;
  box.className = `form-status-alert ${type}`;
  box.style.display = 'block';
}
