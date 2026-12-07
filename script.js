(() => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    }));
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // A small Ghana-time clock in the hero. It is informational, not a server status.
  const clock = document.getElementById('local-clock');
  const updateClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Accra', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date()) + ' · GMT';
  };
  updateClock();
  if (clock) window.setInterval(updateClock, 60000);

  // Reveal sections as they enter the viewport, respecting reduced-motion settings.
  const revealTargets = document.querySelectorAll('.section-label, .about-layout, .interest-card, .project, .research-card, .idea-map-shell, .manifesto-copy, .contact-layout');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  }

  // Research topic search and category filters. These are clearly labelled exploration prompts.
  const search = document.getElementById('research-search');
  const cards = [...document.querySelectorAll('.research-card')];
  const filters = [...document.querySelectorAll('.filter-chip')];
  const empty = document.getElementById('research-empty');
  let activeFilter = 'all';
  const filterCards = () => {
    const term = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const tags = (card.dataset.tags || '').split(/\s+/);
      const haystack = ((card.dataset.search || '') + ' ' + card.textContent).toLowerCase();
      const matches = (activeFilter === 'all' || tags.includes(activeFilter)) && (!term || haystack.includes(term));
      card.hidden = !matches;
      if (matches) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  };
  search?.addEventListener('input', filterCards);
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filters.forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    filterCards();
  }));
  filters.forEach(item => item.setAttribute('aria-pressed', String(item.classList.contains('active'))));

  // Clickable idea map with short, contextual explanations.
  const ideas = {
    intelligence: ['CENTRAL THEME', 'Intelligence', 'A broad question connecting the ability to learn, reason, adapt and act. The other topics approach intelligence from different directions.'],
    agi: ['01 / GENERAL INTELLIGENCE', 'Artificial General Intelligence', 'AGI asks whether an artificial system could learn and perform across a wide range of tasks, rather than being designed for one narrow purpose.'],
    robotics: ['02 / INTELLIGENCE IN THE PHYSICAL WORLD', 'Robotics', 'Robotics brings software into contact with the physical world through sensors, actuators, mechanics, control and interaction with people and environments.'],
    autonomy: ['03 / INDEPENDENT OPERATION', 'Autonomous Systems', 'Autonomous systems combine perception, decision-making and action so they can operate with varying degrees of independence under real-world constraints.'],
    life: ['04 / EMERGENCE & COMPLEXITY', 'Artificial Life', 'Artificial life explores life-like processes in computational or synthetic systems, raising questions about emergence, adaptation, evolution and what counts as life.']
  };
  const nodeButtons = [...document.querySelectorAll('.idea-node')];
  nodeButtons.forEach(button => button.addEventListener('click', () => {
    const item = ideas[button.dataset.node];
    if (!item) return;
    nodeButtons.forEach(node => node.classList.toggle('selected', node === button));
    document.getElementById('detail-kicker').textContent = item[0];
    document.getElementById('detail-title').textContent = item[1];
    document.getElementById('detail-copy').textContent = item[2];
  }));
})();
