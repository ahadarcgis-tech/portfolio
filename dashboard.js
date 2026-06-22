/* =============================================
   PORTFOLIO DASHBOARD — Admin Interactivity
   ============================================= */

const STORAGE_KEY = 'portfolio_dashboard_data';

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) lucide.createIcons();

  // DOM References
  const toast = document.getElementById('toast');
  const editDrawer = document.getElementById('editDrawer');
  const btnDrawerClose = document.getElementById('btnDrawerClose');
  const btnDrawerSave = document.getElementById('btnDrawerSave');
  const btnDrawerReset = document.getElementById('btnDrawerReset');
  const btnSyncGithub = document.getElementById('btnSyncGithub');
  const btnResetData = document.getElementById('btnResetData');
  
  const drawerTabs = document.querySelectorAll('.drawer-tab');
  const tabPanels = document.querySelectorAll('.tab-panel');
  const drawerTitle = document.getElementById('drawerTitle');

  // App State
  let data = {};

  // =============================================
  // TOAST NOTIFICATIONS
  // =============================================
  function showToast(message, type = 'success') {
    if (!toast) return;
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
        linkedin: 'https://linkedin',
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
      images: {
        profile: '',
        'gis-project': '',
        'urban-planning': '',
        'remote-sensing': '',
        'research-thesis': '',
        'photography': '',
        'tech-exploration': ''
      }
    };
  }

  // =============================================
  // DATA MANAGEMENT
  // =============================================
  async function loadData() {
    try {
      // 1. Fetch from server first
      const res = await fetch('portfolio_data.json');
      if (res.ok) {
        const serverData = await res.json();
        data = deepMerge(getDefaults(), serverData);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        bindDataToInputs();
        return;
      }
    } catch (e) {
      console.warn("Unable to fetch portfolio_data.json, falling back to local storage.", e);
    }

    // 2. Local Storage fallback
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      data = deepMerge(getDefaults(), JSON.parse(stored));
    } else {
      data = getDefaults();
    }
    bindDataToInputs();
  }

  async function saveData(dataObj) {
    // Save to localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataObj));

    // Send to python backend server to commit/push
    try {
      showToast('Saving to disk and syncing to GitHub...', 'info');
      const res = await fetch('/api/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(dataObj)
      });
      if (res.ok) {
        showToast('Successfully saved and pushed to GitHub!', 'success');
      } else {
        const err = await res.json();
        showToast(`Saved to browser, but push failed: ${err.message}`, 'warning');
      }
    } catch (e) {
      console.warn("Local API server offline. Stored locally to browser only.", e);
      showToast('Saved locally in browser (Server offline)', 'warning');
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

  // =============================================
  // FORM BINDINGS
  // =============================================
  function bindDataToInputs() {
    if (!data) return;

    // Helper to set input value
    const setVal = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.value = value || '';
    };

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
    setVal('edit-info-age', data.info.age);
    setVal('edit-info-uni', data.info.uni);
    setVal('edit-info-dept', data.info.dept);
    setVal('edit-info-dob', data.info.dob);
    setVal('edit-info-country', data.info.country);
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

    // Socials
    setVal('edit-social-instagram', data.social.instagram);
    setVal('edit-social-facebook', data.social.facebook);
    setVal('edit-social-linkedin', data.social.linkedin);
    setVal('edit-social-github', data.social.github);
    setVal('edit-social-email', data.social.email);

    // Design & Colors
    setVal('edit-color-primary', data.colors.primary);
    setVal('edit-color-bright', data.colors.bright);
    setVal('edit-color-deep', data.colors.deep);
    
    // Update color indicator hex codes
    updateColorLabel('edit-color-primary', 'hex-color-primary');
    updateColorLabel('edit-color-bright', 'hex-color-bright');
    updateColorLabel('edit-color-deep', 'hex-color-deep');

    // Typography
    setVal('edit-font-heading', data.typography.headingFont);
    setVal('edit-font-body', data.typography.bodyFont);
    setVal('edit-hero-font-size', data.typography.heroSize);
    
    const sizeSpan = document.getElementById('val-hero-font-size');
    if (sizeSpan) sizeSpan.textContent = `${data.typography.heroSize}rem`;

    // Render profile preview
    const profImg = document.querySelector('#preview-profile img');
    if (profImg && data.images.profile) {
      profImg.src = data.images.profile;
    }

    // Render Project image upload editors
    renderProjectImageEditors();
  }

  function readInputsToData() {
    const getVal = (id) => document.getElementById(id)?.value || '';

    // Hero
    data.hero.label = getVal('edit-hero-label');
    data.hero.greeting = getVal('edit-hero-greeting');
    data.hero.name = getVal('edit-hero-name');
    data.hero.subtitle = getVal('edit-hero-subtitle');
    data.hero.desc = getVal('edit-hero-desc');
    data.hero.cta = getVal('edit-hero-cta');

    // About
    data.about.label = getVal('edit-about-label');
    data.about.title = getVal('edit-about-title');
    data.about.p1 = getVal('edit-about-p1');
    data.about.p2 = getVal('edit-about-p2');

    // Info
    data.info.age = getVal('edit-info-age');
    data.info.uni = getVal('edit-info-uni');
    data.info.dept = getVal('edit-info-dept');
    data.info.dob = getVal('edit-info-dob');
    data.info.country = getVal('edit-info-country');
    data.skills = getVal('edit-skills');

    // Sidebar
    data.sidebar.name = getVal('edit-sidebar-name');
    data.sidebar.subtitle1 = getVal('edit-sidebar-subtitle1');
    data.sidebar.subtitle2 = getVal('edit-sidebar-subtitle2');

    // Contact
    data.contact.intro = getVal('edit-contact-intro');
    data.contact.email = getVal('edit-contact-email');
    data.contact.linkedin = getVal('edit-contact-linkedin');
    data.contact.linkedinText = getVal('edit-contact-linkedin-text');
    data.contact.location = getVal('edit-contact-location');

    // Socials
    data.social.instagram = getVal('edit-social-instagram');
    data.social.facebook = getVal('edit-social-facebook');
    data.social.linkedin = getVal('edit-social-linkedin');
    data.social.github = getVal('edit-social-github');
    data.social.email = getVal('edit-social-email');

    // Colors
    data.colors.primary = getVal('edit-color-primary');
    data.colors.bright = getVal('edit-color-bright');
    data.colors.deep = getVal('edit-color-deep');

    // Typography
    data.typography.headingFont = getVal('edit-font-heading');
    data.typography.bodyFont = getVal('edit-font-body');
    data.typography.heroSize = parseFloat(getVal('edit-hero-font-size')) || 4.5;
  }

  function updateColorLabel(colorId, labelId) {
    const colorEl = document.getElementById(colorId);
    const labelEl = document.getElementById(labelId);
    if (colorEl && labelEl) {
      labelEl.textContent = colorEl.value.toUpperCase();
    }
  }

  // Dynamic rendering of project cards upload editors
  function renderProjectImageEditors() {
    const container = document.getElementById('projectImagesContainer');
    if (!container) return;

    const cardsDef = [
      { key: 'gis-project', label: 'GIS Land Use Analysis' },
      { key: 'urban-planning', label: 'Urban Master Plan' },
      { key: 'remote-sensing', label: 'Remote Sensing Detection' },
      { key: 'research-thesis', label: 'Thesis Project' },
      { key: 'photography', label: 'Photography Gallery' },
      { key: 'tech-exploration', label: 'Tech Exploration' }
    ];

    container.innerHTML = '<h4>Project Images</h4>';

    cardsDef.forEach(card => {
      const savedSrc = data.images[card.key] || `assets/images/${card.key}.png`;
      const cardHtml = `
        <div class="image-card-editor">
          <div class="image-card-title">${card.label}</div>
          <div class="image-upload-row">
            <div class="image-preview" id="preview-${card.key}"><img src="${savedSrc}" alt="${card.label}" /></div>
            <div class="image-upload-zone" data-target="${card.key}">
              <i data-lucide="upload-cloud"></i>
              <p>Upload Card Image</p>
              <input type="file" accept="image/*" class="image-file-input" data-key="${card.key}" />
            </div>
          </div>
        </div>
      `;
      container.insertAdjacentHTML('beforeend', cardHtml);
    });

    if (window.lucide) lucide.createIcons();
    attachImageFileListeners();
  }

  // File picker handlers
  function attachImageFileListeners() {
    document.querySelectorAll('.image-file-input').forEach(input => {
      input.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const key = input.getAttribute('data-key');
        const reader = new FileReader();
        reader.onload = (ev) => {
          const dataUrl = ev.target.result;
          data.images[key] = dataUrl;

          // Update UI preview
          const previewImg = document.querySelector(`#preview-${key} img`);
          if (previewImg) previewImg.src = dataUrl;
          
          showToast(`${key.replace('-', ' ')} image staged!`, 'info');
        };
        reader.readAsDataURL(file);
      });
    });
  }

  // =============================================
  // INTERACTIVE EDIT DRAWER CONTROLS
  // =============================================
  function openDrawer(activeTab = 'hero') {
    editDrawer.classList.add('open');
    switchTab(activeTab);
  }

  function closeDrawer() {
    editDrawer.classList.remove('open');
  }

  function switchTab(tabId) {
    drawerTabs.forEach(btn => {
      if (btn.getAttribute('data-tab') === tabId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    tabPanels.forEach(panel => {
      if (panel.id === `tab-${tabId}`) {
        panel.classList.add('active');
      } else {
        panel.classList.remove('active');
      }
    });

    drawerTitle.textContent = `Edit ${tabId.charAt(0).toUpperCase() + tabId.slice(1)}`;
  }

  // Events for Tab buttons
  drawerTabs.forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.getAttribute('data-tab'));
    });
  });

  // Events to open drawer from left sidebar items
  document.getElementById('nav-open-hero').addEventListener('click', (e) => { e.preventDefault(); openDrawer('hero'); });
  document.getElementById('nav-open-about').addEventListener('click', (e) => { e.preventDefault(); openDrawer('about'); });
  document.getElementById('nav-open-portfolio').addEventListener('click', (e) => { e.preventDefault(); openDrawer('portfolio'); });
  document.getElementById('nav-open-socials').addEventListener('click', (e) => { e.preventDefault(); openDrawer('socials'); });
  document.getElementById('nav-open-design').addEventListener('click', (e) => { e.preventDefault(); openDrawer('design'); });

  // Events to open drawer from middle dashboard mockup cards
  document.getElementById('card-hero-trigger').addEventListener('click', () => openDrawer('hero'));
  document.getElementById('card-about-trigger').addEventListener('click', () => openDrawer('about'));
  document.getElementById('card-portfolio-trigger').addEventListener('click', () => openDrawer('portfolio'));
  document.getElementById('btn-edit-trigger-colors').addEventListener('click', () => openDrawer('design'));

  btnDrawerClose.addEventListener('click', closeDrawer);

  // Color picker change indicator lines
  ['edit-color-primary', 'edit-color-bright', 'edit-color-deep'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const hexId = id.replace('edit-', 'hex-');
        updateColorLabel(id, hexId);
      });
    }
  });

  // Slider change indicator lines
  const fontSlider = document.getElementById('edit-hero-font-size');
  if (fontSlider) {
    fontSlider.addEventListener('input', () => {
      const valSpan = document.getElementById('val-hero-font-size');
      if (valSpan) valSpan.textContent = `${fontSlider.value}rem`;
    });
  }

  // Save changes
  btnDrawerSave.addEventListener('click', () => {
    readInputsToData();
    saveData(data);
    closeDrawer();
  });

  btnDrawerReset.addEventListener('click', () => {
    bindDataToInputs();
    closeDrawer();
    showToast('Changes discarded.', 'info');
  });

  // Sync manually
  btnSyncGithub.addEventListener('click', () => {
    readInputsToData();
    saveData(data);
  });

  // Reset to default settings
  btnResetData.addEventListener('click', () => {
    if (confirm("Are you sure you want to reset all portfolio content to original default settings? This will overwrite your saved configuration.")) {
      data = getDefaults();
      saveData(data);
      bindDataToInputs();
      showToast('Reset all data to defaults!', 'success');
    }
  });

  // Startup Load
  loadData();
});
