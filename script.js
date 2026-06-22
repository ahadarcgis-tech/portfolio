/* =============================================
   ANTI-GRAVITY PORTFOLIO — Script
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) {
    lucide.createIcons();
  }

  // =============================================
  // LOAD DASHBOARD CMS DATA
  // =============================================
  (async function loadDashboardData() {
    try {
      let d = null;
      try {
        const res = await fetch('portfolio_data.json');
        if (res.ok) {
          d = await res.json();
          localStorage.setItem('portfolio_dashboard_data', JSON.stringify(d));
        }
      } catch (err) {
        console.log("Fetch failed, falling back to localStorage:", err);
      }

      if (!d) {
        const stored = localStorage.getItem('portfolio_dashboard_data');
        if (!stored) return;
        d = JSON.parse(stored);
      }

      // --- Helper ---
      function setText(selector, text) {
        const el = document.querySelector(selector);
        if (el && text) el.textContent = text;
      }
      function setHTML(selector, html) {
        const el = document.querySelector(selector);
        if (el && html) el.innerHTML = html;
      }

      // --- Hero ---
      if (d.hero) {
        const heroLabel = document.querySelector('.hero-label');
        if (heroLabel && d.hero.label) {
          heroLabel.innerHTML = `<span class="wave">👋</span> ${d.hero.label}`;
        }
        const heroBadge = document.querySelector('.hero-badge');
        if (heroBadge && d.hero.label) {
          heroBadge.textContent = d.hero.label;
        }

        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle && d.hero.name) {
          if (d.hero.greeting) {
            heroTitle.innerHTML = `${d.hero.greeting}<br/><span class="name-highlight">${d.hero.name}</span>`;
          } else {
            heroTitle.textContent = d.hero.name;
          }
        }

        const heroSub = document.querySelector('.hero-subtitle');
        if (heroSub && d.hero.subtitle) {
          if (d.hero.subtitle.includes('|')) {
            const parts = d.hero.subtitle.split('|');
            heroSub.innerHTML = `<span>${parts[0].trim()}</span>${parts[1] ? ' &nbsp;|&nbsp; ' + parts[1].trim() : ''}`;
          } else {
            heroSub.textContent = d.hero.subtitle;
          }
        }

        setText('.hero-desc', d.hero.desc);

        const ctaSpan = document.querySelector('.hero-cta span') || document.querySelector('.hero-cta-primary span');
        if (ctaSpan && d.hero.cta) ctaSpan.textContent = d.hero.cta;
      }

      // --- About ---
      if (d.about) {
        const labels = document.querySelectorAll('.section-label');
        if (labels[0] && d.about.label) labels[0].innerHTML = labels[0].querySelector('::before') ? d.about.label : `${d.about.label}`;
        const titles = document.querySelectorAll('.section-title');
        if (titles[0] && d.about.title) titles[0].textContent = d.about.title;
        const paragraphs = document.querySelectorAll('.about-text p');
        if (paragraphs[0] && d.about.p1) paragraphs[0].textContent = d.about.p1;
        if (paragraphs[1] && d.about.p2) paragraphs[1].textContent = d.about.p2;
      }

      // --- Info Cards ---
      if (d.info) {
        const infoValues = document.querySelectorAll('.info-value');
        const infoKeys = ['name', 'age', 'uni', 'dept', 'dob', 'country'];
        infoKeys.forEach((key, i) => {
          if (infoValues[i] && d.info[key]) infoValues[i].textContent = d.info[key];
        });
      }

      // --- Skills ---
      if (d.skills) {
        const skillsGrid = document.querySelector('.skills-grid');
        if (skillsGrid) {
          const skills = d.skills.split(',').map(s => s.trim()).filter(Boolean);
          skillsGrid.innerHTML = skills.map(s => `<span class="skill-tag">${s}</span>`).join('');
        }
      }

      // --- Sidebar ---
      if (d.sidebar) {
        setText('.sidebar-name', d.sidebar.name);
        const subtitle = document.querySelector('.sidebar-subtitle');
        if (subtitle) {
          subtitle.innerHTML = `${d.sidebar.subtitle1 || ''}<br/>${d.sidebar.subtitle2 || ''}`;
        }
      }

      // --- Portfolio Cards ---
      if (d.portfolio && d.portfolio.length) {
        const cards = document.querySelectorAll('#projectsGrid .project-card, #hobbiesGrid .project-card');
        d.portfolio.forEach((item, i) => {
          if (!cards[i]) return;
          const titleEl = cards[i].querySelector('.project-title');
          const descEl = cards[i].querySelector('.project-desc');
          const tagsEl = cards[i].querySelector('.project-tags');
          const badgeEl = cards[i].querySelector('.project-category-badge');
          if (titleEl) titleEl.textContent = item.title;
          if (descEl) descEl.textContent = item.desc;
          if (item.tags && tagsEl) {
            tagsEl.innerHTML = item.tags.split(',').map(t => `<span class="project-tag">${t.trim()}</span>`).join('');
          }
          if (item.category) {
            cards[i].setAttribute('data-category', item.category);
            if (badgeEl) badgeEl.textContent = item.category.charAt(0).toUpperCase() + item.category.slice(1);
          }
        });
      }

      // --- Ongoing Projects ---
      if (d.projects && d.projects.length) {
        const cards = document.querySelectorAll('#activeProjectsGrid .project-card');
        d.projects.forEach((item, i) => {
          if (!cards[i]) return;
          const titleEl = cards[i].querySelector('.project-title');
          const descEl = cards[i].querySelector('.project-desc');
          const tagsEl = cards[i].querySelector('.project-tags');
          if (titleEl) titleEl.textContent = item.title;
          if (descEl) descEl.textContent = item.desc;
          if (item.tags && tagsEl) {
            tagsEl.innerHTML = item.tags.split(',').map(t => `<span class="project-tag">${t.trim()}</span>`).join('');
          }
        });
      }

      // --- Contact ---
      if (d.contact) {
        const introEl = document.querySelector('#contact .reveal p');
        if (introEl && d.contact.intro) introEl.textContent = d.contact.intro;

        const emailItem = document.getElementById('contact-email');
        if (emailItem && d.contact.email) {
          emailItem.setAttribute('href', 'mailto:' + d.contact.email);
          const val = emailItem.querySelector('.contact-info-value');
          if (val) val.textContent = d.contact.email;
        }
        const linkedinItem = document.getElementById('contact-linkedin');
        if (linkedinItem && d.contact.linkedin) {
          linkedinItem.setAttribute('href', d.contact.linkedin);
          const val = linkedinItem.querySelector('.contact-info-value');
          if (val) val.textContent = d.contact.linkedinText || d.contact.linkedin;
        }
        const locationItem = document.getElementById('contact-location');
        if (locationItem && d.contact.location) {
          const val = locationItem.querySelector('.contact-info-value');
          if (val) val.textContent = d.contact.location;
        }
      }

      // --- Footer ---
      if (d.footer) {
        const footerP = document.querySelector('.footer p');
        if (footerP) footerP.innerHTML = d.footer;
      }

      // --- Social Links ---
      if (d.social) {
        const socials = {
          instagram: '#social-instagram',
          facebook: '#social-facebook',
          linkedin: '#social-linkedin',
          github: '#social-github'
        };
        Object.entries(socials).forEach(([key, sel]) => {
          const el = document.querySelector(sel);
          if (el && d.social[key]) el.setAttribute('href', d.social[key]);
        });
        const emailIcon = document.querySelector('#social-email');
        if (emailIcon && d.social.email) emailIcon.setAttribute('href', 'mailto:' + d.social.email);
      }

      // --- Typography ---
      if (d.typography) {
        const root = document.documentElement;
        if (d.typography.headingFont) root.style.setProperty('--font-heading', d.typography.headingFont);
        if (d.typography.bodyFont) root.style.setProperty('--font-body', d.typography.bodyFont);
        const heroTitle = document.querySelector('.hero-title');
        if (heroTitle) {
          if (d.typography.heroSize) heroTitle.style.fontSize = d.typography.heroSize + 'rem';
          if (d.typography.heroWeight) heroTitle.style.fontWeight = d.typography.heroWeight;
        }
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(t => {
          if (d.typography.sectionSize) t.style.fontSize = d.typography.sectionSize + 'rem';
        });
        if (d.typography.bodySize) root.style.fontSize = d.typography.bodySize + 'px';
      }

      // --- Colors ---
      if (d.colors) {
        const root = document.documentElement;
        if (d.colors.primary) root.style.setProperty('--orange-main', d.colors.primary);
        if (d.colors.bright) root.style.setProperty('--orange-bright', d.colors.bright);
        if (d.colors.deep) root.style.setProperty('--orange-deep', d.colors.deep);
      }

      // --- Images ---
      if (d.images) {
        if (d.images.profile && d.images.profile.startsWith('data:image')) {
          const profImg = document.querySelector('.profile-image');
          if (profImg) profImg.src = d.images.profile;
        }
        const imgMap = {
          'gis-project': '#project-gis-analysis img',
          'urban-planning': '#project-urban-planning img, #project-resilience img',
          'remote-sensing': '#project-remote-sensing img, #project-gee img',
          'research-thesis': '#project-thesis img',
          'photography': '#project-photography img',
          'tech-exploration': '#project-tech img'
        };
        Object.entries(imgMap).forEach(([key, selectors]) => {
          if (d.images[key] && d.images[key].startsWith('data:image')) {
            document.querySelectorAll(selectors).forEach(img => {
              img.src = d.images[key];
            });
          }
        });
      }

    } catch (e) {
      console.warn('Dashboard data load error:', e);
    }
  })();

  // =============================================
  // DOM References
  // =============================================
  const contentArea = document.getElementById('contentArea');
  const floatingNavbar = document.getElementById('floatingNavbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('.section');
  const categoryBtns = document.querySelectorAll('.category-btn');
  const categoryLists = document.querySelectorAll('.category-list');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('#projectsGrid .project-card');
  const hamburger = document.getElementById('hamburger');
  const sidebar = document.getElementById('sidebar');
  const sidebarOverlay = document.getElementById('sidebarOverlay');
  const contactForm = document.getElementById('contactForm');

  // =============================================
  // Utility — smooth scroll to any element
  // =============================================
  function scrollToElement(target, offset = -80) {
    if (!target) return;
    if (window.innerWidth <= 768) {
      const y = target.getBoundingClientRect().top + window.scrollY + offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    } else {
      const y = target.offsetTop + offset;
      contentArea.scrollTo({ top: y, behavior: 'smooth' });
    }
  }

  // =============================================
  // Navbar — background on scroll
  // =============================================
  function getScrollTop() {
    if (window.innerWidth <= 768) {
      return window.scrollY || document.documentElement.scrollTop;
    }
    return contentArea.scrollTop;
  }

  function handleNavbarScroll() {
    const scrollTop = getScrollTop();
    if (scrollTop > 60) {
      floatingNavbar.classList.add('scrolled');
    } else {
      floatingNavbar.classList.remove('scrolled');
    }
  }

  // =============================================
  // Active section highlight in navbar
  // =============================================
  function highlightActiveSection() {
    const scrollTop = getScrollTop();
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      const sectionHeight = section.offsetHeight;

      if (scrollTop >= sectionTop && scrollTop < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  }

  // =============================================
  // Smooth scroll for nav links
  // =============================================
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        scrollToElement(targetSection);
      }
      closeMobileSidebar();
    });
  });

  // =============================================
  // Sidebar — Profile & Name click → scroll Home
  // =============================================
  document.querySelectorAll('[data-scroll="home"]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const homeSection = document.getElementById('home');
      if (homeSection) {
        scrollToElement(homeSection);
      }
      closeMobileSidebar();
    });
  });

  // =============================================
  // Sidebar Category Buttons
  // =============================================
  categoryBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      categoryBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show corresponding list
      const category = btn.getAttribute('data-category');
      categoryLists.forEach(list => {
        list.classList.remove('active');
        if (list.id === `list-${category}`) {
          list.classList.add('active');
        }
      });

      // Also update the portfolio filter and scroll there
      filterBtns.forEach(fb => fb.classList.remove('active'));
      const matchingFilter = document.querySelector(`.filter-btn[data-filter="${category}"]`);
      if (matchingFilter) {
        matchingFilter.classList.add('active');
      }
      filterProjects(category);

      // Scroll to portfolio section
      const portfolioSection = document.getElementById('portfolio');
      if (portfolioSection) {
        scrollToElement(portfolioSection);
      }
      closeMobileSidebar();
    });
  });

  // =============================================
  // Sidebar Category List Items — scroll & filter
  // =============================================
  document.querySelectorAll('.category-list li[data-scroll]').forEach(item => {
    item.addEventListener('click', () => {
      const targetId = item.getAttribute('data-scroll');
      const filterCategory = item.getAttribute('data-filter');

      // If this item has a filter, apply the portfolio filter first
      if (filterCategory) {
        filterBtns.forEach(fb => fb.classList.remove('active'));
        const matchingFilter = document.querySelector(`.filter-btn[data-filter="${filterCategory}"]`);
        if (matchingFilter) {
          matchingFilter.classList.add('active');
        }
        filterProjects(filterCategory);
      }

      // Scroll to the target element
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        // Small delay if filtering to let cards rerender
        setTimeout(() => {
          scrollToElement(targetEl);
        }, filterCategory ? 150 : 0);
      }
      closeMobileSidebar();
    });
  });

  // =============================================
  // Portfolio Filter Buttons
  // =============================================
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      filterProjects(filter);
    });
  });

  function filterProjects(filter) {
    let delay = 0;
    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
          card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, delay);

        delay += 100;
      } else {
        card.classList.add('hidden');
      }
    });
  }

  // =============================================
  // Project "Learn More" — scroll to card & flash
  // =============================================
  document.querySelectorAll('.project-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      // Find the parent card
      const card = link.closest('.project-card');
      if (card) {
        // Scroll to the card
        scrollToElement(card, -120);

        // Add a flash highlight effect
        card.style.transition = 'box-shadow 0.3s ease, border-color 0.3s ease';
        card.style.boxShadow = '0 0 40px rgba(255, 90, 31, 0.3), 0 16px 48px rgba(0,0,0,0.35)';
        card.style.borderColor = 'rgba(255, 90, 31, 0.4)';

        setTimeout(() => {
          card.style.boxShadow = '';
          card.style.borderColor = '';
        }, 1500);
      }
    });
  });

  // =============================================
  // Hero CTA — scroll to portfolio/contact
  // =============================================
  const ctaPrimary = document.querySelector('.hero-cta') || document.querySelector('.hero-cta-primary');
  if (ctaPrimary) {
    ctaPrimary.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('portfolio');
      if (target) {
        scrollToElement(target);
      }
    });
  }

  const ctaSecondary = document.querySelector('.hero-cta-secondary');
  if (ctaSecondary) {
    ctaSecondary.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.getElementById('contact');
      if (target) {
        scrollToElement(target);
      }
    });
  }

  // =============================================
  // Scroll Reveal Animation
  // =============================================
  function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 120;

      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('visible');
      }
    });

    // Stagger children
    const staggers = document.querySelectorAll('.stagger-children');
    staggers.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;

      if (elementTop < windowHeight - 100) {
        el.classList.add('visible');
      }
    });
  }

  // =============================================
  // Hamburger Menu (Mobile)
  // =============================================
  function closeMobileSidebar() {
    hamburger.classList.remove('active');
    sidebar.classList.remove('mobile-open');
    sidebarOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = sidebar.classList.contains('mobile-open');

    if (isOpen) {
      closeMobileSidebar();
    } else {
      hamburger.classList.add('active');
      sidebar.classList.add('mobile-open');
      sidebarOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  });

  sidebarOverlay.addEventListener('click', closeMobileSidebar);

  // =============================================
  // Contact Form Submit
  // =============================================
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const submitBtn = contactForm.querySelector('.form-submit');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Sending...';
    submitBtn.style.opacity = '0.7';
    submitBtn.disabled = true;

    // Simulate sending
    setTimeout(() => {
      submitBtn.textContent = '✓ Message Sent!';
      submitBtn.style.opacity = '1';
      submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      contactForm.reset();

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
      }, 2500);
    }, 1200);
  });

  // =============================================
  // Premium Scroll Tracker (Curved SVG & Smoke Particles)
  // =============================================
  const dotPosition = { x: 0, y: 0, opacity: 0 };
  let particles = [];

  class SmokeParticle {
    constructor(x, y) {
      this.x = x;
      this.y = y;
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 1.5 + 0.2; // Floating speed (slower)
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed - 0.3; // Drift upwards slightly
      this.radius = Math.random() * 3 + 1.5; // Start smaller
      this.maxRadius = Math.random() * 12 + 6; // Max size is smaller
      this.life = 1.0;
      this.decay = Math.random() * 0.02 + 0.012; // Fades faster
      
      const colors = [
        'rgba(255, 82, 19, ',   // Accent orange
        'rgba(232, 67, 10, ',   // Deep orange-red
        'rgba(255, 110, 48, ',  // Bright orange
        'rgba(255, 140, 0, '    // Gold/orange
      ];
      this.colorBase = colors[Math.floor(Math.random() * colors.length)];
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      this.vx *= 0.95;
      this.vy *= 0.95;
      this.radius += (this.maxRadius - this.radius) * 0.05;
      this.life -= this.decay;
    }

    draw(ctx) {
      ctx.save();
      ctx.beginPath();
      const grad = ctx.createRadialGradient(
        this.x, this.y, 0,
        this.x, this.y, this.radius
      );
      const alpha = this.life * 0.16; // Soft, faint ambient smoke
      grad.addColorStop(0, this.colorBase + alpha + ')');
      grad.addColorStop(0.3, this.colorBase + alpha * 0.3 + ')');
      grad.addColorStop(1, this.colorBase + '0)');
      
      ctx.fillStyle = grad;
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  let prevDotX = null;
  let prevDotY = null;

  function animLoop() {
    const canvas = document.getElementById('scrollSmokeCanvas');
    if (!canvas) {
      requestAnimationFrame(animLoop);
      return;
    }
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const dotX = dotPosition.x;
    const dotY = dotPosition.y;
    const opacity = dotPosition.opacity;

    // Only emit particles if dot is visible and moved
    if (opacity > 0.1 && prevDotX !== null && prevDotY !== null) {
      const dx = dotX - prevDotX;
      const dy = dotY - prevDotY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist > 1.0) {
        // Emit smoke particles along the trail (less frequent steps)
        const steps = Math.min(4, Math.ceil(dist / 6));
        for (let i = 0; i < steps; i++) {
          const t = i / steps;
          const px = prevDotX + dx * t;
          const py = prevDotY + dy * t;
          const jitterX = (Math.random() - 0.5) * 6;
          const jitterY = (Math.random() - 0.5) * 6;
          particles.push(new SmokeParticle(px + jitterX, py + jitterY));
        }
      }
    }

    prevDotX = dotX;
    prevDotY = dotY;

    // Update & draw particles
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.update();
      if (p.life <= 0) {
        particles.splice(i, 1);
      } else {
        p.draw(ctx);
      }
    }

    requestAnimationFrame(animLoop);
  }

  // Start the animation loop
  requestAnimationFrame(animLoop);

  function generateScrollCurve() {
    const svg = document.getElementById('scrollSvg');
    const path = document.getElementById('scrollPath');
    const pathGlowOuter = document.getElementById('scrollPathGlowOuter');
    const pathGlowMid = document.getElementById('scrollPathGlowMid');
    const pathBg = document.getElementById('scrollPathBg');
    const smokeCanvas = document.getElementById('scrollSmokeCanvas');
    if (!svg || !path || !pathGlowOuter || !pathGlowMid || !pathBg) return;

    const W = contentArea.clientWidth;
    const H = contentArea.scrollHeight;
    
    // Set SVG viewBox and dimensions
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.style.height = `${H}px`;
    svg.style.width = `${W}px`;

    // Set canvas dimensions
    if (smokeCanvas) {
      smokeCanvas.width = W;
      smokeCanvas.height = H;
      smokeCanvas.style.width = `${W}px`;
      smokeCanvas.style.height = `${H}px`;
    }

    const sectionIds = ['home', 'about', 'spatial-gallery', 'portfolio', 'projects', 'hobbies', 'contact'];
    const points = [];

    // Start slightly near the right top
    points.push({ x: W * 0.85, y: 0 });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        const y = el.offsetTop + el.offsetHeight / 2;
        let x = W * 0.5;
        if (id === 'home') x = W * 0.85;
        else if (id === 'about') x = W * 0.15;
        else if (id === 'spatial-gallery') x = W * 0.85;
        else if (id === 'portfolio') x = W * 0.15;
        else if (id === 'projects') x = W * 0.85;
        else if (id === 'hobbies') x = W * 0.15;
        else if (id === 'contact') x = W * 0.5;
        
        points.push({ x, y });
      }
    });

    // End point at the bottom of the page
    points.push({ x: W * 0.5, y: H });

    // Build SVG path string with smooth Bezier curves
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      const p0 = points[i - 1];
      const p1 = points[i];
      const cy = (p0.y + p1.y) / 2;
      d += ` C ${p0.x} ${cy}, ${p1.x} ${cy}, ${p1.x} ${p1.y}`;
    }

    path.setAttribute('d', d);
    pathGlowOuter.setAttribute('d', d);
    pathGlowMid.setAttribute('d', d);
    pathBg.setAttribute('d', d);

    // Update path length properties
    const pathLength = path.getTotalLength();
    path.style.strokeDasharray = pathLength;
    path.style.strokeDashoffset = pathLength;

    pathGlowOuter.style.strokeDasharray = pathLength;
    pathGlowOuter.style.strokeDashoffset = pathLength;

    pathGlowMid.style.strokeDasharray = pathLength;
    pathGlowMid.style.strokeDashoffset = pathLength;
  }

  function updateScrollTracker() {
    const path = document.getElementById('scrollPath');
    const pathGlowOuter = document.getElementById('scrollPathGlowOuter');
    const pathGlowMid = document.getElementById('scrollPathGlowMid');
    const dot = document.getElementById('scrollDot');
    if (!path || !pathGlowOuter || !pathGlowMid) return;

    let scrollTop = 0;
    let scrollHeight = 0;
    let clientHeight = 0;

    const bodyScroll = window.scrollY || document.documentElement.scrollTop;
    const contentScroll = contentArea ? contentArea.scrollTop : 0;

    // Use whichever scrolling offset is active
    if (contentScroll > 0 || (contentArea && contentArea.scrollHeight > window.innerHeight && window.innerWidth > 768)) {
      scrollTop = contentScroll;
      scrollHeight = contentArea.scrollHeight;
      clientHeight = contentArea.clientHeight;
    } else {
      scrollTop = bodyScroll;
      scrollHeight = document.documentElement.scrollHeight;
      clientHeight = window.innerHeight;
    }

    const totalScroll = scrollHeight - clientHeight;
    const progress = totalScroll > 0 ? (scrollTop / totalScroll) : 0;

    const pathLength = path.getTotalLength();
    
    // Smoothly animate stroke-dashoffset using GSAP for both core and glow paths
    const targetOffset = pathLength - progress * pathLength;
    gsap.to([path, pathGlowOuter, pathGlowMid], {
      strokeDashoffset: targetOffset,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto"
    });

    // Position the dot along the curve
    const currentLength = progress * pathLength;
    const point = path.getPointAtLength(currentLength);

    const targetOpacity = (progress > 0.005 && progress < 0.995) ? 1 : 0;

    gsap.to(dotPosition, {
      x: point.x,
      y: point.y,
      opacity: targetOpacity,
      duration: 0.4,
      ease: "power2.out",
      overwrite: "auto",
      onUpdate: () => {
        if (dot) {
          dot.style.left = `${dotPosition.x}px`;
          dot.style.top = `${dotPosition.y}px`;
          dot.style.opacity = dotPosition.opacity;
          dot.style.transform = `translate(-50%, -50%) scale(${dotPosition.opacity})`;
        }
      }
    });
  }

  // =============================================
  // Event Listeners — scroll
  // =============================================
  function onScroll() {
    handleNavbarScroll();
    highlightActiveSection();
    revealOnScroll();
    updateScrollTracker();
  }

  // Attach scroll to both content area and window
  contentArea.addEventListener('scroll', onScroll);
  window.addEventListener('scroll', onScroll);

  // Initial run
  revealOnScroll();
  generateScrollCurve();
  updateScrollTracker();

  // Trigger initial card animation
  document.querySelectorAll('#projectsGrid .project-card, #hobbiesGrid .project-card').forEach((card, i) => {
    setTimeout(() => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    }, 200 + i * 100);
  });

  // =============================================
  // Handle resize — recalculate scroll listeners & curves
  // =============================================
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth > 768) {
        closeMobileSidebar();
      }
      generateScrollCurve();
      updateScrollTracker();
    }, 250);
  });

  // =============================================
  // Three.js Shader Animation in Hero (Liquid Chrome Sphere)
  // =============================================
  (function initHeroShader() {
    const container = document.getElementById('shaderCanvas');
    if (!container || !window.THREE) return;

    // Simplex 3D Noise GLSL helper functions
    const vertexShader = `
      // Description : Array and textureless GLSL 2D/3D/4D simplex noise functions.
      //      Author : Ian McEwan, Ashima Arts.
      vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
      vec4 permute(vec4 x) { return mod289(((x*34.0)+1.0)*x); }
      vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

      float snoise(vec3 v) {
        const vec2 C = vec2(1.0/6.0, 1.0/3.0);
        const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

        vec3 i  = floor(v + dot(v, C.yyy));
        vec3 x0 = v - i + dot(i, C.xxx);

        vec3 g = step(x0.yzx, x0.xyz);
        vec3 l = 1.0 - g;
        vec3 i1 = min(g.xyz, l.zxy);
        vec3 i2 = max(g.xyz, l.zxy);

        vec3 x1 = x0 - i1 + C.xxx;
        vec3 x2 = x0 - i2 + C.yyy;
        vec3 x3 = x0 - D.yyy;

        i = mod289(i);
        vec4 p = permute(permute(permute(
                   i.z + vec4(0.0, i1.z, i2.z, 1.0))
                 + i.y + vec4(0.0, i1.y, i2.y, 1.0))
                 + i.x + vec4(0.0, i1.x, i2.x, 1.0));

        float n_ = 0.142857142857; // 1.0/7.0
        vec3 ns = n_ * D.wyz - D.xzx;

        vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

        vec4 x_ = floor(j * ns.z);
        vec4 y_ = floor(j - 7.0 * x_);

        vec4 x = x_ * ns.x + ns.yyyy;
        vec4 y = y_ * ns.x + ns.yyyy;
        vec4 h = 1.0 - abs(x) - abs(y);

        vec4 b0 = vec4(x.xy, y.xy);
        vec4 b1 = vec4(x.zw, y.zw);

        vec4 s0 = floor(b0)*2.0 + 1.0;
        vec4 s1 = floor(b1)*2.0 + 1.0;
        vec4 sh = -step(h, vec4(0.0));

        vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
        vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;

        vec3 p0 = vec3(a0.xy, h.x);
        vec3 p1 = vec3(a0.zw, h.y);
        vec3 p2 = vec3(a1.xy, h.z);
        vec3 p3 = vec3(a1.zw, h.w);

        vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
        p0 *= norm.x;
        p1 *= norm.y;
        p2 *= norm.z;
        p3 *= norm.w;

        vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
        m = m * m;
        return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
      }

      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vPosition;
      uniform float time;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        
        // Deform geometry with slow, fluid 3D noise
        float noise = snoise(position * 1.6 + time * 0.15);
        vec3 newPosition = position + normal * noise * 0.15;
        
        vec4 mvPosition = modelViewMatrix * vec4(newPosition, 1.0);
        vViewPosition = -mvPosition.xyz;
        vPosition = position;
        
        gl_Position = projectionMatrix * mvPosition;
      }
    `;

    // Chrome refraction shader
    const fragmentShader = `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      varying vec3 vPosition;
      uniform float time;

      void main(void) {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);

        // Reflection mapping
        vec3 reflectDir = reflect(-viewDir, normal);
        float env = 0.5 + 0.5 * reflectDir.y;
        
        // Procedural metallic lines resembling high-contrast chrome contours
        float chrome = sin(env * 12.0 + time * 0.08) * 0.5 + 0.5;
        chrome = pow(chrome, 4.0);

        vec3 baseColor = vec3(0.04, 0.04, 0.06);
        vec3 metalColor = vec3(0.85, 0.85, 0.92);

        // Fresnel edge aberration (orange/red/purple refraction bands as seen in liquid metal presets)
        float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.5);
        
        // Chromatic aberration splits (orange core, purple/blue fringes)
        vec3 fresnelColor = vec3(1.0, 0.35, 0.08) * fresnel * 1.5; // Orange highlight
        fresnelColor += vec3(0.4, 0.05, 1.0) * pow(fresnel, 5.0) * 1.8; // Purple/Blue fringe

        // Specular highlight spot
        vec3 lightDir = normalize(vec3(1.0, 1.5, 0.8));
        float spec = max(dot(normal, lightDir), 0.0);
        spec = pow(spec, 40.0);
        vec3 highlight = vec3(1.0) * spec * 0.9;

        // Combine layers
        vec3 finalColor = mix(baseColor, metalColor, env * 0.65 + chrome * 0.35);
        finalColor += fresnelColor + highlight;

        gl_FragColor = vec4(finalColor, 1.0);
      }
    `;

    // Initialize Perspective camera for 3D depth perception
    const width = container.clientWidth;
    const height = container.clientHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 2.8;

    const scene = new THREE.Scene();
    
    // Detailed Sphere Geometry (high segment count for smooth liquid noise)
    const geometry = new THREE.SphereGeometry(0.85, 128, 128);

    const uniforms = {
      time: { type: "f", value: 1.0 },
      resolution: { type: "v2", value: new THREE.Vector2(width, height) },
    };

    const material = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: vertexShader,
      fragmentShader: fragmentShader,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(width, height);

    container.appendChild(renderer.domElement);

    // Handle resize
    const onWindowResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      uniforms.resolution.value.x = w;
      uniforms.resolution.value.y = h;
    };

    window.addEventListener("resize", onWindowResize, false);

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      uniforms.time.value += 0.05;
      
      // Slow rotation for organic look
      mesh.rotation.y += 0.003;
      mesh.rotation.x += 0.001;
      
      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    window.addEventListener("unload", () => {
      cancelAnimationFrame(animationId);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
    });
  })();

  // =============================================
  // Spatial Gallery (Scroll-Morph Card Deck)
  // =============================================
  // =============================================
  // Spatial Gallery (Card Fan Carousel)
  // =============================================
  (function initSpatialGallery() {
    const container = document.querySelector('.gallery-carousel-container');
    const deck = document.getElementById('galleryCardDeck');
    const prevBtn = document.getElementById('galleryPrevBtn');
    const nextBtn = document.getElementById('galleryNextBtn');
    const dotsContainer = document.getElementById('galleryDots');
    if (!container || !deck) return;

    // GIS, Math, and AI related images for Ahad
    const images = [
      { src: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=300&q=80", title: "Topographic Contours", tag: "GIS Data" },
      { src: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=300&q=80", title: "Satellite City Grid", tag: "Remote Sensing" },
      { src: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&q=80", title: "Deep Neural Networks", tag: "Artificial Intelligence" },
      { src: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=300&q=80", title: "Mathematical Physics", tag: "Applied Math" },
      { src: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=300&q=80", title: "Urban Heatmaps", tag: "Spatial Analytics" },
      { src: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?w=300&q=80", title: "Computer Vision Model", tag: "Artificial Intelligence" },
      { src: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?w=300&q=80", title: "Volumetric CAD Plan", tag: "AutoCAD" },
      { src: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300&q=80", title: "Linear Regression Graphs", tag: "Applied Math" },
      { src: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=300&q=80", title: "DEM Terrain Elevation", tag: "GIS Data" },
      { src: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=300&q=80", title: "Smart City Topology", tag: "Network Analysis" },
      { src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&q=80", title: "Machine Learning Hub", tag: "Artificial Intelligence" },
      { src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300&q=80", title: "Vector Node Flow", tag: "GIS Topology" },
      { src: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=300&q=80", title: "Cartographic Projection", tag: "Geography" },
      { src: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=300&q=80", title: "Tensor Flow Calculus", tag: "Applied Math" },
      { src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300&q=80", title: "Algorithmic Clustering", tag: "Data Science" },
      { src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=300&q=80", title: "Global Networks Globe", tag: "GIS System" },
      { src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=300&q=80", title: "Computational Coding", tag: "Artificial Intelligence" },
      { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=300&q=80", title: "Elevation Contours Mapping", tag: "GIS Mapping" },
      { src: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848c?w=300&q=80", title: "Statistical Physics Formulas", tag: "Applied Math" },
      { src: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=300&q=80", title: "Spatial Land Suitability", tag: "Urban Planning" }
    ];

    const totalCards = images.length;
    const MAX_VISIBLE = 7;
    const HALF = 3;
    let centerIndex = HALF;
    let isAnimating = false;
    let hasEntered = false;
    let prevVisible = new Set();
    let direction = null;

    const FAN_POSITIONS = [
      { rot: -21, scale: 0.7756, x: -30, y: 7.3, zIndex: 1 },
      { rot: -14, scale: 0.8498, x: -22, y: 4.0, zIndex: 2 },
      { rot: -7,  scale: 0.9346, x: -11, y: 1.3, zIndex: 3 },
      { rot: 0,   scale: 1.0,    x: 0,   y: 0.0, zIndex: 10 },
      { rot: 7,   scale: 0.9346, x: 11,  y: 1.3, zIndex: 3 },
      { rot: 14,  scale: 0.8498, x: 22,  y: 4.0, zIndex: 2 },
      { rot: 21,  scale: 0.7756, x: 30,  y: 7.3, zIndex: 1 },
    ];

    function getResponsiveMultiplier(width) {
      if (width < 480) return 0.28;
      if (width < 640) return 0.38;
      if (width < 768) return 0.5;
      if (width < 1024) return 0.75;
      return 1.0;
    }

    function getHeightMultiplier(width) {
      let idealPx;
      if (width < 480) idealPx = 22 * 16;
      else if (width < 640) idealPx = 26 * 16;
      else if (width < 768) idealPx = 28 * 16;
      else if (width < 1024) idealPx = 34 * 16;
      else idealPx = 38 * 16;

      const available = window.innerHeight * 0.7;
      if (available >= idealPx) return 1;
      return available / idealPx;
    }

    function getSlotConfig(total, slot) {
      if (total >= MAX_VISIBLE) return FAN_POSITIONS[slot];
      const center = total >> 1;
      const distance = total > 1 ? (slot - center) / center : 0;
      const absDistance = Math.abs(distance);
      return {
        rot: distance * 21,
        scale: 1.0 - 0.2244 * absDistance * absDistance,
        x: distance * 30,
        y: absDistance * absDistance * 7.3,
        zIndex: 10 - Math.abs(slot - center),
      };
    }

    function getVisibleMap(center) {
      const map = new Map();
      if (totalCards <= MAX_VISIBLE) {
        images.forEach((_, i) => map.set(i, i));
        return map;
      }
      for (let slot = 0; slot < MAX_VISIBLE; slot++) {
        const cardIdx = ((center + slot - HALF) % totalCards + totalCards) % totalCards;
        map.set(cardIdx, slot);
      }
      return map;
    }

    // Generate cards inside deck
    images.forEach((imgData, i) => {
      const card = document.createElement('div');
      card.className = 'fan-card';
      card.setAttribute('data-index', i);
      card.innerHTML = `
        <div style="position: relative; width: 100%; height: 100%; overflow: hidden;">
          <img src="${imgData.src}" alt="${imgData.title}" loading="lazy" style="position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 10;" />
          <div style="position: absolute; inset: 0; background: linear-gradient(180deg, transparent 40%, rgba(10, 10, 10, 0.8) 100%); z-index: 11;"></div>
          <div style="position: absolute; bottom: 0; left: 0; right: 0; padding: 1.25rem 1rem 1rem; z-index: 12; text-align: left;">
            <span style="display: block; font-size: 0.65rem; color: var(--orange-bright); font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 0.25rem;">${imgData.tag}</span>
            <h4 style="font-family: var(--font-heading); font-size: 0.85rem; font-weight: 700; color: #fff; margin: 0; line-height: 1.2;">${imgData.title}</h4>
          </div>
        </div>
      `;
      deck.appendChild(card);
    });

    const cardElements = Array.from(deck.querySelectorAll('.fan-card'));

    // Generate pagination dots
    if (dotsContainer) {
      images.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.className = 'gallery-dot';
        if (i === centerIndex) dot.classList.add('active');
        dot.addEventListener('click', () => {
          if (isAnimating || i === centerIndex) return;
          direction = i > centerIndex ? 'right' : 'left';
          centerIndex = i;
          updateLayout();
        });
        dotsContainer.appendChild(dot);
      });
    }

    function updateLayout() {
      if (!totalCards) return;
      isAnimating = true;

      const visibleMap = getVisibleMap(centerIndex);
      const previouslyVisible = prevVisible;
      const multiplier = getResponsiveMultiplier(window.innerWidth);
      const hMult = getHeightMultiplier(window.innerWidth);
      const slotCount = totalCards >= MAX_VISIBLE ? MAX_VISIBLE : totalCards;

      let completedCount = 0;
      const visibleCount = visibleMap.size;
      const onCardDone = () => {
        if (++completedCount >= visibleCount) {
          isAnimating = false;
          hasEntered = true;
        }
      };

      cardElements.forEach((card, cardIndex) => {
        const slot = visibleMap.get(cardIndex);
        const wasVisible = previouslyVisible.has(cardIndex);

        if (slot !== undefined) {
          const { x, y, rot, scale, zIndex } = getSlotConfig(slotCount, slot);
          const target = {
            x: `${x * multiplier}rem`,
            y: `${y * hMult}rem`,
            rotation: rot,
            scale,
            opacity: 1,
            zIndex,
          };

          if (!hasEntered) {
            gsap.set(card, { x: 0, y: `${12 * hMult}rem`, rotation: 0, scale: 0.5, opacity: 0 });
            gsap.to(card, { ...target, duration: 1.2, ease: "elastic.out(1.05,.78)", delay: 0.2 + slot * 0.06, onComplete: onCardDone });
          } else if (!wasVisible) {
            const enterX = direction === "right" ? 40 : -40;
            gsap.set(card, { x: `${enterX}rem`, y: `${y * hMult}rem`, rotation: direction === "right" ? 30 : -30, scale: 0.5, opacity: 0 });
            gsap.to(card, { ...target, duration: 0.6, ease: "power2.out", onComplete: onCardDone });
          } else {
            gsap.to(card, { ...target, duration: 0.5, ease: "power2.out", onComplete: onCardDone });
          }
        } else if (wasVisible) {
          const exitX = direction === "right" ? -40 : 40;
          gsap.to(card, { x: `${exitX}rem`, opacity: 0, scale: 0.5, rotation: direction === "right" ? -30 : 30, duration: 0.4, ease: "power2.in", zIndex: 0 });
        } else if (!hasEntered) {
          gsap.set(card, { opacity: 0, scale: 0.3, x: 0, y: 0, zIndex: 0 });
        }
      });

      prevVisible = new Set(visibleMap.keys());
      updateDots();
    }

    function updateDots() {
      const dots = dotsContainer.querySelectorAll('.gallery-dot');
      dots.forEach((dot, i) => {
        if (i === centerIndex) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });
    }

    function cycle(dir) {
      if (isAnimating) return;
      direction = dir;
      if (dir === 'right') {
        centerIndex = (centerIndex + 1) % totalCards;
      } else {
        centerIndex = (centerIndex - 1 + totalCards) % totalCards;
      }
      updateLayout();
    }

    if (prevBtn) prevBtn.addEventListener('click', () => cycle('left'));
    if (nextBtn) nextBtn.addEventListener('click', () => cycle('right'));

    // Intersection Observer to trigger entrance animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !hasEntered) {
          updateLayout();
        }
      });
    }, { threshold: 0.1 });
    observer.observe(deck);

    // Hover interactions
    let activeSlot = null;
    let leaveTimer = null;
    const centerSlot = HALF;

    function updateHoverLayout(hoveredSlot) {
      const visibleMap = getVisibleMap(centerIndex);
      const mult = getResponsiveMultiplier(window.innerWidth);
      const hM = getHeightMultiplier(window.innerWidth);
      const slotCount = totalCards >= MAX_VISIBLE ? MAX_VISIBLE : totalCards;

      cardElements.forEach((el, cardIndex) => {
        const slot = visibleMap.get(cardIndex);
        if (slot === undefined) return;

        const base = getSlotConfig(slotCount, slot);
        let targetX = base.x * mult;
        let targetY = base.y * hM;
        let targetRot = base.rot;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.02;

          if (slot === hoveredSlot) {
            targetY -= 2.5 * hM;
            targetScale *= 1.08;
          } else {
            const normalized = centerSlot > 0 ? (slot - centerSlot) / centerSlot : 0;
            const pushStrength = 8 * (1 - Math.abs(normalized)) * (1 + 0.2 * Math.max(0, 3 - distance));

            if (slot < hoveredSlot) {
              targetX -= pushStrength * mult;
              targetRot -= 3 / (distance + 1);
            } else {
              targetX += pushStrength * mult;
              targetRot += 3 / (distance + 1);
            }

            if (slot === MAX_VISIBLE - 1 && hoveredSlot < centerSlot) targetY -= 1 * hM;
            if (slot === 0 && hoveredSlot > centerSlot) targetY -= 1 * hM;
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.02;
        }

        gsap.to(el, {
          x: `${targetX}rem`, y: `${targetY}rem`, rotation: targetRot, scale: targetScale,
          duration: 0.5, delay, ease: "elastic.out(1,.75)", overwrite: "auto",
        });
        gsap.set(el, { zIndex: base.zIndex });
      });
    }

    cardElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        if (isAnimating) return;
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        const visibleMap = getVisibleMap(centerIndex);
        const cardIndex = parseInt(el.getAttribute('data-index'));
        const slot = visibleMap.get(cardIndex);
        if (slot !== undefined && activeSlot !== slot) {
          activeSlot = slot;
          updateHoverLayout(slot);
        }
      });
    });

    deck.addEventListener('mouseleave', () => {
      if (isAnimating) return;
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => { activeSlot = null; updateHoverLayout(null); }, 50);
    });

    window.addEventListener('resize', () => {
      if (!isAnimating && hasEntered) {
        updateHoverLayout(activeSlot);
      }
    });
  })();
});


