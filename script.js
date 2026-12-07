(() => {
  const SERVER_IP = 'java-3.mcserver.my.id:55049';
  const navbar = document.getElementById('navbar');
  const toast = document.getElementById('toast');
  const navToggle = document.getElementById('navToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
  }

  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    showToast(label || `Disalin: ${text}`);
  }

  // Copy IP buttons
  document.querySelectorAll('.copy-ip-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(SERVER_IP, `IP Server disalin: ${SERVER_IP}`);
    });
  });

  // Click-to-copy command badges
  document.querySelectorAll('.cmd-copy').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const value = el.getAttribute('data-copy') || el.textContent.trim();
      copyText(value, `Command disalin: ${value.trim()}`);
    });
  });

  // Mobile drawer
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });
    mobileDrawer.querySelectorAll('a, button').forEach((item) => {
      item.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  // Guide Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  function activateTab(tabId) {
    tabBtns.forEach((b) => {
      const isMatch = b.dataset.tab === tabId;
      b.classList.toggle('active', isMatch);
      b.setAttribute('aria-selected', String(isMatch));
    });
    tabPanels.forEach((p) => {
      p.classList.toggle('active', p.id === `tab-${tabId}`);
    });
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => activateTab(btn.dataset.tab));
  });

  // Portrait cards & Hero strip links jump to #panduan and switch tab
  document.querySelectorAll('[data-jump-tab]').forEach((el) => {
    const go = () => {
      const targetTab = el.getAttribute('data-jump-tab');
      if (targetTab) activateTab(targetTab);
      const panduan = document.getElementById('panduan');
      if (panduan) panduan.scrollIntoView({ behavior: 'smooth' });
    };
    el.addEventListener('click', (e) => {
      e.preventDefault();
      go();
    });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        go();
      }
    });
  });

  // Command Search & Category Filter
  const cmdSearch = document.getElementById('cmdSearch');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cmdRows = document.querySelectorAll('#cmdTable tbody tr');
  const cmdEmpty = document.getElementById('cmdEmpty');
  let activeFilter = 'all';

  function filterCommands() {
    const query = (cmdSearch ? cmdSearch.value : '').trim().toLowerCase();
    let visible = 0;

    cmdRows.forEach((row) => {
      const cat = row.dataset.cat || '';
      const text = row.textContent.toLowerCase();
      const catOk = activeFilter === 'all' || cat === activeFilter;
      const textOk = !query || text.includes(query);
      const show = catOk && textOk;
      row.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });

    if (cmdEmpty) {
      cmdEmpty.style.display = visible === 0 ? 'block' : 'none';
    }
  }

  if (cmdSearch) {
    cmdSearch.addEventListener('input', filterCommands);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      filterCommands();
    });
  });

  // Navbar backdrop + Scrollspy for nav & 01-05 rail
  const observed = document.querySelectorAll('[data-observe]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link[data-section]');
  const railItems = document.querySelectorAll('.rail-item[data-rail]');

  function setActiveSection(id) {
    navLinks.forEach((l) => l.classList.toggle('active', l.dataset.section === id));
    railItems.forEach((r) => r.classList.toggle('active', r.dataset.rail === id));
  }

  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.dataset.observe);
        }
      });
    }, { rootMargin: '-40% 0px -45% 0px', threshold: 0 });

    observed.forEach((sec) => observer.observe(sec));
  }
})();
