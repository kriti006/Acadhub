/* =====================================================================
   AcadHub Landing Motion Controller (GSAP 3 + ScrollTrigger + Lenis)
   ===================================================================== */
(() => {
  'use strict';

  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // 1. Lenis Smooth Inertial Scrolling synced cleanly with ScrollTrigger
  let lenis = null;
  if (typeof window.Lenis !== 'undefined' && hasGSAP) {
    lenis = new Lenis({ duration: 1.08, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Smooth anchor scrolling via Lenis when available
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: -84 });
      else target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // 2. Mobile menu drawer & FAQ accordion
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(l => l.addEventListener('click', () => navLinks.classList.remove('open')));
  }
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => btn.closest('.faq-item').classList.toggle('open'));
  });

  // 3. Scroll Progress & Floating Nav Compression + Active Links
  const scrollProg = document.getElementById('scrollProgress');
  const navWrap = document.getElementById('navWrap');
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const secTargets = navAnchors.map(a => ({ a, el: document.querySelector(a.getAttribute('href')) })).filter(x => x.el);

  function onScrollFrame() {
    const y = window.scrollY || 0;
    const maxY = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (scrollProg) scrollProg.style.transform = `scaleX(${Math.min(1, y / maxY)})`;
    if (navWrap) navWrap.classList.toggle('scrolled', y > 40);
    const probe = y + 220;
    let active = null;
    for (const item of secTargets) {
      if (item.el.offsetTop <= probe) active = item.a;
    }
    navAnchors.forEach(a => a.classList.toggle('active', a === active));
  }
  window.addEventListener('scroll', onScrollFrame, { passive: true });
  onScrollFrame();

  // 4. Hero Auto-Cycling + Clickable 3-Card Switcher (Movlo Progress Bar Behavior)
  const PREVIEW_STATES = [
    {
      title: 'UCS310 & Courses',
      desc: 'Track 75% attendance thresholds, enrolled subjects, and upcoming graded checkpoints.',
      rows: [
        { badge: '75%', title: 'UCS310 · Attendance Compliance', sub: 'attendance_summary SQL view active', chip: 'On Track', ml: '4%', hi: false },
        { badge: '✓', title: 'Lab 4 Trigger Audit Graded', sub: 'Prof. Raj Sharma · Reviewed solution', chip: '24.5 / 25', ml: '18%', hi: true },
        { badge: 'A+', title: 'Mid-Term Evaluation · OS & DBMS', sub: 'Auto-graded via trg_sp_before_insert', chip: '79% Avg', ml: '10%', hi: false }
      ]
    },
    {
      title: 'Student, Faculty & Admin',
      desc: 'One unified role-scoped ecosystem across every academic role and responsibility.',
      rows: [
        { badge: 'S', title: 'Student Learning Workspace', sub: 'Attendance donuts, notes & uploads', chip: 'kriti16', ml: '6%', hi: false },
        { badge: 'F', title: 'Faculty Evaluation Desk', sub: 'Daily sessions, marks entry & reviews', chip: 'raj24', ml: '16%', hi: true },
        { badge: 'A', title: 'Admin Institutional Control', sub: 'Course mapping, transcripts & audit logs', chip: 'doaa30', ml: '10%', hi: false }
      ]
    },
    {
      title: '50 MB Course Vault',
      desc: 'Role-checked study material hosting and encrypted assignment solution uploads.',
      rows: [
        { badge: 'U5', title: 'Unit5_Indexing_Slides.pdf', sub: 'Published to UCS310 enrolled students', chip: 'Slides', ml: '8%', hi: false },
        { badge: '50', title: 'Lab4_Trigger_Audit_Solution.pdf', sub: 'Uploaded under uploads/submissions/', chip: 'Reviewed', ml: '20%', hi: true },
        { badge: 'IO', title: 'FileController Path Guard', sub: 'Verifies session & enrollment cleanly', chip: 'Max 50MB', ml: '12%', hi: false }
      ]
    }
  ];

  const heroCards = Array.from(document.querySelectorAll('.h-card'));
  const previewTitle = document.getElementById('previewTitle');
  const previewDesc = document.getElementById('previewDesc');
  const previewTracks = document.getElementById('previewTracks');
  const sidePills = Array.from(document.querySelectorAll('.app-side-pill'));
  let activeHeroIdx = 1;
  let barTween = null;

  function renderPreview(idx) {
    const st = PREVIEW_STATES[idx] || PREVIEW_STATES[0];
    sidePills.forEach((p, i) => p.classList.toggle('on', i === idx));
    if (previewTracks) previewTracks.classList.add('swapping');
    setTimeout(() => {
      if (previewTitle) previewTitle.textContent = st.title;
      if (previewDesc) previewDesc.textContent = st.desc;
      if (previewTracks) {
        previewTracks.innerHTML = st.rows.map(r => `
          <div class="t-card ${r.hi ? 'highlight' : ''}" style="margin-left:${r.ml};">
            <div class="t-card-left">
              <span class="t-dot">${r.badge}</span>
              <div><b>${r.title}</b><small>${r.sub}</small></div>
            </div>
            <span class="t-chip">${r.chip}</span>
          </div>`).join('');
        previewTracks.classList.remove('swapping');
      }
    }, 150);
  }

  function activateHeroCard(idx, restartTimer = true) {
    activeHeroIdx = idx % heroCards.length;
    heroCards.forEach((c, i) => {
      c.classList.toggle('active', i === activeHeroIdx);
      const bar = c.querySelector('.h-card-bar');
      if (bar && i !== activeHeroIdx) {
        if (hasGSAP) gsap.set(bar, { scaleX: 0 });
        else bar.style.transform = 'scaleX(0)';
      }
    });
    renderPreview(activeHeroIdx);
    if (barTween) { barTween.kill(); barTween = null; }
    const activeBar = heroCards[activeHeroIdx]?.querySelector('.h-card-bar');
    if (restartTimer && activeBar && hasGSAP) {
      barTween = gsap.fromTo(activeBar, { scaleX: 0 }, {
        scaleX: 1, duration: 4.5, ease: 'none',
        onComplete: () => activateHeroCard(activeHeroIdx + 1, true)
      });
    }
  }

  heroCards.forEach((card, i) => {
    card.addEventListener('click', () => activateHeroCard(i, true));
  });
  sidePills.forEach((pill, i) => {
    pill.addEventListener('click', () => activateHeroCard(i, true));
  });
  activateHeroCard(1, true);

  // 5. GSAP Choreographed Animations (Hero, Parallax, Sticky Stack, Word Scrub, Marquee, Orbit)
  if (hasGSAP) {
    // Hero entrance spring
    gsap.from(['.hero-h1', '.hero-sub', '#heroActionBtn', '.hero-cards .h-card'], {
      y: 28, opacity: 0, duration: 0.85, stagger: 0.08, ease: 'power3.out', clearProps: 'transform,opacity'
    });

    // Ambient Hero Aurora Breathe
    gsap.to('.hero-backdrop svg', {
      scale: 1.08, x: 14, y: -12, duration: 9, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });

    // Parallax backdrop + 3D Hero App Window Unfold on scroll
    gsap.to('.hero-backdrop', {
      y: 120, ease: 'none',
      scrollTrigger: { trigger: '.hero-stage', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.fromTo('#heroAppWindow',
      { rotateX: 14, scale: 0.92, y: 24 },
      {
        rotateX: 0, scale: 1, y: 0, ease: 'none',
        scrollTrigger: { trigger: '.hero-stage', start: 'top top', end: '65% top', scrub: 0.7 }
      }
    );

    // Infinite smooth trust marquee
    gsap.to('.marquee-track', {
      xPercent: -50, duration: 24, repeat: -1, ease: 'none'
    });

    // Sticky Stacking Feature Cards depth scale + clean opacity fade as next card covers it
    const stackCards = gsap.utils.toArray('.stack-card');
    stackCards.forEach((card, i) => {
      if (i < stackCards.length - 1) {
        gsap.fromTo(card,
          { scale: 1, opacity: 1 },
          {
            scale: 0.93,
            opacity: 0.55,
            ease: 'none',
            scrollTrigger: {
              trigger: stackCards[i + 1],
              start: 'top 65%',
              end: 'top 22%',
              scrub: true
            }
          }
        );
      }
      // Subtle entrance for right body column & mini UI
      gsap.from(card.querySelectorAll('.mini-glass, .split-body > *'), {
        y: 22, opacity: 0, duration: 0.7, stagger: 0.1, ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: card, start: 'top 82%', once: true }
      });
    });

    // Movlo-style Scroll-Scrubbed Word-by-Word Statement Reveal
    const scrubWords = gsap.utils.toArray('.scrub-word');
    if (scrubWords.length) {
      gsap.to(scrubWords, {
        opacity: 1, stagger: 0.15, ease: 'none',
        scrollTrigger: {
          trigger: '.statement-sec',
          start: 'top 76%',
          end: 'bottom 58%',
          scrub: 0.7
        }
      });
    }

    // 2x2 Bento Benefits cascade
    gsap.from('.bento-tile', {
      y: 36, opacity: 0, scale: 0.96, duration: 0.72, stagger: 0.12, ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.bento-2x2', start: 'top 82%', once: true }
    });

    // Pulsing lock shield in Security tile
    gsap.to('#securityPulse', {
      scale: 1.12, duration: 1.4, repeat: -1, yoyo: true, ease: 'sine.inOut'
    });

    // Orbit Hub continuous counter-rotating circular rings + upright centered horizontal nodes
    gsap.set('.orbit-node', { xPercent: -50, yPercent: -50 });
    gsap.to('#orbitInner', { rotation: 360, duration: 36, repeat: -1, ease: 'none' });
    gsap.to('#orbitInner .orbit-node', { rotation: -360, duration: 36, repeat: -1, ease: 'none' });
    gsap.to('#orbitOuter', { rotation: -360, duration: 52, repeat: -1, ease: 'none' });
    gsap.to('#orbitOuter .orbit-node', { rotation: 360, duration: 52, repeat: -1, ease: 'none' });

    // 3 Portal Cards stagger entrance
    gsap.from('.portal-card', {
      y: 40, opacity: 0, duration: 0.75, stagger: 0.12, ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: { trigger: '.portals-grid', start: 'top 82%', once: true }
    });

    // Animated stat counters on scroll into view
    document.querySelectorAll('[data-count]').forEach(el => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const obj = { val: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => gsap.to(obj, {
          val: target, duration: 1.1, ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; }
        })
      });
    });
  }

  // 6. Interactive Spotlight & 3D Tilt on Bento & Portal Cards
  document.querySelectorAll('.bento-tile, .portal-card').forEach(card => {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (card.classList.contains('portal-card') && window.innerWidth > 900) {
        const rx = ((0.5 - y / r.height) * 6).toFixed(2);
        const ry = ((x / r.width - 0.5) * 6).toFixed(2);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`;
      }
    });
    card.addEventListener('pointerleave', () => {
      if (card.classList.contains('portal-card')) card.style.transform = '';
    });
  });

  // 7. Movlo Highlight Carousel Slider
  const HIGHLIGHTS = [
    {
      quote: '"MySQL triggers validate every mark entry between 0 and max marks and automatically assign grades from O down to F with full audit trails."',
      stat: '100%',
      sub: 'Database-enforced grade accuracy · trg_sp_before_insert'
    },
    {
      quote: '"Continuous 75% course attendance monitoring via SQL views surfaces at-risk students early across Faculty and Admin dashboards."',
      stat: '75%',
      sub: 'Automated eligibility compliance · at_risk_students'
    },
    {
      quote: '"Direct 50 MB study material hosting and assignment solution uploads protected by course enrollment and session role verification."',
      stat: '50 MB',
      sub: 'Path-normalized local disk vault · FileStorageService'
    }
  ];
  let slideIdx = 0;
  const slideBox = document.getElementById('quoteSlide');
  const qText = document.getElementById('quoteText');
  const qStat = document.getElementById('quoteStat');
  const qSub = document.getElementById('quoteSub');

  function showSlide(nextIdx) {
    slideIdx = (nextIdx + HIGHLIGHTS.length) % HIGHLIGHTS.length;
    const item = HIGHLIGHTS[slideIdx];
    if (!slideBox) return;
    slideBox.classList.add('swapping');
    setTimeout(() => {
      if (qText) qText.textContent = item.quote;
      if (qStat) qStat.textContent = item.stat;
      if (qSub) qSub.textContent = item.sub;
      slideBox.classList.remove('swapping');
    }, 180);
  }
  document.getElementById('carPrev')?.addEventListener('click', () => showSlide(slideIdx - 1));
  document.getElementById('carNext')?.addEventListener('click', () => showSlide(slideIdx + 1));

  // 8. Preserved Session Auth Guard
  try {
    const raw = sessionStorage.getItem('acadhub_user') || localStorage.getItem('acadhub_user');
    if (raw) {
      const u = JSON.parse(raw);
      if (u && u.role) {
        const r = String(u.role).toLowerCase();
        const target = r.includes('admin') ? 'admin.html' : r.includes('faculty') ? 'faculty.html' : 'student.html';
        ['navActionBtn', 'heroActionBtn', 'bottomActionBtn'].forEach(id => {
          const el = document.getElementById(id);
          if (el) {
            el.href = target;
            const sp = el.querySelector('span');
            if (sp) sp.textContent = 'Dashboard';
          }
        });
      }
    }
  } catch (e) {}
})();
