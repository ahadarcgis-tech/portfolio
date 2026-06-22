/* =============================================
   PORTFOLIO DASHBOARD — Admin Logic
   localStorage-powered CMS
   ============================================= */

const STORAGE_KEY = 'portfolio_dashboard_data';
const PASSWORD_KEY = 'portfolio_dash_auth';
const DASH_PASSWORD = 'admin123';

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  // =============================================
  // AUTH
  // =============================================
  const loginOverlay = document.getElementById('loginOverlay');
  const loginForm = document.getElementById('loginForm');
  const loginPassword = document.getElementById('loginPassword');

  if (sessionStorage.getItem(PASSWORD_KEY) === 'true') {
    loginOverlay.style.display = 'none';
  }

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (loginPassword.value === DASH_PASSWORD) {
      sessionStorage.setItem(PASSWORD_KEY, 'true');
      loginOverlay.style.display = 'none';
      showToast('Welcome to Dashboard!', 'success');
    } else {
      loginPassword.style.borderColor = '#ef4444';
      loginPassword.value = '';
      loginPassword.placeholder = 'Wrong password!';
      setTimeout(() => {
        loginPassword.style.borderColor = '';
        loginPassword.placeholder = 'Enter password';
      }, 2000);
    }
  });

  // =============================================
  // SIDEBAR NAV
  // =============================================
  const navLinks = document.querySelectorAll('.dash-nav-link');
  const panels = document.querySelectorAll('.dash-panel');
  const panelTitle = document.getElementById('panelTitle');
  const dashSidebar = document.getElementById('dashSidebar');
  const dashHamburger = document.getElementById('dashHamburger');

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');

      const target = link.getAttribute('data-panel');
      panels.forEach(p => p.classList.remove('active'));
      const targetPanel = document.getElementById(`panel-${target}`);
      if (targetPanel) targetPanel.classList.add('active');

      panelTitle.textContent = link.textContent.trim();

      // Close mobile sidebar
      dashSidebar.classList.remove('open');
      dashHamburger.classList.remove('active');
    });
  });

  // Mobile hamburger
  dashHamburger.addEventListener('click', () => {
    dashSidebar.classList.toggle('open');
    dashHamburger.classList.toggle('active');
  });

  // =============================================
  // TOAST
  // =============================================
  const toast = document.getElementById('toast');
  function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    setTimeout(() => toast.classList.remove('show'), 3000);
  }

  // =============================================
  // DEFAULT DATA STRUCTURE
  // =============================================
  function getDefaults() {
    return {
      hero: {
        label: 'Welcome to my portfolio',
        greeting: "Hello, I'm",
        name: 'Abdul Ahad Khan',
        subtitle: 'Urban & Regional Planning Student | GIS Enthusiast',
        desc: 'Passionate about shaping better cities through planning, GIS, and data-driven spatial analysis. I explore urban systems, sustainable development, and technology-powered planning solutions.',
        cta: 'Explore My Portfolio'
      },
      about: {
        label: 'About Me',
        title: 'Who I Am',
        p1: 'I am currently studying Urban and Regional Planning at Chittagong University of Engineering & Technology (CUET), Bangladesh. My academic and personal interests revolve around GIS, remote sensing, spatial analysis, urban systems, and sustainable development.',
        p2: 'I enjoy using technology and data to understand real-world planning problems and generate meaningful solutions. My goal is to contribute to creating livable, resilient, and equitable cities through evidence-based urban planning.'
      },
      info: {
        name: 'Abdul Ahad Khan',
        age: '23 Years',
        uni: 'CUET, Bangladesh',
        dept: 'Urban & Regional Planning',
        dob: 'January 30, 2003',
        country: 'Bangladesh 🇧🇩'
      },
      skills: 'GIS, ArcGIS, QGIS, Remote Sensing, Spatial Analysis, Urban Planning, Research, Data Analysis, AutoCAD, Python, Adobe Illustrator, Google Earth Engine',
      sidebar: {
        name: 'Abdul Ahad Khan',
        subtitle1: 'Urban & Regional Planning Student',
        subtitle2: 'GIS Enthusiast | Researcher'
      },
      portfolio: [
        { id: 'project-gis-analysis', title: 'GIS-Based Land Use Analysis', desc: 'Comprehensive spatial analysis of urban land use patterns using ArcGIS and QGIS, identifying growth trends and development potential.', category: 'academic', tags: 'GIS, ArcGIS, Spatial Analysis', image: 'assets/images/gis-project.png' },
        { id: 'project-urban-planning', title: 'Sustainable Urban Master Plan', desc: 'Developed a comprehensive master plan for sustainable urban development incorporating mixed-use zoning, green corridors, and transit-oriented design.', category: 'academic', tags: 'Urban Planning, AutoCAD, Research', image: 'assets/images/urban-planning.png' },
        { id: 'project-remote-sensing', title: 'Remote Sensing Change Detection', desc: 'Multi-temporal satellite imagery analysis for urban sprawl detection, NDVI computation, and land cover classification using remote sensing techniques.', category: 'professional', tags: 'Remote Sensing, QGIS, Python', image: 'assets/images/remote-sensing.png' },
        { id: 'project-thesis', title: 'Urban Growth & Sustainability Thesis', desc: 'Research thesis exploring the relationship between rapid urbanization and environmental sustainability in Bangladeshi cities using data-driven methods.', category: 'academic', tags: 'Research, Data Analysis, Thesis', image: 'assets/images/research-thesis.png' },
        { id: 'project-photography', title: 'Urban Photography Collection', desc: 'Capturing the essence of urban life in Bangladesh — architecture, streets, people, and the interplay of light and shadow in the built environment.', category: 'hobby', tags: 'Photography, Urban Life, Creative', image: 'assets/images/photography.png' },
        { id: 'project-tech', title: 'Tech & Innovation Exploration', desc: 'Exploring cutting-edge technologies including drone mapping, IoT for smart cities, and computational tools that intersect with urban planning.', category: 'hobby', tags: 'Technology, Innovation, Smart Cities', image: 'assets/images/tech-exploration.png' }
      ],
      projects: [
        { id: 'project-gee', title: 'Google Earth Engine Analysis', desc: 'Leveraging GEE for large-scale geospatial data analysis, vegetation monitoring, and climate pattern studies across South Asia.', tags: 'GEE, JavaScript, Remote Sensing', image: 'assets/images/remote-sensing.png' },
        { id: 'project-resilience', title: 'Urban Resilience Mapping', desc: 'Developing spatial resilience indicators and vulnerability assessments for flood-prone urban areas in coastal Bangladesh.', tags: 'GIS, Resilience, Research', image: 'assets/images/urban-planning.png' }
      ],
      contact: {
        intro: "I'm always open to new opportunities, collaborations, and conversations about urban planning, GIS, and research. Feel free to reach out!",
        email: 'abdulahad.khan@example.com',
        linkedin: 'https://linkedin.com/in/abdulahadkhan',
        linkedinText: 'linkedin.com/in/abdulahadkhan',
        location: 'Bangladesh 🇧🇩'
      },
      footer: '© 2025 Abdul Ahad Khan. Designed with ♥ — All rights reserved.',
      social: {
        instagram: 'https://instagram.com',
        facebook: 'https://facebook.com',
        linkedin: 'https://linkedin.com',
        github: 'https://github.com',
        email: 'abdulahad.khan@example.com'
      },
      typography: {
        headingFont: "'Sora', sans-serif",
        bodyFont: "'Inter', sans-serif",
        heroSize: 4.5,
        heroWeight: 800,
        sectionSize: 3,
        bodySize: 16
      },
      colors: {
        primary: '#ff5a1f',
        bright: '#ff7a3d',
        deep: '#e8430a'
      },
      images: {}
    };
  }

  // =============================================
  // LOAD / SAVE
  // =============================================
  function loadData() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge with defaults to handle new fields
        const defaults = getDefaults();
        return deepMerge(defaults, parsed);
      }
    } catch (e) {
      console.error('Failed to load dashboard data:', e);
    }
    return getDefaults();
  }

  function saveData(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.error('Failed to save:', e);
      showToast('Save failed! Storage may be full.', 'error');
    }
  }

  function deepMerge(target, source) {
    const output = { ...target };
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        output[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        output[key] = source[key];
      }
    }
    return output;
  }

  let data = loadData();

  // =============================================
  // POPULATE FORM FIELDS FROM DATA
  // =============================================
  function populateFields() {
    // Hero
    setVal('edit-hero-label', data.hero.label);
    setVal('edit-hero-greeting', data.hero.greeting);
    setVal('edit-hero-name', data.hero.name);
    setVal('edit-hero-subtitle', data.hero.subtitle);
    setVal('edit-hero-desc', data.hero.desc);
    setVal('edit-hero-cta', data.hero.cta);

    // About
    setVal('edit-about-label', data.about.label);
    setVal('edit-about-title', data.about.title);
    setVal('edit-about-p1', data.about.p1);
    setVal('edit-about-p2', data.about.p2);

    // Info
    setVal('edit-info-name', data.info.name);
    setVal('edit-info-age', data.info.age);
    setVal('edit-info-uni', data.info.uni);
    setVal('edit-info-dept', data.info.dept);
    setVal('edit-info-dob', data.info.dob);
    setVal('edit-info-country', data.info.country);

    // Skills
    setVal('edit-skills', data.skills);

    // Sidebar
    setVal('edit-sidebar-name', data.sidebar.name);
    setVal('edit-sidebar-subtitle1', data.sidebar.subtitle1);
    setVal('edit-sidebar-subtitle2', data.sidebar.subtitle2);

    // Contact
    setVal('edit-contact-intro', data.contact.intro);
    setVal('edit-contact-email', data.contact.email);
    setVal('edit-contact-linkedin', data.contact.linkedin);
    setVal('edit-contact-linkedin-text', data.contact.linkedinText);
    setVal('edit-contact-location', data.contact.location);
    setVal('edit-footer', data.footer);

    // Social
    setVal('edit-social-instagram', data.social.instagram);
    setVal('edit-social-facebook', data.social.facebook);
    setVal('edit-social-linkedin', data.social.linkedin);
    setVal('edit-social-github', data.social.github);
    setVal('edit-social-email', data.social.email);

    // Typography
    setVal('edit-font-heading', data.typography.headingFont);
    setVal('edit-font-body', data.typography.bodyFont);
    setVal('edit-hero-font-size', data.typography.heroSize);
    setVal('edit-hero-font-weight', data.typography.heroWeight);
    setVal('edit-section-font-size', data.typography.sectionSize);
    setVal('edit-body-font-size', data.typography.bodySize);
    updateRangeDisplay('edit-hero-font-size', 'val-hero-font-size', 'rem');
    updateRangeDisplay('edit-section-font-size', 'val-section-font-size', 'rem');
    updateRangeDisplay('edit-body-font-size', 'val-body-font-size', 'px');
    updateTypographyPreview();

    // Colors
    setVal('edit-color-primary', data.colors.primary);
    setVal('edit-color-bright', data.colors.bright);
    setVal('edit-color-deep', data.colors.deep);
    document.getElementById('hex-color-primary').textContent = data.colors.primary;
    document.getElementById('hex-color-bright').textContent = data.colors.bright;
    document.getElementById('hex-color-deep').textContent = data.colors.deep;

    // Portfolio cards editor
    buildPortfolioEditor();
    buildProjectsEditor();
    buildImageGrid();
  }

  function setVal(id, value) {
    const el = document.getElementById(id);
    if (el) el.value = value || '';
  }

  function getVal(id) {
    const el = document.getElementById(id);
    return el ? el.value : '';
  }

  // =============================================
  // COLLECT DATA FROM FORM
  // =============================================
  function collectData() {
    data.hero.label = getVal('edit-hero-label');
    data.hero.greeting = getVal('edit-hero-greeting');
    data.hero.name = getVal('edit-hero-name');
    data.hero.subtitle = getVal('edit-hero-subtitle');
    data.hero.desc = getVal('edit-hero-desc');
    data.hero.cta = getVal('edit-hero-cta');

    data.about.label = getVal('edit-about-label');
    data.about.title = getVal('edit-about-title');
    data.about.p1 = getVal('edit-about-p1');
    data.about.p2 = getVal('edit-about-p2');

    data.info.name = getVal('edit-info-name');
    data.info.age = getVal('edit-info-age');
    data.info.uni = getVal('edit-info-uni');
    data.info.dept = getVal('edit-info-dept');
    data.info.dob = getVal('edit-info-dob');
    data.info.country = getVal('edit-info-country');

    data.skills = getVal('edit-skills');

    data.sidebar.name = getVal('edit-sidebar-name');
    data.sidebar.subtitle1 = getVal('edit-sidebar-subtitle1');
    data.sidebar.subtitle2 = getVal('edit-sidebar-subtitle2');

    data.contact.intro = getVal('edit-contact-intro');
    data.contact.email = getVal('edit-contact-email');
    data.contact.linkedin = getVal('edit-contact-linkedin');
    data.contact.linkedinText = getVal('edit-contact-linkedin-text');
    data.contact.location = getVal('edit-contact-location');
    data.footer = getVal('edit-footer');

    data.social.instagram = getVal('edit-social-instagram');
    data.social.facebook = getVal('edit-social-facebook');
    data.social.linkedin = getVal('edit-social-linkedin');
    data.social.github = getVal('edit-social-github');
    data.social.email = getVal('edit-social-email');

    data.typography.headingFont = getVal('edit-font-heading');
    data.typography.bodyFont = getVal('edit-font-body');
    data.typography.heroSize = parseFloat(getVal('edit-hero-font-size'));
    data.typography.heroWeight = parseInt(getVal('edit-hero-font-weight'));
    data.typography.sectionSize = parseFloat(getVal('edit-section-font-size'));
    data.typography.bodySize = parseInt(getVal('edit-body-font-size'));

    data.colors.primary = getVal('edit-color-primary');
    data.colors.bright = getVal('edit-color-bright');
    data.colors.deep = getVal('edit-color-deep');

    // Collect portfolio card edits
    collectPortfolioCards();
    collectProjectCards();
  }

  // =============================================
  // PORTFOLIO CARD EDITORS
  // =============================================
  function buildPortfolioEditor() {
    const container = document.getElementById('portfolioCardsEditor');
    container.innerHTML = '';
    data.portfolio.forEach((card, i) => {
      container.innerHTML += buildCardEditor(card, i, 'pf');
    });
  }

  function buildProjectsEditor() {
    const container = document.getElementById('projectsCardsEditor');
    container.innerHTML = '';
    data.projects.forEach((card, i) => {
      container.innerHTML += buildCardEditor(card, i, 'pr');
    });
  }

  function buildCardEditor(card, index, prefix) {
    return `
      <div class="project-editor-card">
        <div class="pec-header">
          <span class="dash-badge">#${index + 1}</span>
          <strong>${card.title}</strong>
        </div>
        <div class="form-row">
          <label>Title</label>
          <input type="text" class="dash-input" id="${prefix}-title-${index}" value="${escHTML(card.title)}" />
        </div>
        <div class="form-row">
          <label>Description</label>
          <textarea class="dash-textarea" id="${prefix}-desc-${index}" rows="2">${escHTML(card.desc)}</textarea>
        </div>
        <div class="form-row">
          <label>Tags (comma separated)</label>
          <input type="text" class="dash-input" id="${prefix}-tags-${index}" value="${escHTML(card.tags)}" />
        </div>
        ${card.category ? `<div class="form-row">
          <label>Category</label>
          <select class="dash-select" id="${prefix}-cat-${index}">
            <option value="academic" ${card.category === 'academic' ? 'selected' : ''}>Academic</option>
            <option value="professional" ${card.category === 'professional' ? 'selected' : ''}>Professional</option>
            <option value="hobby" ${card.category === 'hobby' ? 'selected' : ''}>Hobby</option>
          </select>
        </div>` : ''}
      </div>
    `;
  }

  function collectPortfolioCards() {
    data.portfolio.forEach((card, i) => {
      card.title = getVal(`pf-title-${i}`) || card.title;
      card.desc = getVal(`pf-desc-${i}`) || card.desc;
      card.tags = getVal(`pf-tags-${i}`) || card.tags;
      const catEl = document.getElementById(`pf-cat-${i}`);
      if (catEl) card.category = catEl.value;
    });
  }

  function collectProjectCards() {
    data.projects.forEach((card, i) => {
      card.title = getVal(`pr-title-${i}`) || card.title;
      card.desc = getVal(`pr-desc-${i}`) || card.desc;
      card.tags = getVal(`pr-tags-${i}`) || card.tags;
    });
  }

  function escHTML(str) {
    const div = document.createElement('div');
    div.textContent = str || '';
    return div.innerHTML;
  }

  // =============================================
  // IMAGE GRID
  // =============================================
  const imageKeys = [
    { key: 'gis-project', label: 'GIS Project', src: 'assets/images/gis-project.png' },
    { key: 'urban-planning', label: 'Urban Planning', src: 'assets/images/urban-planning.png' },
    { key: 'remote-sensing', label: 'Remote Sensing', src: 'assets/images/remote-sensing.png' },
    { key: 'research-thesis', label: 'Research Thesis', src: 'assets/images/research-thesis.png' },
    { key: 'photography', label: 'Photography', src: 'assets/images/photography.png' },
    { key: 'tech-exploration', label: 'Tech Exploration', src: 'assets/images/tech-exploration.png' }
  ];

  function buildImageGrid() {
    const grid = document.getElementById('imageGrid');
    grid.innerHTML = '';
    imageKeys.forEach(img => {
      const savedSrc = data.images[img.key] || img.src;
      grid.innerHTML += `
        <div class="image-upload-row">
          <div class="image-preview"><img src="${savedSrc}" alt="${img.label}" id="img-preview-${img.key}" /></div>
          <div class="image-upload-info">
            <strong>${img.label}</strong>
            <div class="image-upload-zone small" data-target="${img.key}">
              <i data-lucide="upload-cloud" width="20" height="20"></i>
              <p>Upload</p>
              <input type="file" accept="image/*" class="image-file-input" data-key="${img.key}" />
            </div>
          </div>
        </div>
      `;
    });
    if (window.lucide) lucide.createIcons();
    attachImageHandlers();
  }

  function attachImageHandlers() {
    document.querySelectorAll('.image-file-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const key = input.getAttribute('data-key');
        const reader = new FileReader();
        reader.onload = (ev) => {
          const dataUrl = ev.target.result;
          data.images[key] = dataUrl;

          // Update preview in dashboard
          if (key === 'profile') {
            const prev = document.querySelector('#preview-profile img');
            if (prev) prev.src = dataUrl;
          } else {
            const prev = document.getElementById(`img-preview-${key}`);
            if (prev) prev.src = dataUrl;
          }
          showToast(`${key} image updated!`, 'success');
        };
        reader.readAsDataURL(file);
      });
    });

    // Drag & drop
    document.querySelectorAll('.image-upload-zone').forEach(zone => {
      zone.addEventListener('dragover', (e) => {
        e.preventDefault();
        zone.classList.add('dragover');
      });
      zone.addEventListener('dragleave', () => zone.classList.remove('dragover'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('dragover');
        const file = e.dataTransfer.files[0];
        if (file && file.type.startsWith('image/')) {
          const input = zone.querySelector('.image-file-input');
          const dt = new DataTransfer();
          dt.items.add(file);
          input.files = dt.files;
          input.dispatchEvent(new Event('change'));
        }
      });
      zone.addEventListener('click', (e) => {
        if (e.target.closest('.image-file-input')) return;
        zone.querySelector('.image-file-input').click();
      });
    });
  }

  // =============================================
  // TYPOGRAPHY PREVIEW
  // =============================================
  function updateTypographyPreview() {
    const preview = document.getElementById('typo-preview-heading');
    if (preview) {
      preview.style.fontFamily = getVal('edit-font-heading');
      preview.style.fontSize = getVal('edit-hero-font-size') + 'rem';
      preview.style.fontWeight = getVal('edit-hero-font-weight');
    }
  }

  function updateRangeDisplay(rangeId, displayId, unit) {
    const range = document.getElementById(rangeId);
    const display = document.getElementById(displayId);
    if (range && display) {
      display.textContent = range.value + unit;
    }
  }

  // Range sliders live update
  ['edit-hero-font-size', 'edit-section-font-size', 'edit-body-font-size'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const unit = id.includes('body') ? 'px' : 'rem';
        updateRangeDisplay(id, 'val-' + id.replace('edit-', ''), unit);
        updateTypographyPreview();
      });
    }
  });

  // Font & weight selectors live update preview
  ['edit-font-heading', 'edit-hero-font-weight'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', updateTypographyPreview);
  });

  // Color pickers hex display
  ['edit-color-primary', 'edit-color-bright', 'edit-color-deep'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const hexEl = document.getElementById('hex-' + id.replace('edit-', ''));
        if (hexEl) hexEl.textContent = el.value;
      });
    }
  });

  // =============================================
  // SAVE BUTTON
  // =============================================
  document.getElementById('btnSaveAll').addEventListener('click', () => {
    collectData();
    saveData(data);
    showToast('All changes saved! Refresh your portfolio to see updates.', 'success');
  });

  // =============================================
  // RESET BUTTON
  // =============================================
  document.getElementById('btnResetAll').addEventListener('click', () => {
    if (confirm('Are you sure? This will reset ALL content to defaults and cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      data = getDefaults();
      populateFields();
      showToast('All data reset to defaults.', 'success');
    }
  });

  // =============================================
  // INIT
  // =============================================
  populateFields();
});
