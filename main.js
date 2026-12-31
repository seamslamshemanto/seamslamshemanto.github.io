/* ==========================================================================
   CSE Portfolio — Metropolitan University
   Clean Interactive Logic: Reveal, Skill Bars, Project Filter & Modals
   ========================================================================== */

(() => {
  'use strict';

  // ---------- Data ----------
  const SKILLS = [
    { name: 'C', meta: 'Systems, Memory & POSIX', level: 88 },
    { name: 'C++', meta: 'STL, DSA & Competitive Programming', level: 92 },
    { name: 'Java', meta: 'OOP, Collections & Backend', level: 86 },
    { name: 'Python', meta: 'Scripting, Automation & Data', level: 90 },
    { name: 'JavaScript', meta: 'ES6+, DOM & Async Web Apps', level: 89 }
  ];

  const PROJECTS = [
    {
      id: 'polycompile',
      title: 'PolyCompile — Compiler Studio',
      category: ['c-cpp', 'java', 'javascript'],
      lang: 'C · Java · JS',
      year: '2026',
      summary: 'Multi-phase compiler pipeline and interactive web studio supporting C, C++, and Java.',
      tags: ['C', 'Flex/Bison', 'Java', 'JavaScript'],
      details: 'Features a multi-phase compiler backend in C, Flex (lexer.l), and Bison/Yacc (parser.y) covering lexing, AST parsing, semantic analysis, symbol tables, three-address code (TAC), optimization, and code generation, paired with a Java HTTP server (CompilerServer.java) and a browser-based Compiler Studio UI.',
      repo: 'https://github.com/seamslamshemanto/Compiler',
      liveUrl: 'compiler/index.html',
      liveLabel: 'Launch Compiler →',
      image: 'assets/projects/polycompile.png'
    },
    {
      id: 'teardown',
      title: 'TearDown Protocol — 3D Demolition',
      category: ['javascript', 'games'],
      lang: 'Three.js · JS',
      year: '2026',
      summary: 'First-person 3D WebGL urban demolition and parkour sandbox set in a procedural 72-block mega-city.',
      tags: ['Three.js', 'WebGL', 'JavaScript', 'Web Audio'],
      details: 'Built with Three.js r128, HTML5 2D Canvas tactical radar, and Web Audio API. Features 4 city presets, 8 building types, 7 weapons/tools, jetpack, grappling hook, Chrono bullet-time, and localStorage career progression.',
      repo: 'https://github.com/seamslamshemanto/TearDown',
      liveUrl: 'teardown.html',
      liveLabel: 'Play Game →',
      image: 'assets/projects/teardown.png'
    },
    {
      id: 'lifeos',
      title: 'LIFEOS — Personal Life OS',
      category: 'javascript',
      lang: 'TypeScript · Full-Stack',
      year: '2026',
      summary: 'AI-powered cross-platform Personal Life Operating System with tasks, smart calendar, finance, habits, notes, and LIFE AI.',
      tags: ['TypeScript', 'React', 'NestJS', 'Prisma'],
      details: 'Turborepo monorepo combining a NestJS REST + WebSocket API with LIFE AI tool-calling, a React + Vite + Tailwind web app, an Expo React Native mobile app, shared Zod/TypeScript packages, and a PostgreSQL/Prisma schema.',
      repo: 'https://github.com/seamslamshemanto/LIFEOS',
      liveUrl: 'lifeos/index.html',
      liveLabel: 'Launch LIFEOS →',
      image: 'assets/projects/lifeos.png'
    },
    {
      id: 'gym-assistant',
      title: 'Gym Assistant — Fitness PWA & Android App',
      category: 'javascript',
      lang: 'JS · Firebase · PWA',
      year: '2026',
      summary: 'Beginner-friendly gym training assistant with Firebase Auth, Firestore sync, calculators, workout planner, charts, and standalone Android APK.',
      tags: ['JavaScript', 'Firebase', 'PWA', 'Capacitor'],
      details: 'Built with modular HTML/CSS/JavaScript, Firebase Authentication (Email/Password & Google Sign-In), per-user Cloud Firestore security rules, 7 fitness calculators, weekly workout planner with exercise swapping, PR detection, SVG progress charts, offline Service Worker, and a Capacitor Android build.',
      repo: 'https://github.com/seamslamshemanto/gym-assistant',
      liveUrl: 'https://gym-assistant-168b0.web.app',
      liveLabel: 'Launch Gym Assistant →',
      image: 'assets/projects/gym-assistant.png'
    },
    {
      id: 'velora',
      title: 'VELORA — Luxury E-Commerce Platform',
      category: 'javascript',
      lang: 'Node.js · Express · SQLite',
      year: '2026',
      summary: 'Full-stack luxury editorial e-commerce storefront with server-side Admin Suite, Stripe Checkout, image uploads, and SQLite persistence.',
      tags: ['Node.js', 'Express', 'SQLite', 'Stripe'],
      details: 'Built with an editorial Alabaster & Champagne Gold design system, live search, category/price filtering, Quick-View modal, Cart & Wishlist drawers, promo codes, JWT-authenticated Admin Dashboard, Multer image uploads, Nodemailer order notifications, and Stripe Checkout integration.',
      repo: 'https://github.com/seamslamshemanto/velora-ecommerce',
      liveUrl: 'https://velora-store-ocba.onrender.com/',
      liveLabel: 'Launch VELORA →',
      image: 'assets/projects/velora.png'
    }
  ];

  // ---------- DOM Elements ----------
  const scrollProgress = document.getElementById('scrollProgress');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  const skillList = document.getElementById('skillList');
  const projectFilters = document.getElementById('projectFilters');
  const projectsGrid = document.getElementById('projectsGrid');
  const projectModal = document.getElementById('projectModal');
  const projectModalBody = document.getElementById('projectModalBody');
  const closeProjectModal = document.getElementById('closeProjectModal');
  const resumeBtn = document.getElementById('resumeBtn');
  const resumeModal = document.getElementById('resumeModal');
  const closeResumeModal = document.getElementById('closeResumeModal');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const emailText = document.getElementById('emailText');
  const contactForm = document.getElementById('contactForm');
  const toast = document.getElementById('toast');

  let toastTimer = null;

  // ---------- Utilities ----------
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeIcon.textContent = theme === 'dark' ? '☀' : '🌙';
    localStorage.setItem('cse_portfolio_theme', theme);
  }

  // ---------- Theme Init ----------
  const savedTheme = localStorage.getItem('cse_portfolio_theme') || 'dark';
  setTheme(savedTheme);

  themeToggle.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    setTheme(next);
  });

  // ---------- Mobile Nav ----------
  mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // ---------- Scroll Progress, Parallax & Active Nav Spy ----------
  const navbar = document.getElementById('navbar');
  const glow1 = document.querySelector('.bg-glow-1');
  const glow2 = document.querySelector('.bg-glow-2');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct}%`;

    navbar.classList.toggle('scrolled', scrollTop > 30);

    if (glow1) glow1.style.transform = `translate3d(0, ${scrollTop * 0.12}px, 0)`;
    if (glow2) glow2.style.transform = `translate3d(0, ${-scrollTop * 0.08}px, 0)`;

    let currentId = '';
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - 160) {
        currentId = sec.id;
      }
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  });

  // ---------- Engineering Profile Typewriter Animation ----------
  function runProfileTypewriter() {
    const targets = Array.from(document.querySelectorAll('.profile-card .type-target'));
    const footer = document.getElementById('profileFooter');
    if (!targets.length) return;

    const cursor = document.createElement('span');
    cursor.className = 'type-cursor';

    let lineIdx = 0;
    function typeNextLine() {
      if (lineIdx >= targets.length) {
        if (footer) {
          footer.querySelectorAll('.lang-chip').forEach((chip, i) => {
            chip.style.transitionDelay = `${i * 90}ms`;
          });
          footer.classList.add('typed');
        }
        return;
      }

      const el = targets[lineIdx];
      const fullText = el.dataset.text || '';
      let charIdx = 0;
      el.textContent = '';
      el.appendChild(cursor);

      const timer = setInterval(() => {
        charIdx++;
        el.textContent = fullText.slice(0, charIdx);
        el.appendChild(cursor);
        if (charIdx >= fullText.length) {
          clearInterval(timer);
          lineIdx++;
          setTimeout(typeNextLine, 140);
        }
      }, 22);
    }

    setTimeout(typeNextLine, 320);
  }
  runProfileTypewriter();

  // ---------- Render Skills ----------
  skillList.innerHTML = SKILLS.map(
    (s) => `
      <div class="skill-item">
        <div class="skill-top">
          <span class="skill-name">${s.name}</span>
          <span class="skill-meta">${s.meta} · ${s.level}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" data-level="${s.level}"></div>
        </div>
      </div>
    `
  ).join('');

  // ---------- Reveal & Counter Observers ----------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');

        entry.target.querySelectorAll('.skill-fill').forEach((bar, i) => {
          bar.style.transitionDelay = `${i * 0.1}s`;
          bar.style.width = `${bar.dataset.level}%`;
        });

        entry.target.querySelectorAll('.tech-pill').forEach((pill, i) => {
          pill.style.transitionDelay = `${i * 0.045}s`;
        });

        entry.target.querySelectorAll('.metric-value').forEach((el) => {
          if (el.dataset.animated) return;
          el.dataset.animated = 'true';
          const target = Number(el.dataset.count);
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 28));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = target;
              clearInterval(timer);
            } else {
              el.textContent = current;
            }
          }, 25);
        });
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll('.about-bento .about-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.08}s`;
  });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // ---------- Projects Grid & Filter ----------
  function renderProjects(filter = 'all') {
    const items = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => (Array.isArray(p.category) ? p.category.includes(filter) : p.category === filter));
    projectsGrid.innerHTML = items
      .map(
        (p, idx) => `
      <article class="project-card glass-card spotlight-card tilt-card" data-id="${p.id}" tabindex="0" style="animation: fadeUpCard 0.45s cubic-bezier(0.16,1,0.3,1) ${idx * 0.06}s both;">
        <div>
          ${p.image ? `<div class="project-thumb"><img src="${p.image}" alt="${p.title} preview" loading="lazy" /></div>` : ''}
          <div class="project-top">
            <span class="project-lang">${p.lang}</span>
            <span class="project-year">${p.year}</span>
          </div>
          <h3>${p.title}</h3>
          <p>${p.summary}</p>
        </div>
        <div>
          <div class="project-tags">
            ${p.tags.map((t) => `<span>${t}</span>`).join('')}
          </div>
          <div class="project-actions-row">
            ${p.liveUrl ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="project-link">${p.liveLabel || 'Launch App →'}</a>` : '<span class="project-link">View Details →</span>'}
            ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="project-direct-link">GitHub →</a>` : ''}
          </div>
        </div>
      </article>
    `
      )
      .join('');
    bindInteractiveCards();
  }

  projectFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    projectFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });

  projectsGrid.addEventListener('click', (e) => {
    if (e.target.closest('a')) return;
    const card = e.target.closest('.project-card');
    if (!card) return;
    const project = PROJECTS.find((p) => p.id === card.dataset.id);
    if (!project) return;
    if (project.liveUrl) {
      window.location.assign(project.liveUrl);
      return;
    }
    projectModalBody.innerHTML = `
      <div class="project-top" style="padding-right:36px;">
        <span class="project-lang">${project.lang}</span>
        <span class="project-year">${project.year}</span>
      </div>
      <h2 style="font-family:var(--font-display); margin-bottom:10px;">${project.title}</h2>
      <p style="color:var(--text-muted); margin-bottom:16px;">${project.summary}</p>
      <hr class="divider" />
      <h4 style="color:var(--accent); margin-bottom:8px;">Architecture &amp; Implementation</h4>
      <p style="margin-bottom:18px;">${project.details}</p>
      <div class="project-tags">
        ${project.tags.map((t) => `<span>${t}</span>`).join('')}
      </div>
      ${project.repo ? `<div style="margin-top:20px;"><a href="${project.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding:10px 18px; font-size:0.86rem;">View on GitHub →</a></div>` : ''}
    `;
    projectModal.classList.add('open');
  });

  closeProjectModal.addEventListener('click', () => projectModal.classList.remove('open'));
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.remove('open');
  });

  renderProjects('all');

  // ---------- Resume Modal ----------
  resumeBtn.addEventListener('click', () => resumeModal.classList.add('open'));
  closeResumeModal.addEventListener('click', () => resumeModal.classList.remove('open'));
  resumeModal.addEventListener('click', (e) => {
    if (e.target === resumeModal) resumeModal.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      projectModal.classList.remove('open');
      resumeModal.classList.remove('open');
    }
  });

  // ---------- Contact & Copy ----------
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(emailText.textContent.trim());
      showToast('Email copied to clipboard.');
    } catch {
      showToast('Copy failed — please copy manually.');
    }
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    showToast(`Thank you, ${name}. Your message has been received.`);
    contactForm.reset();
  });

  // ---------- Spotlight & 3D Tilt Cards ----------
  function bindInteractiveCards() {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      if (card.dataset.bound) return;
      card.dataset.bound = 'true';
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);

        if (card.classList.contains('tilt-card')) {
          const rx = ((y / rect.height) - 0.5) * -6;
          const ry = ((x / rect.width) - 0.5) * 6;
          card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        if (card.classList.contains('tilt-card')) {
          card.style.transform = '';
        }
      });
    });
  }
  bindInteractiveCards();

  // ---------- Magnetic Buttons ----------
  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ---------- Interactive Particle Constellation Canvas ----------
  const canvas = document.getElementById('bgCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const mouse = { x: -9999, y: -9999 };
    const COUNT = Math.min(60, Math.floor((width * height) / 24000));

    const particles = Array.from({ length: COUNT }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.7 + 1,
      orange: i % 6 === 0
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    });

    function animateCanvas() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        const dxm = p.x - mouse.x;
        const dym = p.y - mouse.y;
        const dm = Math.hypot(dxm, dym);
        if (dm < 120 && dm > 0) {
          p.x += (dxm / dm) * 0.75;
          p.y += (dym / dm) * 0.75;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.orange ? 'rgba(249, 115, 22, 0.72)' : 'rgba(59, 130, 246, 0.6)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${(1 - dist / 130) * 0.2})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateCanvas);
    }
    animateCanvas();
  }
})();
