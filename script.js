/* ══════════════════════════════════════
   KELLY RIVA — PORTFOLIO JAVASCRIPT
══════════════════════════════════════ */

'use strict';

/* ── CUSTOM CURSOR ── */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  // Scale on interactive elements
  document.querySelectorAll('a, button, .project-card, .filter-btn, .soft-tag').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform   = 'translate(-50%, -50%) scale(2)';
      follower.style.transform = 'translate(-50%, -50%) scale(1.5)';
      follower.style.borderColor = 'transparent';
      cursor.style.background  = 'var(--navy)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform   = 'translate(-50%, -50%) scale(1)';
      follower.style.transform = 'translate(-50%, -50%) scale(1)';
      follower.style.borderColor = 'var(--pink)';
      cursor.style.background  = 'var(--pink)';
    });
  });
})();


/* ── STICKY NAV ── */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });
})();


/* ── HAMBURGER MENU ── */
(function initHamburger() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!hamburger || !nav) return;

  hamburger.addEventListener('click', () => {
    nav.classList.toggle('mobile-open');
  });

  // Close on nav link click
  nav.querySelectorAll('.nav__links a').forEach(link => {
    link.addEventListener('click', () => nav.classList.remove('mobile-open'));
  });
})();


/* ── SCROLL REVEAL ── */
(function initReveal() {
  const targets = document.querySelectorAll(
    '.about__grid, .project-card, .edu-item, .software-item, .soft-tag, .contact__grid, .contact__sub'
  );

  targets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 80 * (Array.from(entry.target.parentNode.children).indexOf(entry.target)));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => observer.observe(el));
})();


/* ── PHOTO UPLOAD (Hero) ── */
(function initPhotoUpload() {
  const input     = document.getElementById('photoUpload');
  const container = document.getElementById('heroPhoto');
  if (!input || !container) return;

  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      container.innerHTML = `<img src="${ev.target.result}" alt="Kelly Riva" style="width:100%;height:100%;object-fit:cover;" />`;
      // Mirror to about section
      const aboutFrame = document.querySelector('.about__photo-placeholder');
      if (aboutFrame) {
        aboutFrame.innerHTML = `<img src="${ev.target.result}" alt="Kelly Riva" style="width:100%;height:100%;object-fit:cover;" />`;
      }
    };
    reader.readAsDataURL(file);
  });
})();


/* ── PROJECT FILTER ── */
(function initFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards      = document.querySelectorAll('.project-card');
  if (!filterBtns.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
        if (match) {
          card.style.animation = 'none';
          card.offsetHeight; // reflow
          card.style.animation = 'fadeInUp 0.5s ease both';
        }
      });
    });
  });
})();


/* ── ADD PROJECT MODAL ── */
(function initModal() {
  const btn     = document.getElementById('addProjectBtn');
  const overlay = document.getElementById('modalOverlay');
  const close   = document.getElementById('modalClose');
  const saveBtn = document.getElementById('saveProject');
  const grid    = document.getElementById('projectsGrid');
  if (!btn || !overlay) return;

  btn.addEventListener('click', () => overlay.classList.add('open'));
  close.addEventListener('click', () => overlay.classList.remove('open'));
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });

  saveBtn.addEventListener('click', () => {
    const title    = document.getElementById('pTitle').value.trim();
    const category = document.getElementById('pCategory').value;
    const desc     = document.getElementById('pDesc').value.trim();
    const year     = document.getElementById('pYear').value.trim() || '2025';

    if (!title) { alert('Please enter a project title.'); return; }

    const colorMap = {
      branding:     '#1a2057, #f0427a',
      ui:           '#f0427a, #fce4ed',
      illustration: '#0e1235, #f0427a',
      print:        '#fce4ed, #f0427a'
    };

    const card = document.createElement('div');
    card.className = 'project-card';
    card.dataset.category = category;
    card.innerHTML = `
      <div class="project-card__img" style="background: linear-gradient(135deg, ${colorMap[category] || '#1a2057, #f0427a'})">
        <div class="project-card__overlay">
          <span class="project-card__tag">${category.charAt(0).toUpperCase() + category.slice(1)}</span>
          <h3>${title}</h3>
          <p>${desc || 'A creative project.'}</p>
          <a href="#" class="project-link">View Project →</a>
        </div>
      </div>
      <div class="project-card__info">
        <h3>${title}</h3>
        <span>${year}</span>
      </div>
    `;

    // Add animation
    card.style.opacity = '0';
    card.style.transform = 'translateY(40px)';
    grid.appendChild(card);
    requestAnimationFrame(() => {
      card.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });

    // Reset form
    document.getElementById('pTitle').value   = '';
    document.getElementById('pDesc').value    = '';
    document.getElementById('pYear').value    = '';
    overlay.classList.remove('open');
  });
})();


/* ── CONTACT FORM ── */
(function initContactForm() {
  const sendBtn = document.getElementById('sendBtn');
  const success = document.getElementById('formSuccess');
  if (!sendBtn) return;

  sendBtn.addEventListener('click', () => {
    const name  = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const msg   = document.getElementById('cMsg').value.trim();

    if (!name || !email || !msg) {
      sendBtn.textContent = 'Please fill all fields ✕';
      setTimeout(() => { sendBtn.textContent = 'Send Message ✦'; }, 2000);
      return;
    }

    sendBtn.textContent = 'Sending...';
    sendBtn.disabled    = true;

    // Simulate sending
    setTimeout(() => {
      sendBtn.style.display   = 'none';
      success.style.display   = 'block';
      document.getElementById('cName').value  = '';
      document.getElementById('cEmail').value = '';
      document.getElementById('cMsg').value   = '';
      setTimeout(() => {
        success.style.display   = 'none';
        sendBtn.style.display   = 'flex';
        sendBtn.disabled        = false;
        sendBtn.textContent     = 'Send Message ✦';
      }, 4000);
    }, 1200);
  });
})();


/* ── PARALLAX (subtle) ── */
(function initParallax() {
  const blobs = document.querySelectorAll('.hero__blob');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    blobs.forEach((blob, i) => {
      blob.style.transform = `translateY(${y * (i === 0 ? -0.15 : 0.1)}px)`;
    });
  }, { passive: true });
})();


/* ── SECTION ACTIVE NAV LINK ── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__links a');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          link.style.color = link.getAttribute('href') === '#' + entry.target.id
            ? 'var(--pink)' : '';
        });
      }
    });
  }, { threshold: 0.4 });

  sections.forEach(s => observer.observe(s));
})();


/* ── STAGGER PROJECT CARDS ON LOAD ── */
(function staggerCards() {
  const cards = document.querySelectorAll('.project-card');
  cards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });
})();
