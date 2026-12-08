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
  const clock = document.getElementById('local-clock');
  const updateClock = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Africa/Accra', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(new Date()) + ' · GMT';
  };
  updateClock();
  if (clock) window.setInterval(updateClock, 60000);

  const revealTargets = document.querySelectorAll('.section-label, .about-layout, .interest-card, .project, .research-card, .idea-map-shell, .manifesto-copy, .contact-layout');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    revealTargets.forEach(el => el.classList.add('reveal'));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    revealTargets.forEach(el => observer.observe(el));
  }

  // Searchable research directions.
  const search = document.getElementById('research-search');
  const cards = [...document.querySelectorAll('.research-card')];
  const filters = [...document.querySelectorAll('.filter-chip')];
  const empty = document.getElementById('research-empty');
  let activeFilter = 'all';
  const filterCards = () => {
    const term = (search?.value || '').trim().toLowerCase(); let visible = 0;
    cards.forEach(card => {
      const tags = (card.dataset.tags || '').split(/\s+/);
      const matches = (activeFilter === 'all' || tags.includes(activeFilter)) && (!term || ((card.dataset.search || '') + ' ' + card.textContent).toLowerCase().includes(term));
      card.hidden = !matches; if (matches) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  };
  search?.addEventListener('input', filterCards);
  filters.forEach(button => button.addEventListener('click', () => {
    activeFilter = button.dataset.filter || 'all';
    filters.forEach(item => { const selected = item === button; item.classList.toggle('active', selected); item.setAttribute('aria-pressed', String(selected)); });
    filterCards();
  }));
  filters.forEach(item => item.setAttribute('aria-pressed', String(item.classList.contains('active'))));

  const ideas = {
    intelligence: ['CENTRAL THEME', 'Intelligence', 'A broad question connecting the ability to learn, reason, adapt and act. The other topics approach intelligence from different directions.'],
    agi: ['01 / GENERAL INTELLIGENCE', 'Artificial General Intelligence', 'AGI asks whether an artificial system could learn and perform across a wide range of tasks, rather than being designed for one narrow purpose.'],
    robotics: ['02 / INTELLIGENCE IN THE PHYSICAL WORLD', 'Robotics', 'Robotics brings software into contact with the physical world through sensors, actuators, mechanics, control and interaction with people and environments.'],
    autonomy: ['03 / INDEPENDENT OPERATION', 'Autonomous Systems', 'Autonomous systems combine perception, decision-making and action so they can operate with varying degrees of independence under real-world constraints.'],
    life: ['04 / EMERGENCE & COMPLEXITY', 'Artificial Life', 'Artificial life explores life-like processes in computational or synthetic systems, raising questions about emergence, adaptation, evolution and what counts as life.']
  };
  const nodeButtons = [...document.querySelectorAll('.idea-node')];
  nodeButtons.forEach(button => button.addEventListener('click', () => {
    const item = ideas[button.dataset.node]; if (!item) return;
    nodeButtons.forEach(node => node.classList.toggle('selected', node === button));
    document.getElementById('detail-kicker').textContent = item[0];
    document.getElementById('detail-title').textContent = item[1];
    document.getElementById('detail-copy').textContent = item[2];
  }));

  // Expandable field notes and project briefs. Content is deliberately framed as exploratory.
  const notes = {
    agi: {kicker:'OPEN QUESTION / 001 · AGI', title:'What would it take to build general intelligence?', body:`<p>This is a starting point for a reading and research trail, not a conclusion. A useful way into the problem is to ask what capabilities would make a system broadly adaptable rather than merely strong at a narrow benchmark.</p><h3>Questions to investigate</h3><ul><li>How do learning, memory and reasoning interact?</li><li>What does reliable transfer to unfamiliar tasks require?</li><li>How should we measure generality without confusing it with benchmark performance?</li></ul><h3>Possible study path</h3><p>Begin with machine-learning foundations, then compare approaches to representation learning, planning, continual learning and evaluation. Record competing definitions before forming a position.</p>`},
    robotics: {kicker:'OPEN QUESTION / 002 · ROBOTICS', title:'How do robots turn perception into action?', body:`<p>A robot must connect noisy sensor data to decisions and physical movement. The interesting challenge is not any single component, but the reliability of the whole loop in an environment that keeps changing.</p><h3>Questions to investigate</h3><ul><li>How are camera, depth and other sensor inputs combined?</li><li>How does a robot represent its surroundings and uncertainty?</li><li>How are plans translated into safe, controlled movement?</li></ul><h3>Possible study path</h3><p>Explore kinematics, feedback control, computer vision, localisation and motion planning. Small simulations can make these ideas concrete before working with hardware.</p>`},
    life: {kicker:'OPEN QUESTION / 003 · ARTIFICIAL LIFE', title:'Can life-like behaviour emerge from simple rules?', body:`<p>Artificial life studies systems that display properties associated with living processes. Simple local rules can sometimes produce patterns that look organised, adaptive or surprisingly complex.</p><h3>Questions to investigate</h3><ul><li>What distinguishes a complex pattern from a living process?</li><li>How do replication, variation and selection change a system over time?</li><li>Can useful principles of emergence be tested in simulations?</li></ul><h3>Possible study path</h3><p>Start with cellular automata, agent-based models and evolutionary computation. Compare what these models explain with what they leave out.</p>`}
  };
  const projects = {
    signal: {kicker:'PROJECT BRIEF · DESIGN & SPECIFICATION', title:'Project Signal', body:`<p><strong>Concept:</strong> an AI-assisted marketing department for independent SaaS founders and very small teams. The founder supplies a product website; the product builds a working brand context and helps shape strategy, campaigns and content for human review.</p><h3>Product principles</h3><ul><li>Human approval before content is treated as ready.</li><li>Confirmed brand facts should not be silently overwritten by AI.</li><li>Keep product, brand and campaign context structured and reusable.</li></ul><p><strong>Current status:</strong> product and technical documentation are being reconciled. Implementation has not been authorised or started.</p>`},
    manhwa: {kicker:'PROJECT BRIEF · EXPERIMENTAL', title:'ManhwaVisionAI', body:`<p>A local-first experiment exploring how computer vision and AI could help turn manhwa panels into structured recap material. The technical challenge spans panel understanding, visual grounding, ordering and coherent narration.</p><h3>Areas being explored</h3><ul><li>Panel and character detection.</li><li>Visual segmentation and scene understanding.</li><li>Local model workflows that can run on modest hardware.</li></ul><p><strong>Current status:</strong> experimental project; capabilities and workflow remain under exploration.</p>`},
    nexlink: {kicker:'PROJECT BRIEF · CONCEPT', title:'NexLink', body:`<p>A product concept for wireless phone-to-laptop screen mirroring and media casting, with an emphasis on a seamless connection rather than file transfer.</p><h3>Questions to solve</h3><ul><li>Which transport and discovery methods are practical?</li><li>How should latency, resolution and network conditions be balanced?</li><li>What is the simplest reliable pairing experience?</li></ul><p><strong>Current status:</strong> concept stage; no finished product is being claimed.</p>`}
  };
  const dialog = document.getElementById('detail-dialog');
  const openDialog = data => {
    if (!dialog || !data) return;
    document.getElementById('dialog-kicker').textContent = data.kicker;
    document.getElementById('dialog-title').textContent = data.title;
    document.getElementById('dialog-body').innerHTML = data.body;
    dialog.showModal();
  };
  document.querySelectorAll('[data-note]').forEach(button => button.addEventListener('click', () => openDialog(notes[button.dataset.note])));
  document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openDialog(projects[button.dataset.project])));
  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog?.close());
  dialog?.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog?.open) dialog.close(); });

  const backTop = document.querySelector('.back-top');
  const updateTop = () => backTop?.classList.toggle('visible', window.scrollY > 650);
  window.addEventListener('scroll', updateTop, {passive:true}); updateTop();
})();
