/* ==========================================================
   AAGAM LODARIA - PORTFOLIO WEBSITE
   Hyperspace Transitions, Neural Canvas, Audio Synth, 3D Tilt,
   Cyber Terminal CLI & Multi-Theme Engine
   ========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  let countersAnimated = false;
  const statNumbers = document.querySelectorAll('.hero-stat-number');

  // ==========================================
  // 1. NATIVE WEB AUDIO API SYNTHESIZER
  // (Zero external audio files needed!)
  // ==========================================
  let audioCtx = null;
  let soundEnabled = false;

  function initAudio() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playHoverBlip() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1320, audioCtx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.04);
    } catch (e) {}
  }

  function playClickLaser() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(1400, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(300, audioCtx.currentTime + 0.07);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.07);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.07);
    } catch (e) {}
  }

  function playWarpWhoosh() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(110, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.3);
      osc.frequency.exponentialRampToValueAtTime(70, audioCtx.currentTime + 0.7);
      gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
      gain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 0.25);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.7);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.7);
    } catch (e) {}
  }

  function playTerminalBeep() {
    if (!soundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(650, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.03);
    } catch (e) {}
  }

  function toggleSound() {
    initAudio();
    soundEnabled = !soundEnabled;
    updateSoundUI();
    if (soundEnabled) {
      playClickLaser();
    }
  }

  // ==========================================
  // 15. DYNAMIC INTERACTIVE SKILLS (TAB SWITCHING, SEARCH & MODAL)
  // ==========================================
  const skillFilterBar = document.getElementById('skillFilterBar');
  const skillCategories = document.querySelectorAll('.skill-category');
  const skillSearchInput = document.getElementById('skillSearchInput');
  const skillSearchClear = document.getElementById('skillSearchClear');
  const skillsNoResults = document.getElementById('skillsNoResults');
  const resetSkillSearchBtn = document.getElementById('resetSkillSearchBtn');

  let activeCategory = 'languages';

  function showSkillCategory(catName) {
    activeCategory = catName;

    // Update buttons
    if (skillFilterBar) {
      const filterBtns = skillFilterBar.querySelectorAll('.filter-btn');
      filterBtns.forEach(btn => {
        const matches = btn.getAttribute('data-category') === catName;
        btn.classList.toggle('active', matches);
      });
    }

    // Toggle categories so only the active one is shown
    skillCategories.forEach(card => {
      const category = card.getAttribute('data-category');
      if (category === catName) {
        card.style.display = 'flex';
        card.classList.add('revealed');
        card.style.animation = 'fade-in-up 0.35s ease forwards';
        const items = card.querySelectorAll('.skill-interactive-item');
        items.forEach(it => it.style.display = 'block');
      } else {
        card.style.display = 'none';
      }
    });

    if (skillsNoResults) skillsNoResults.style.display = 'none';
  }

  function applySkillSearch() {
    const query = skillSearchInput ? skillSearchInput.value.trim().toLowerCase() : '';
    let totalVisible = 0;

    if (!query) {
      showSkillCategory(activeCategory);
      return;
    }

    skillCategories.forEach(card => {
      const cardTitle = card.querySelector('h3') ? card.querySelector('h3').textContent.toLowerCase() : '';
      const items = card.querySelectorAll('.skill-interactive-item');
      let cardHasMatch = false;

      items.forEach(it => {
        const name = ((it.getAttribute('data-name') || '') + ' ' + it.querySelector('.skill-item-name').textContent).toLowerCase();
        const desc = (it.querySelector('.skill-item-desc') ? it.querySelector('.skill-item-desc').textContent : '').toLowerCase();
        if (name.includes(query) || desc.includes(query) || cardTitle.includes(query)) {
          it.style.display = 'block';
          cardHasMatch = true;
          totalVisible++;
        } else {
          it.style.display = 'none';
        }
      });

      if (cardHasMatch) {
        card.style.display = 'flex';
        card.classList.add('revealed');
      } else {
        card.style.display = 'none';
      }
    });

    if (skillsNoResults) {
      skillsNoResults.style.display = totalVisible === 0 ? 'block' : 'none';
    }
  }

  // Filter Buttons Click (Tab switching)
  if (skillFilterBar) {
    const filterBtns = skillFilterBar.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        playClickLaser();
        const cat = btn.getAttribute('data-category');
        if (skillSearchInput && skillSearchInput.value) {
          skillSearchInput.value = '';
          if (skillSearchClear) skillSearchClear.style.display = 'none';
        }
        if (cat) {
          showSkillCategory(cat);
        }
      });
    });
  }

  // Search Input Handler
  if (skillSearchInput) {
    skillSearchInput.addEventListener('input', () => {
      if (skillSearchClear) {
        skillSearchClear.style.display = skillSearchInput.value ? 'flex' : 'none';
      }
      applySkillSearch();
    });

    if (skillSearchClear) {
      skillSearchClear.addEventListener('click', () => {
        playClickLaser();
        skillSearchInput.value = '';
        skillSearchClear.style.display = 'none';
        showSkillCategory(activeCategory);
        skillSearchInput.focus();
      });
    }

    if (resetSkillSearchBtn) {
      resetSkillSearchBtn.addEventListener('click', () => {
        playClickLaser();
        skillSearchInput.value = '';
        if (skillSearchClear) skillSearchClear.style.display = 'none';
        showSkillCategory('languages');
      });
    }
  }

  const introSoundToggle = document.getElementById('introSoundToggle');
  const introSoundText = document.getElementById('introSoundText');
  const navSoundBtn = document.getElementById('navSoundBtn');
  const dockSoundBtn = document.getElementById('dockSoundBtn');

  function updateSoundUI() {
    const text = soundEnabled ? 'SFX: ON' : 'SFX: OFF';
    if (introSoundText) introSoundText.textContent = text;
    if (introSoundToggle) introSoundToggle.classList.toggle('active', soundEnabled);
    if (navSoundBtn) navSoundBtn.classList.toggle('active', soundEnabled);
    if (dockSoundBtn) {
      dockSoundBtn.classList.toggle('active', soundEnabled);
      dockSoundBtn.querySelector('.dock-icon').textContent = soundEnabled ? '🔊' : '🔇';
    }
  }

  if (introSoundToggle) introSoundToggle.addEventListener('click', toggleSound);
  if (navSoundBtn) navSoundBtn.addEventListener('click', toggleSound);
  if (dockSoundBtn) dockSoundBtn.addEventListener('click', toggleSound);


  // ==========================================
  // 2. INTERACTIVE BACKGROUND NEURAL CANVAS
  // ==========================================
  const neuroCanvas = document.getElementById('neuroCanvas');
  const ctx = neuroCanvas ? neuroCanvas.getContext('2d') : null;
  let width = neuroCanvas ? (neuroCanvas.width = window.innerWidth) : window.innerWidth;
  let height = neuroCanvas ? (neuroCanvas.height = window.innerHeight) : window.innerHeight;

  let mouse = { x: width / 2, y: height / 2, moved: false };
  let warpSpeed = false;
  let particles = [];
  const PARTICLE_COUNT = width < 768
    ? Math.min(25, Math.floor((width * height) / 22000))
    : Math.min(50, Math.floor((width * height) / 18000));

  window.addEventListener('resize', () => {
    width = window.innerWidth;
    height = window.innerHeight;
    if (neuroCanvas) {
      neuroCanvas.width = width;
      neuroCanvas.height = height;
    }
  });

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.9;
      this.vy = (Math.random() - 0.5) * 0.9;
      this.radius = Math.random() * 2 + 1;
      this.alpha = Math.random() * 0.6 + 0.2;
    }
    update() {
      if (warpSpeed) {
        // Hyperspace radial streak
        const dx = this.x - width / 2;
        const dy = this.y - height / 2;
        this.x += dx * 0.08;
        this.y += dy * 0.08;
        if (this.x < 0 || this.x > width || this.y < 0 || this.y > height) {
          this.x = width / 2 + (Math.random() - 0.5) * 80;
          this.y = height / 2 + (Math.random() - 0.5) * 80;
        }
      } else {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce on borders
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Repel from cursor
        if (mouse.moved) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const force = (120 - dist) / 120;
            this.x -= (dx / dist) * force * 3;
            this.y -= (dy / dist) * force * 3;
          }
        }
      }
    }
    draw() {
      if (!ctx) return;
      ctx.beginPath();
      if (warpSpeed) {
        // Draw star trail
        const dx = (this.x - width / 2) * 0.15;
        const dy = (this.y - height / 2) * 0.15;
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - dx, this.y - dy);
        ctx.strokeStyle = `rgba(139, 92, 246, ${this.alpha * 1.5})`;
        ctx.lineWidth = this.radius * 1.2;
        ctx.stroke();
      } else {
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(167, 139, 250, ${this.alpha})`;
        ctx.fill();
      }
    }
  }

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    particles.push(new Particle());
  }

  function renderNeuro() {
    if (!ctx) return;
    ctx.clearRect(0, 0, width, height);

    // Connect particles (squared distance check avoids unnecessary sqrt)
    if (!warpSpeed) {
      const maxDistSq = 130 * 130;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distSq = dx * dx + dy * dy;

          if (distSq < maxDistSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / 130) * 0.22;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(renderNeuro);
  }
  if (neuroCanvas && ctx) renderNeuro();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.moved = true;
  });


  // ==========================================
  // 3. DYNAMIC FLUID MAGNETIC CURSOR
  // ==========================================
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');

  let curX = -100, curY = -100;
  let ringX = -100, ringY = -100;

  window.addEventListener('mousemove', (e) => {
    curX = e.clientX;
    curY = e.clientY;
    if (cursorDot) {
      cursorDot.style.left = `${curX}px`;
      cursorDot.style.top = `${curY}px`;
    }
  });

  function renderCursorRing() {
    ringX += (curX - ringX) * 0.16;
    ringY += (curY - ringY) * 0.16;
    if (cursorRing) {
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
    }
    requestAnimationFrame(renderCursorRing);
  }
  renderCursorRing();

  // Hover detection for magnetic cursor
  const interactiveElements = document.querySelectorAll(
    'a, button, .project-card, .skill-tag, .orbit-badge, .nav-logo, .hero-photo'
  );

  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (cursorRing) cursorRing.classList.add('hover-active');
      playHoverBlip();
    });
    el.addEventListener('mouseleave', () => {
      if (cursorRing) cursorRing.classList.remove('hover-active');
    });
  });

  // Click shockwave ripple
  window.addEventListener('click', (e) => {
    playClickLaser();
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });


  // ==========================================
  // 4. HYPERSPACE CYBER-GATE INTRO SEQUENCER
  // ==========================================
  const introScreen = document.getElementById('introScreen');
  const introTextWrapper = document.getElementById('introTextWrapper');
  const introLetters = document.querySelectorAll('.intro-letter');
  const introLineTop = document.getElementById('introLineTop');
  const introLineBottom = document.getElementById('introLineBottom');
  const introSubtitle = document.getElementById('introSubtitle');
  const introLoaderFill = document.getElementById('introLoaderFill');
  const introPhotoWrapper = document.getElementById('introPhotoWrapper');
  const introPhoto = document.getElementById('introPhoto');
  const introBioTag = document.getElementById('introBioTag');
  const introPhotoName = document.getElementById('introPhotoName');
  const introPhotoRole = document.getElementById('introPhotoRole');
  const introShockwave = document.getElementById('introShockwave');
  const introSkip = document.getElementById('introSkip');
  const introFps = document.getElementById('introFps');

  if (introScreen) {
    document.body.classList.add('intro-active');
  }

  // Real-time FPS ticker for the cyber HUD
  let lastFrameTime = performance.now();
  let frameCount = 0;
  function updateFps() {
    frameCount++;
    const now = performance.now();
    if (now - lastFrameTime >= 1000) {
      const fps = Math.round((frameCount * 1000) / (now - lastFrameTime));
      if (introFps) introFps.textContent = fps;
      frameCount = 0;
      lastFrameTime = now;
    }
    if (introScreen && !introScreen.classList.contains('phase-exit')) {
      requestAnimationFrame(updateFps);
    }
  }
  requestAnimationFrame(updateFps);

  // Scrambler text decoding effect
  function scrambleText(element, finalText, duration = 1200) {
    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*!<>~';
    const startTime = performance.now();

    function update() {
      const elapsed = performance.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const settledCount = Math.floor(progress * finalText.length);

      let output = '';
      for (let i = 0; i < finalText.length; i++) {
        if (i < settledCount) {
          output += finalText[i];
        } else if (finalText[i] === ' ') {
          output += ' ';
        } else {
          output += chars[Math.floor(Math.random() * chars.length)];
        }
      }
      element.textContent = output;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }
    requestAnimationFrame(update);
  }

  let introTimeouts = [];

  function startIntroSequence() {
    // Stage 1: Full "PORTFOLIO" 3D chromatic assembly animation
    introLetters.forEach((letter, idx) => {
      const t = setTimeout(() => {
        letter.classList.add('animate');
        playTerminalBeep();
      }, 350 + idx * 85);
      introTimeouts.push(t);
    });

    // Expand neon accent lines
    introTimeouts.push(setTimeout(() => {
      if (introLineTop) introLineTop.classList.add('visible');
      if (introLineBottom) introLineBottom.classList.add('visible');
    }, 1100));

    // Scramble decode subtitle & fill loading meter
    introTimeouts.push(setTimeout(() => {
      if (introSubtitle) {
        introSubtitle.classList.add('visible');
        scrambleText(introSubtitle, 'AAGAM LODARIA', 950);
      }
      if (introLoaderFill) introLoaderFill.style.width = '100%';
    }, 1250));

    // Appear immediately after the PORTFOLIO animation finishes (no extra wait)
    introTimeouts.push(setTimeout(() => {
      exitIntro();
    }, 2300));
  }

  function exitIntro() {
    // Clear any queued sequence steps
    introTimeouts.forEach(clearTimeout);
    introTimeouts = [];

    warpSpeed = false;

    if (introScreen) {
      introScreen.style.pointerEvents = 'none';
      introScreen.style.display = 'none';
    }

    // Unlock page immediately so there is zero freeze
    document.body.classList.remove('intro-active');
    animateCounters();
  }

  if (introSkip) introSkip.addEventListener('click', exitIntro);

  // Start sequence if on home page
  if (introScreen) {
    startIntroSequence();
  } else {
    animateCounters();
  }

  // Replay Intro Button in Dock
  const dockReplayBtn = document.getElementById('dockReplayBtn');
  if (dockReplayBtn) {
    dockReplayBtn.addEventListener('click', () => {
      if (!introScreen) {
        window.location.href = 'index.html?replay=1';
        return;
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      document.body.classList.add('intro-active');

      introScreen.style.display = 'flex';
      introScreen.classList.remove('phase-exit');
      if (introShockwave) introShockwave.classList.remove('trigger');

      if (introTextWrapper) introTextWrapper.classList.remove('fade-out');
      introLetters.forEach(l => l.classList.remove('animate'));
      if (introLineTop) introLineTop.classList.remove('visible');
      if (introLineBottom) introLineBottom.classList.remove('visible');
      if (introSubtitle) introSubtitle.classList.remove('visible');
      if (introLoaderFill) introLoaderFill.style.width = '0%';
      if (introPhotoWrapper) introPhotoWrapper.classList.remove('visible');
      if (introPhoto) introPhoto.classList.remove('visible');
      if (introBioTag) introBioTag.classList.remove('visible');
      if (introPhotoName) introPhotoName.classList.remove('visible');
      if (introPhotoRole) introPhotoRole.classList.remove('visible');

      startIntroSequence();
    });
  }


  // ==========================================
  // 5. HERO TYPING EFFECT
  // ==========================================
  const typedTextEl = document.getElementById('typedText');
  const roles = [
    'Software Engineering',
    'Full Stack Development',
    'Data Analytics',
    'Generative AI & LLM Engineering',
    'AI & Machine Learning',
    'Data Science',
    'Data Engineering',
    'Cloud Engineering',
    'Cybersecurity',
    'Software Architecture',
    'MLOps',
    'DevOps Engineering',
    'Site Reliability Engineering (SRE)',
    'Backend Engineering',
    'Blockchain Development'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 90;

  function typeEffect() {
    if (!typedTextEl) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 45;
    } else {
      typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      typingSpeed = 2200;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 350;
    }

    setTimeout(typeEffect, typingSpeed);
  }
  typeEffect();


  // ==========================================
  // 6. 3D SPOTLIGHT REFLECTION & TILT ON CARDS
  // ==========================================
  const tiltCards = document.querySelectorAll('.portal-card, .skill-category, .about-detail-item, .project-card');

  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Update CSS variables for mouse spotlight beam
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D perspective rotation
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });


  // ==========================================
  // 7. HERO ORBITING BADGES 3D PARALLAX
  // ==========================================
  const heroPhotoWrapper = document.getElementById('heroPhotoWrapper');
  const orbitBadges = document.querySelectorAll('.orbit-badge');

  if (heroPhotoWrapper) {
    document.addEventListener('mousemove', (e) => {
      const xNorm = (e.clientX / window.innerWidth - 0.5) * 2;
      const yNorm = (e.clientY / window.innerHeight - 0.5) * 2;

      orbitBadges.forEach(badge => {
        const factor = parseFloat(badge.getAttribute('data-parallax') || 20);
        badge.style.transform = `translate(${xNorm * factor}px, ${yNorm * factor}px)`;
      });
    });
  }


  // ==========================================
  // 8. STATS COUNTER ANIMATION
  // ==========================================



  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    statNumbers.forEach(stat => {
      const target = parseInt(stat.getAttribute('data-count') || '0', 10);
      const duration = 2000;
      const start = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);

        stat.textContent = current + '+';

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }
      requestAnimationFrame(updateCounter);
    });
  }


  // ==========================================
  // 9. NAVBAR & SCROLL PROGRESS
  // ==========================================
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');

  // Multi-page aware active link highlighter
  function setActiveNavLink() {
    let currentFile = window.location.pathname.split('/').pop().split('?')[0].split('#')[0];
    if (!currentFile || currentFile === '' || currentFile === '/') {
      currentFile = 'index.html';
    }

    const allLinks = document.querySelectorAll('.nav-link, .nav-dropdown-link');
    let dropdownChildActive = false;

    allLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (!href) return;
      const targetFile = href.split('/').pop().split('?')[0].split('#')[0];
      if (targetFile === currentFile) {
        link.classList.add('active');
        if (link.classList.contains('nav-dropdown-link')) {
          dropdownChildActive = true;
        }
      } else if (!href.startsWith('#')) {
        link.classList.remove('active');
      }
    });

    const dropBtn = document.querySelector('.nav-dropdown-btn');
    if (dropBtn) {
      if (dropdownChildActive) {
        dropBtn.classList.add('active');
      } else {
        dropBtn.classList.remove('active');
      }
    }
  }
  setActiveNavLink();

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    if (navbar) {
      if (scrollY > 50) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }

    if (scrollProgress) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${scrollPercent}%`;
    }
  }, { passive: true });

  // Mobile menu toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMobileNav() {
    if (navToggle) navToggle.classList.toggle('active');
    if (navLinks) navLinks.classList.toggle('active');
    if (navOverlay) navOverlay.classList.toggle('active');
  }

  if (navToggle) navToggle.addEventListener('click', toggleMobileNav);
  if (navOverlay) navOverlay.addEventListener('click', toggleMobileNav);
  document.querySelectorAll('.nav-link, .nav-dropdown-link').forEach(link => {
    link.addEventListener('click', () => {
      if (navLinks && navLinks.classList.contains('active')) toggleMobileNav();
    });
  });

  // Smooth anchor scrolling for in-page anchors
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (!href || href === '#' || href === '') return;
      try {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const offset = 80;
          const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top: targetPos, behavior: 'smooth' });
        }
      } catch (err) {}
    });
  });

  // Scroll reveal — force reveal immediately for all elements (guarantees visibility on all pages)
  const revealElements = document.querySelectorAll('.reveal');
  revealElements.forEach(el => {
    el.classList.add('revealed');
  });

  // Also observe for staggered animation on scroll if desired
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -20px 0px' });
    revealElements.forEach(el => revealObserver.observe(el));
  }


  // ==========================================
  // 10. MULTI-THEME NEBULA SWITCHER
  // ==========================================
  const dockThemeBtn = document.getElementById('dockThemeBtn');
  const themeDropdown = document.getElementById('themeDropdown');
  const dockThemeLabel = document.getElementById('dockThemeLabel');
  const themeOpts = document.querySelectorAll('.theme-opt');

  const themes = ['violet', 'cyan', 'matrix', 'blaze'];
  const themeNames = {
    violet: 'Violet',
    cyan: 'Cyan',
    matrix: 'Matrix',
    blaze: 'Blaze'
  };

  function setTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    if (dockThemeLabel) dockThemeLabel.textContent = themeNames[theme] || 'Theme';
    themeOpts.forEach(opt => {
      opt.classList.toggle('active', opt.getAttribute('data-theme') === theme);
    });
    try { localStorage.setItem('aagam_theme', theme); } catch (e) {}
    playClickLaser();
  }

  if (dockThemeBtn && themeDropdown) {
    dockThemeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      themeDropdown.classList.toggle('open');
    });

    document.addEventListener('click', () => {
      themeDropdown.classList.remove('open');
    });
  }

  themeOpts.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const selected = opt.getAttribute('data-theme');
      setTheme(selected);
      if (themeDropdown) themeDropdown.classList.remove('open');
    });
  });

  // Restore saved theme
  let savedTheme = null;
  try { savedTheme = localStorage.getItem('aagam_theme'); } catch (e) {}
  if (savedTheme && themes.includes(savedTheme)) {
    setTheme(savedTheme);
  }


  // ==========================================
  // 11. MATRIX CODE RAIN (Easter Egg Engine)
  // ==========================================
  const matrixCanvas = document.getElementById('matrixCanvas');
  const mCtx = matrixCanvas ? matrixCanvas.getContext('2d') : null;
  let matrixActive = false;
  let matrixInterval = null;

  function toggleMatrixRain(forceState) {
    matrixActive = forceState !== undefined ? forceState : !matrixActive;
    if (matrixCanvas) {
      matrixCanvas.classList.toggle('active', matrixActive);
    }
    if (matrixActive) {
      startMatrixRain();
    } else {
      clearInterval(matrixInterval);
    }
  }

  function startMatrixRain() {
    if (!matrixCanvas || !mCtx) return;
    matrixCanvas.width = window.innerWidth;
    matrixCanvas.height = window.innerHeight;

    const chars = '01ABCDEFGHIJKLMNOPQRSTUVWXYZｦｱｳｴｵｶｷｹｺｻｼｽｾｿﾀﾂﾃﾅﾆﾇﾈﾊﾋﾎﾏﾐﾑﾒﾓﾔﾕﾗﾘﾜ';
    const fontSize = 16;
    const columns = Math.floor(matrixCanvas.width / fontSize);
    const drops = Array(columns).fill(1);

    clearInterval(matrixInterval);
    matrixInterval = setInterval(() => {
      mCtx.fillStyle = 'rgba(3, 8, 4, 0.08)';
      mCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

      mCtx.fillStyle = '#34d399';
      mCtx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        mCtx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > matrixCanvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 33);
  }


  // ==========================================
  // 12. INTERACTIVE CYBER TERMINAL (CLI)
  // ==========================================
  const terminalModal = document.getElementById('terminalModal');
  const dockTerminalBtn = document.getElementById('dockTerminalBtn');
  const termCloseBtn = document.getElementById('termCloseBtn');
  const termInput = document.getElementById('termInput');
  const termHistory = document.getElementById('termHistory');

  function openTerminal() {
    if (terminalModal) {
      terminalModal.classList.add('open');
      playClickLaser();
      if (termInput) setTimeout(() => termInput.focus(), 100);
    }
  }

  function closeTerminal() {
    if (terminalModal) {
      terminalModal.classList.remove('open');
      playClickLaser();
    }
  }

  if (dockTerminalBtn) dockTerminalBtn.addEventListener('click', openTerminal);
  if (termCloseBtn) termCloseBtn.addEventListener('click', closeTerminal);

  if (terminalModal) {
    terminalModal.addEventListener('click', (e) => {
      if (e.target === terminalModal) closeTerminal();
    });
  }

  // CLI Command processor
  const cliCommands = {
    help: () => [
      '⚡ AVAILABLE SYSTEM COMMANDS:',
      '  about         - View personal bio & philosophy',
      '  skills        - Inspect verified tech stack & skill meters',
      '  projects      - Inspect featured projects (CodeBot v3)',
      '  resume        - View interactive Curriculum Vitae',
      '  contact       - Display direct email & LinkedIn credentials',
      '  goto <page>   - Navigate to page (about, skills, projects, resume, contact, home)',
      '  theme <val>   - Shift theme (violet | cyan | matrix | blaze)',
      '  matrix        - Toggle holographic digital code rain',
      '  sfx           - Toggle native audio synthesis',
      '  clear         - Clear terminal window',
      '  exit          - Close terminal'
    ],
    about: () => [
      '✦ IDENTITY: Aagam Lodaria',
      '✦ FOCUS: Software Engineering · AI · Data · Cloud',
      '✦ BIO: Passionate about technology, scalable systems, and building digital experiences that provide real value.',
      '✦ PHILOSOPHY: "Stay curious, keep building, and never stop growing."',
      '  (Type "goto about" to open full page)'
    ],
    skills: () => [
      '⚡ CORE TECH ARSENAL:',
      '  [LANGUAGES]    C, C++, Java, Python, JavaScript (ES6+)',
      '  [FRONTEND]     HTML5, CSS3, Modern UI, React Patterns',
      '  [DATA & DB]    SQL, MySQL, DBMS, Data Modeling',
      '  [CS CORE]      DSA, OOP, Operating Systems, Computer Networks',
      '  [TOOLS]        Git, GitHub, Linux CLI, VS Code',
      '  (Type "goto skills" to open full interactive page)'
    ],
    projects: () => [
      '🤖 FEATURED PROJECT: CodeBot v3',
      '  - Native AI Coding Assistant & Static Security Engine',
      '  - Dual-Tier Inference (Deterministic Regex + Local Llama 3.2:3b LLM)',
      '  - Static CWE Security Audit Scanner (CWE-798, CWE-95, CWE-89, etc.)',
      '  - Full Stack React 19 / Next.js / TypeScript / JWT Session Auth',
      '  (Type "goto projects" to open full project page)'
    ],
    journey: () => [
      '🤖 Engineering journey has transitioned to Featured Projects!',
      '  (Type "goto projects" to open CodeBot v3)'
    ],
    resume: () => [
      '📄 CURRICULUM VITAE:',
      '  - Full Engineering Profile & Credentials',
      '  - Academic Background & Technical Skills',
      '  (Type "goto resume" to open full CV)'
    ],
    contact: () => [
      '📬 DIRECT CONTACT CHANNELS:',
      '  Email:    aagam7854@gmail.com',
      '  LinkedIn: https://www.linkedin.com/in/aagam-lodaria-b747863a8',
      '  Status:   Open to technology and engineering opportunities',
      '  (Type "goto contact" to open contact console)'
    ],
    matrix: () => {
      toggleMatrixRain();
      return [`[SYSTEM] Matrix code rain: ${matrixActive ? 'ACTIVATED' : 'DEACTIVATED'}`];
    },
    sfx: () => {
      toggleSound();
      return [`[SYSTEM] Sci-Fi audio synthesis: ${soundEnabled ? 'ENABLED' : 'DISABLED'}`];
    },
    clear: () => {
      if (termHistory) termHistory.innerHTML = '';
      return [];
    },
    exit: () => {
      closeTerminal();
      return ['Closing session...'];
    }
  };

  if (termInput) {
    termInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const rawInput = termInput.value.trim();
        if (!rawInput) return;

        playTerminalBeep();

        // Echo command
        const cmdLine = document.createElement('div');
        cmdLine.className = 'term-output-line cmd';
        cmdLine.textContent = `aagam@dev:~$ ${rawInput}`;
        termHistory.appendChild(cmdLine);

        const parts = rawInput.split(' ');
        const mainCmd = parts[0].toLowerCase();
        const arg = parts[1] ? parts[1].toLowerCase() : null;

        if ((mainCmd === 'goto' || mainCmd === 'cd') && arg) {
          const pageMap = {
            'home': 'index.html',
            'index': 'index.html',
            'about': 'about.html',
            'skills': 'skills.html',
            'projects': 'projects.html',
            'project': 'projects.html',
            'codebot': 'projects.html',
            'experience': 'projects.html',
            'journey': 'projects.html',
            'resume': 'resume.html',
            'cv': 'resume.html',
            'contact': 'contact.html'
          };

          if (pageMap[arg]) {
            const res = document.createElement('div');
            res.className = 'term-output-line success';
            res.textContent = `[NAVIGATING] Routing to ${pageMap[arg]}...`;
            termHistory.appendChild(res);
            setTimeout(() => {
              window.location.href = pageMap[arg];
            }, 400);
          } else {
            const res = document.createElement('div');
            res.className = 'term-output-line error';
            res.textContent = `Unknown destination "${arg}". Available: ${Object.keys(pageMap).join(', ')}`;
            termHistory.appendChild(res);
          }
        } else if (mainCmd === 'theme' && arg) {
          if (themes.includes(arg)) {
            setTheme(arg);
            const res = document.createElement('div');
            res.className = 'term-output-line success';
            res.textContent = `[THEME] Switched to ${themeNames[arg]} Nebula.`;
            termHistory.appendChild(res);
          } else {
            const res = document.createElement('div');
            res.className = 'term-output-line error';
            res.textContent = `Unknown theme "${arg}". Valid options: ${themes.join(', ')}`;
            termHistory.appendChild(res);
          }
        } else if (cliCommands[mainCmd]) {
          const lines = cliCommands[mainCmd]();
          lines.forEach(text => {
            const outLine = document.createElement('div');
            outLine.className = 'term-output-line';
            outLine.textContent = text;
            termHistory.appendChild(outLine);
          });
        } else {
          const errLine = document.createElement('div');
          errLine.className = 'term-output-line error';
          errLine.textContent = `command not found: "${mainCmd}". Type "help" for a list of commands.`;
          termHistory.appendChild(errLine);
        }

        termInput.value = '';
        const body = document.getElementById('terminalBody');
        if (body) body.scrollTop = body.scrollHeight;
      }
    });
  }


  // ==========================================
  // 13. CONTACT FORM SUBMISSION
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formSubmit = document.getElementById('formSubmit');

  if (contactForm && formSubmit) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      playClickLaser();

      const originalHTML = formSubmit.innerHTML;
      formSubmit.innerHTML = `
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;">
          <circle cx="12" cy="12" r="10" stroke-dasharray="60" stroke-dashoffset="20"/>
        </svg>
        Transmitting...
      `;
      formSubmit.disabled = true;

      setTimeout(() => {
        formSubmit.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
          Signal Received!
        `;
        formSubmit.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        setTimeout(() => {
          formSubmit.innerHTML = originalHTML;
          formSubmit.disabled = false;
          formSubmit.style.background = '';
          contactForm.reset();
        }, 3200);
      }, 1400);
    });
  }


  // ==========================================
  // 14. 1-CLICK COPY EMAIL TO CLIPBOARD
  // ==========================================
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      const email = copyEmailBtn.getAttribute('data-email') || 'aagam7854@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        playClickLaser();
        const origText = copyEmailBtn.innerHTML;
        copyEmailBtn.innerHTML = '<span>✓ Copied!</span>';
        copyEmailBtn.style.borderColor = '#10b981';
        copyEmailBtn.style.color = '#34d399';

        setTimeout(() => {
          copyEmailBtn.innerHTML = origText;
          copyEmailBtn.style.borderColor = '';
          copyEmailBtn.style.color = '';
        }, 2500);
      }).catch(() => {
        window.location.href = `mailto:${email}`;
      });
    });
  }


  // Interactive Skill Spotlight Modal
  const skillModalBackdrop = document.getElementById('skillModalBackdrop');
  const skillModalClose = document.getElementById('skillModalClose');
  const skillModalDismissBtn = document.getElementById('skillModalDismissBtn');
  const skillModalTitle = document.getElementById('skillModalTitle');
  const skillModalMeta = document.getElementById('skillModalMeta');
  const skillModalBar = document.getElementById('skillModalBar');
  const skillModalDesc = document.getElementById('skillModalDesc');

  function openSkillModal(item) {
    const name = item.getAttribute('data-name') || 'Technology';
    const level = item.getAttribute('data-level') || 'Proficient';
    const pct = item.getAttribute('data-pct') || '85';
    const desc = item.getAttribute('data-desc') || 'Deep theoretical grounding and practical application experience in software engineering.';

    if (skillModalTitle) skillModalTitle.textContent = name;
    if (skillModalMeta) skillModalMeta.textContent = `${pct}% · ${level} Level`;
    if (skillModalBar) skillModalBar.style.width = `${pct}%`;
    if (skillModalDesc) skillModalDesc.textContent = desc;

    if (skillModalBackdrop) {
      skillModalBackdrop.classList.add('active');
      document.body.style.overflow = 'hidden';
      playWarpWhoosh();
    }
  }

  function closeSkillModal() {
    if (skillModalBackdrop) {
      skillModalBackdrop.classList.remove('active');
      document.body.style.overflow = '';
      playClickLaser();
    }
  }

  document.querySelectorAll('.skill-interactive-item').forEach(item => {
    item.addEventListener('click', () => openSkillModal(item));
  });

  if (skillModalClose) skillModalClose.addEventListener('click', closeSkillModal);
  if (skillModalDismissBtn) skillModalDismissBtn.addEventListener('click', closeSkillModal);
  if (skillModalBackdrop) {
    skillModalBackdrop.addEventListener('click', (e) => {
      if (e.target === skillModalBackdrop) closeSkillModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && skillModalBackdrop && skillModalBackdrop.classList.contains('active')) {
      closeSkillModal();
    }
  });


  // ==========================================
  // 16. SYNTH PAD EXPERIMENT (lab.html)
  // ==========================================
  const synthPadBtns = document.querySelectorAll('.synth-pad-btn');
  synthPadBtns.forEach(pad => {
    pad.addEventListener('click', () => {
      initAudio();
      if (!audioCtx) return;

      const freq = parseFloat(pad.getAttribute('data-freq') || '440');
      const waveType = pad.getAttribute('data-type') || 'sine';

      try {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = waveType;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);

        pad.style.transform = 'scale(0.96)';
        setTimeout(() => pad.style.transform = '', 150);
      } catch (e) {}
    });
  });


  // ==========================================
  // 17. PLAYABLE ARCADE MINI-GAME (Quantum Pulse)
  // ==========================================
  const gameCanvas = document.getElementById('gameCanvas');
  const gameOverlay = document.getElementById('gameOverlay');
  const gameOverlayTitle = document.getElementById('gameOverlayTitle');
  const gameOverlayDesc = document.getElementById('gameOverlayDesc');
  const gameStartBtn = document.getElementById('gameStartBtn');
  const gameScoreEl = document.getElementById('gameScore');
  const gameHighScoreEl = document.getElementById('gameHighScore');

  if (gameCanvas) {
    const gCtx = gameCanvas.getContext('2d');
    let gWidth = (gameCanvas.width = gameCanvas.offsetWidth || 800);
    let gHeight = (gameCanvas.height = 440);

    window.addEventListener('resize', () => {
      if (gameCanvas.offsetWidth) {
        gWidth = gameCanvas.width = gameCanvas.offsetWidth;
      }
    });

    let gameActive = false;
    let score = 0;
    let highScore = parseInt(localStorage.getItem('aagam_game_highscore') || '0', 10);
    if (gameHighScoreEl) gameHighScoreEl.textContent = highScore;

    // Player Ship
    const player = {
      x: gWidth / 2,
      y: gHeight - 45,
      radius: 16,
      targetX: gWidth / 2
    };

    let enemies = [];
    let items = [];
    let sparks = [];
    let enemySpawnCounter = 0;

    gameCanvas.addEventListener('mousemove', (e) => {
      const rect = gameCanvas.getBoundingClientRect();
      player.targetX = e.clientX - rect.left;
    });

    function spawnEnemy() {
      const size = Math.random() * 20 + 12;
      enemies.push({
        x: Math.random() * (gWidth - size * 2) + size,
        y: -size,
        radius: size,
        speed: Math.random() * 2.5 + 2 + (score * 0.05),
        color: '#ef4444'
      });
    }

    function spawnItem() {
      items.push({
        x: Math.random() * (gWidth - 40) + 20,
        y: -15,
        radius: 10,
        speed: 2.2,
        color: '#10b981'
      });
    }

    function createSparks(x, y, color) {
      for (let i = 0; i < 16; i++) {
        sparks.push({
          x, y,
          vx: (Math.random() - 0.5) * 8,
          vy: (Math.random() - 0.5) * 8,
          alpha: 1,
          color
        });
      }
    }

    function startArcadeGame() {
      initAudio();
      playWarpWhoosh();
      score = 0;
      enemies = [];
      items = [];
      sparks = [];
      enemySpawnCounter = 0;
      if (gameScoreEl) gameScoreEl.textContent = '0';
      if (gameOverlay) gameOverlay.classList.add('hidden');
      gameActive = true;
      requestAnimationFrame(gameLoop);
    }

    function gameOver() {
      gameActive = false;
      playClickLaser();
      if (score > highScore) {
        highScore = score;
        localStorage.setItem('aagam_game_highscore', highScore);
        if (gameHighScoreEl) gameHighScoreEl.textContent = highScore;
      }
      if (gameOverlayTitle) gameOverlayTitle.textContent = 'MISSION TERMINATED';
      if (gameOverlayDesc) gameOverlayDesc.innerHTML = `Final Score: <strong style="color:var(--accent-cyan);">${score}</strong> · Best: ${highScore}`;
      if (gameStartBtn) gameStartBtn.textContent = '↻ REBOOT MISSION';
      if (gameOverlay) gameOverlay.classList.remove('hidden');
    }

    function gameLoop() {
      if (!gameActive) return;

      gCtx.fillStyle = 'rgba(3, 3, 10, 0.28)';
      gCtx.fillRect(0, 0, gWidth, gHeight);

      // Smooth player movement
      player.x += (player.targetX - player.x) * 0.2;
      // Clamp bounds
      if (player.x < player.radius) player.x = player.radius;
      if (player.x > gWidth - player.radius) player.x = gWidth - player.radius;

      // Draw player ship
      gCtx.save();
      gCtx.translate(player.x, player.y);
      gCtx.beginPath();
      gCtx.moveTo(0, -player.radius - 4);
      gCtx.lineTo(-player.radius, player.radius);
      gCtx.lineTo(player.radius, player.radius);
      gCtx.closePath();
      gCtx.fillStyle = '#06b6d4';
      gCtx.shadowColor = '#06b6d4';
      gCtx.shadowBlur = 15;
      gCtx.fill();
      gCtx.restore();

      // Spawn obstacles
      enemySpawnCounter++;
      if (enemySpawnCounter % 45 === 0) spawnEnemy();
      if (enemySpawnCounter % 140 === 0) spawnItem();

      // Update & draw enemies
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        e.y += e.speed;

        gCtx.beginPath();
        gCtx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
        gCtx.fillStyle = e.color;
        gCtx.shadowColor = '#ef4444';
        gCtx.shadowBlur = 12;
        gCtx.fill();

        // Check collision with player
        const dx = e.x - player.x;
        const dy = e.y - player.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < e.radius + player.radius) {
          createSparks(player.x, player.y, '#ef4444');
          gameOver();
          return;
        }

        // Passed screen
        if (e.y > gHeight + e.radius) {
          enemies.splice(i, 1);
          score += 5;
          if (gameScoreEl) gameScoreEl.textContent = score;
        }
      }

      // Update & draw energy items
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.speed;

        gCtx.beginPath();
        gCtx.arc(it.x, it.y, it.radius, 0, Math.PI * 2);
        gCtx.fillStyle = it.color;
        gCtx.shadowColor = '#10b981';
        gCtx.shadowBlur = 15;
        gCtx.fill();

        // Check collection
        const dx = it.x - player.x;
        const dy = it.y - player.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < it.radius + player.radius) {
          createSparks(it.x, it.y, '#34d399');
          items.splice(i, 1);
          score += 25;
          playHoverBlip();
          if (gameScoreEl) gameScoreEl.textContent = score;
          continue;
        }

        if (it.y > gHeight + it.radius) {
          items.splice(i, 1);
        }
      }

      // Update & draw sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= 0.04;

        if (sp.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        gCtx.fillStyle = sp.color;
        gCtx.globalAlpha = sp.alpha;
        gCtx.beginPath();
        gCtx.arc(sp.x, sp.y, 2.5, 0, Math.PI * 2);
        gCtx.fill();
        gCtx.globalAlpha = 1;
      }

      requestAnimationFrame(gameLoop);
    }

    if (gameStartBtn) {
      gameStartBtn.addEventListener('click', startArcadeGame);
    }
  }

  // ==========================================
  // 16. 3D INTERACTIVE STARFIELD & WIREFRAME
  // ==========================================
  const hero3dCanvas = document.getElementById('hero3dCanvas');
  if (hero3dCanvas) {
    const hCtx = hero3dCanvas.getContext('2d');
    let hW = 0;
    let hH = 0;
    const starCount = window.innerWidth < 768 ? 55 : 95;
    const stars = [];
    const shootingStars = [];

    function resizeHeroCanvas() {
      const parent = hero3dCanvas.parentElement;
      hW = hero3dCanvas.width = parent ? parent.clientWidth : window.innerWidth;
      hH = hero3dCanvas.height = parent ? parent.clientHeight : window.innerHeight;
    }
    resizeHeroCanvas();
    window.addEventListener('resize', resizeHeroCanvas);

    for (let i = 0; i < starCount; i++) {
      stars.push({
        x: (Math.random() - 0.5) * 1600,
        y: (Math.random() - 0.5) * 1000,
        z: Math.random() * 900 + 100
      });
    }

    // 3D Icosahedron vertices & edges (12 vertices, 30 edges — ultra-fast)
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVerts = [
      [-1,  phi, 0], [ 1,  phi, 0], [-1, -phi, 0], [ 1, -phi, 0],
      [ 0, -1,  phi], [ 0,  1,  phi], [ 0, -1, -phi], [ 0,  1, -phi],
      [ phi, 0, -1], [ phi, 0,  1], [-phi, 0, -1], [-phi, 0,  1]
    ];
    const icoEdges = [
      [0,1],[0,5],[0,7],[0,10],[0,11],
      [1,5],[1,7],[1,8],[1,9],
      [2,3],[2,4],[2,6],[2,10],[2,11],
      [3,4],[3,6],[3,8],[3,9],
      [4,5],[4,9],[4,11],[5,9],[5,11],
      [6,7],[6,8],[6,10],[7,8],[7,10],
      [8,9],[10,11]
    ];

    let rotX = 0.25;
    let rotY = 0.4;
    let targetTiltX = 0;
    let targetTiltY = 0;

    window.addEventListener('mousemove', (e) => {
      targetTiltX = ((e.clientY / window.innerHeight) - 0.5) * 0.4;
      targetTiltY = ((e.clientX / window.innerWidth) - 0.5) * 0.4;
    }, { passive: true });

    function spawnShootingStar() {
      if (shootingStars.length < 2 && Math.random() < 0.015) {
        shootingStars.push({
          x: Math.random() * hW * 0.8 + hW * 0.1,
          y: Math.random() * hH * 0.35,
          vx: 7 + Math.random() * 5,
          vy: 3 + Math.random() * 2.5,
          len: 70 + Math.random() * 50,
          alpha: 0.9
        });
      }
    }

    function drawHero3D() {
      if (!document.hidden && hCtx) {
        hCtx.clearRect(0, 0, hW, hH);

        const cx = hW / 2;
        const cy = hH / 2;
        const fov = 420;

        // 1. Depth-projected 3D starfield
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          s.z -= 1.2;
          if (s.z <= 20) {
            s.x = (Math.random() - 0.5) * 1600;
            s.y = (Math.random() - 0.5) * 1000;
            s.z = 950;
          }
          const scale = fov / s.z;
          const sx = cx + (s.x + targetTiltY * 180) * scale;
          const sy = cy + (s.y + targetTiltX * 180) * scale;
          if (sx < 0 || sx > hW || sy < 0 || sy > hH) continue;

          const size = Math.max(0.7, (1 - s.z / 1000) * 2.2);
          const alpha = Math.min(0.85, (1 - s.z / 1000) * 0.9);
          hCtx.fillStyle = `rgba(148, 163, 184, ${alpha})`;
          hCtx.fillRect(sx, sy, size, size);
        }

        // 2. Rotating 3D Icosahedron wireframe
        rotX += 0.0028 + (targetTiltX - rotX) * 0.005;
        rotY += 0.0042 + (targetTiltY - rotY) * 0.005;

        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const radius = Math.min(hW, hH) * (hW < 768 ? 0.24 : 0.22);
        const meshCenterX = hW < 768 ? cx : hW * 0.72;
        const meshCenterY = hW < 768 ? hH * 0.28 : cy;

        const projected = rawVerts.map(([vx, vy, vz]) => {
          // Rotate Y
          const x1 = vx * cosY - vz * sinY;
          const z1 = vx * sinY + vz * cosY;
          // Rotate X
          const y2 = vy * cosX - z1 * sinX;
          const z2 = vy * sinX + z1 * cosX;

          const persp = 4.2 / (4.2 + z2 * 0.5);
          return [
            meshCenterX + x1 * radius * persp,
            meshCenterY + y2 * radius * persp
          ];
        });

        hCtx.strokeStyle = 'rgba(59, 130, 246, 0.22)';
        hCtx.lineWidth = 1.1;
        hCtx.beginPath();
        for (let i = 0; i < icoEdges.length; i++) {
          const [a, b] = icoEdges[i];
          hCtx.moveTo(projected[a][0], projected[a][1]);
          hCtx.lineTo(projected[b][0], projected[b][1]);
        }
        hCtx.stroke();

        hCtx.fillStyle = 'rgba(96, 165, 250, 0.55)';
        for (let i = 0; i < projected.length; i++) {
          hCtx.beginPath();
          hCtx.arc(projected[i][0], projected[i][1], 2.2, 0, Math.PI * 2);
          hCtx.fill();
        }

        // 3. Occasional shooting stars
        spawnShootingStar();
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const st = shootingStars[i];
          st.x += st.vx;
          st.y += st.vy;
          st.alpha -= 0.02;
          if (st.alpha <= 0) {
            shootingStars.splice(i, 1);
            continue;
          }
          hCtx.strokeStyle = `rgba(96, 165, 250, ${st.alpha})`;
          hCtx.lineWidth = 1.5;
          hCtx.beginPath();
          hCtx.moveTo(st.x, st.y);
          hCtx.lineTo(st.x - st.len, st.y - st.len * (st.vy / st.vx));
          hCtx.stroke();
        }
      }
      requestAnimationFrame(drawHero3D);
    }
    requestAnimationFrame(drawHero3D);
  }

  // ==========================================
  // 17. NEXT-GEN EXPERIENCE PAGE INTERACTIVITY
  // ==========================================
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  // Subtle magnetic effect for Experience nav & CTA buttons on desktop
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll('.nav-exp-btn, .btn-exp-hero').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
        const dy = (e.clientY - rect.top - rect.height / 2) * 0.16;
        btn.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }

  if (document.body.classList.contains('experience-page')) {
    // 17a. Rotating Role Headline
    const roleEl = document.getElementById('expRoleRotator');
    const expRoles = [
    'Software Engineering',
    'Full Stack Development',
    'Data Analytics',
    'Generative AI & LLM Engineering',
    'AI & Machine Learning',
    'Data Science',
    'Data Engineering',
    'Cloud Engineering',
    'Cybersecurity',
    'Software Architecture',
    'MLOps',
    'DevOps Engineering',
    'Site Reliability Engineering (SRE)',
    'Backend Engineering',
    'Blockchain Development'
  ];
    let expRoleIdx = 0;
    if (roleEl && !prefersReducedMotion) {
      setInterval(() => {
        roleEl.classList.add('is-switching');
        setTimeout(() => {
          expRoleIdx = (expRoleIdx + 1) % expRoles.length;
          roleEl.textContent = expRoles[expRoleIdx];
          roleEl.classList.remove('is-switching');
        }, 250);
      }, 2600);
    }

    // 17b. Mouse-responsive lighting on page & cards
    const expMouseGlow = document.getElementById('expMouseGlow');
    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener('mousemove', (e) => {
        if (expMouseGlow) {
          expMouseGlow.style.setProperty('--mx', `${e.clientX}px`);
          expMouseGlow.style.setProperty('--my', `${e.clientY}px`);
        }
      }, { passive: true });

      document.querySelectorAll('[data-exp-card]').forEach(card => {
        card.addEventListener('mousemove', (e) => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          card.style.setProperty('--card-mx', `${x}px`);
          card.style.setProperty('--card-my', `${y}px`);
          const rx = ((y / rect.height) - 0.5) * -3;
          const ry = ((x / rect.width) - 0.5) * 3;
          card.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
        card.addEventListener('mouseleave', () => {
          card.style.transform = '';
        });
      });
    }

    // 17c. Company Selector, Dynamic Theme Switching & Deep Links
    const selectorBtns = document.querySelectorAll('.exp-selector-btn');
    const companyCards = document.querySelectorAll('[data-exp-card]');

    function setExpTheme(themeName) {
      document.body.setAttribute('data-exp-theme', themeName || 'default');
    }

    function selectCompany(targetId, themeName, shouldScroll) {
      setExpTheme(themeName);
      selectorBtns.forEach(b => {
        const active = b.getAttribute('data-company-target') === targetId;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });

      companyCards.forEach(c => {
        if (targetId === 'all') {
          c.classList.remove('is-dimmed');
        } else {
          c.classList.toggle('is-dimmed', c.id !== targetId);
        }
      });

      if (targetId !== 'all') {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const expandBtn = targetEl.querySelector('.exp-explore-btn');
          const panelId = expandBtn ? expandBtn.getAttribute('data-expand-card') : null;
          if (panelId) {
            toggleExpandPanel(panelId, true);
          }
          if (shouldScroll) {
            targetEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
          }
          if (window.location.hash !== `#${targetId}`) {
            history.pushState(null, '', `#${targetId}`);
          }
        }
      } else if (shouldScroll && window.location.hash) {
        history.pushState(null, '', window.location.pathname);
      }
    }

    selectorBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        selectCompany(
          btn.getAttribute('data-company-target'),
          btn.getAttribute('data-theme-target'),
          true
        );
      });
    });

    // 17d. Expandable Responsibilities & Details
    function toggleExpandPanel(panelId, forceOpen) {
      const panel = document.getElementById(panelId);
      if (!panel) return;
      const isCurrentlyHidden = panel.hasAttribute('hidden');
      const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isCurrentlyHidden;

      if (shouldOpen) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }

      document.querySelectorAll(`[data-expand-card="${panelId}"]`).forEach(btn => {
        btn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
        if (btn.classList.contains('exp-explore-btn')) {
          const span = btn.querySelector('span');
          if (span) span.textContent = shouldOpen ? 'Hide Details' : 'Explore Experience';
        }
      });
    }

    document.querySelectorAll('[data-expand-card]').forEach(btn => {
      btn.addEventListener('click', () => {
        const panelId = btn.getAttribute('data-expand-card');
        toggleExpandPanel(panelId);
        const parentCard = btn.closest('[data-exp-card]');
        if (parentCard) {
          setExpTheme(parentCard.getAttribute('data-theme-target'));
        }
      });
    });

    // Timeline item toggles
    document.querySelectorAll('[data-tl-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.exp-tl-card');
        const extra = card ? card.querySelector('.exp-tl-extra') : null;
        if (!extra) return;
        const open = extra.hasAttribute('hidden');
        if (open) {
          extra.removeAttribute('hidden');
          btn.textContent = 'Hide highlights';
          btn.setAttribute('aria-expanded', 'true');
        } else {
          extra.setAttribute('hidden', '');
          btn.textContent = 'Show key highlights';
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    });

    // Deep link handling (load + browser back/forward)
    function syncFromHash() {
      const hash = window.location.hash.replace('#', '');
      const hashThemes = {
        'zewel-works': 'zewel',
        'korakendra-grounds': 'korakendra',
        'strange-productions': 'strange'
      };
      if (hash && hashThemes[hash]) {
        selectCompany(hash, hashThemes[hash], true);
      }
    }
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);

    // 17e. Skills Ecosystem Filter
    const ecoFilters = document.querySelectorAll('.exp-eco-filter');
    const ecoCards = document.querySelectorAll('.exp-eco-card');
    ecoFilters.forEach(fBtn => {
      fBtn.addEventListener('click', () => {
        const cat = fBtn.getAttribute('data-eco-filter');
        ecoFilters.forEach(b => b.classList.toggle('active', b === fBtn));
        ecoCards.forEach(c => {
          const match = cat === 'all' || c.getAttribute('data-eco-cat') === cat;
          c.classList.toggle('is-hidden', !match);
        });
      });
    });

    // 17f. Progressive Timeline Scroll & Back-to-Top
    const timelineEl = document.getElementById('expTimeline');
    const timelineProgress = document.getElementById('expTimelineProgress');
    const backToTopBtn = document.getElementById('expBackToTop');

    function onExpScroll() {
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('visible', window.scrollY > 420);
      }
      if (timelineEl && timelineProgress) {
        const rect = timelineEl.getBoundingClientRect();
        const viewH = window.innerHeight;
        const total = rect.height;
        const passed = Math.min(Math.max(viewH * 0.7 - rect.top, 0), total);
        const pct = total > 0 ? Math.round((passed / total) * 100) : 0;
        timelineProgress.style.height = `${pct}%`;
      }
    }
    window.addEventListener('scroll', onExpScroll, { passive: true });
    onExpScroll();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      });
    }

    // 17g. Lightweight Ambient Particles Canvas for Experience Page
    const expBgCanvas = document.getElementById('expBgCanvas');
    if (expBgCanvas && !prefersReducedMotion) {
      const eCtx = expBgCanvas.getContext('2d');
      let eW = 0, eH = 0;
      const count = window.innerWidth < 768 ? 24 : 50;
      const pts = [];

      function resizeExpBg() {
        eW = expBgCanvas.width = window.innerWidth;
        eH = expBgCanvas.height = window.innerHeight;
      }
      resizeExpBg();
      window.addEventListener('resize', resizeExpBg);

      for (let i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * eW,
          y: Math.random() * eH,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.8 + 0.8
        });
      }

      function renderExpBg() {
        if (!document.hidden && eCtx) {
          eCtx.clearRect(0, 0, eW, eH);
          const theme = document.body.getAttribute('data-exp-theme');
          const color = theme === 'zewel'
            ? 'rgba(212, 175, 55, 0.45)'
            : theme === 'korakendra'
              ? 'rgba(56, 189, 248, 0.45)'
              : theme === 'strange'
                ? 'rgba(192, 132, 252, 0.45)'
                : 'rgba(96, 165, 250, 0.38)';
          eCtx.fillStyle = color;
          for (let i = 0; i < pts.length; i++) {
            const p = pts[i];
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < 0) p.x = eW;
            if (p.x > eW) p.x = 0;
            if (p.y < 0) p.y = eH;
            if (p.y > eH) p.y = 0;
            eCtx.beginPath();
            eCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            eCtx.fill();
          }
        }
        requestAnimationFrame(renderExpBg);
      }
      requestAnimationFrame(renderExpBg);
    }

    // 17h. Zewel Works Champagne-Gold Particles (pauses off-screen)
    const zewelCanvas = document.getElementById('zewelGoldCanvas');
    if (zewelCanvas && !prefersReducedMotion) {
      const zCtx = zewelCanvas.getContext('2d');
      let zVisible = false;
      let zW = 0, zH = 0;
      const zPts = Array.from({ length: window.innerWidth < 768 ? 14 : 26 }, () => ({
        x: Math.random(),
        y: Math.random(),
        vy: -(0.0004 + Math.random() * 0.0007),
        r: Math.random() * 1.8 + 0.7,
        a: Math.random() * 0.55 + 0.2
      }));

      function resizeZewel() {
        const parent = zewelCanvas.parentElement;
        zW = zewelCanvas.width = parent ? parent.clientWidth : 600;
        zH = zewelCanvas.height = parent ? parent.clientHeight : 400;
      }
      resizeZewel();
      window.addEventListener('resize', resizeZewel);

      const zObs = new IntersectionObserver((entries) => {
        zVisible = entries[0].isIntersecting;
      }, { threshold: 0.05 });
      zObs.observe(zewelCanvas);

      function renderZewel() {
        if (zVisible && !document.hidden && zCtx) {
          zCtx.clearRect(0, 0, zW, zH);
          for (let i = 0; i < zPts.length; i++) {
            const p = zPts[i];
            p.y += p.vy;
            if (p.y < 0) { p.y = 1; p.x = Math.random(); }
            zCtx.fillStyle = `rgba(230, 198, 116, ${p.a})`;
            zCtx.beginPath();
            zCtx.arc(p.x * zW, p.y * zH, p.r, 0, Math.PI * 2);
            zCtx.fill();
          }
        }
        requestAnimationFrame(renderZewel);
      }
      requestAnimationFrame(renderZewel);
    }

    // 17i. Korakendra Grounds Asynchronous Interactive 3D Globe (India -> Mumbai -> Borivali)
    const globeCanvas = document.getElementById('korakendraGlobeCanvas');
    if (globeCanvas) {
      let globeRunning = false;
      let globeStarted = false;

      function initKorakendraGlobe() {
        if (globeStarted) return;
        globeStarted = true;
        const gCtx = globeCanvas.getContext('2d');
        if (!gCtx) return;

        const W = globeCanvas.width;
        const H = globeCanvas.height;
        const cx = W / 2;
        const cy = H / 2;
        const R = W * 0.36;
        let lonOffset = -1.25; // Centers near India (72.8E)
        let pulsePhase = 0;

        // Geographic coordinates (lat, lon in radians)
        const deg = Math.PI / 180;
        const indiaCenter = { lat: 21.0 * deg, lon: 78.0 * deg };
        const mumbaiNode = { lat: 19.07 * deg, lon: 72.87 * deg };
        const borivaliNode = { lat: 19.23 * deg, lon: 72.85 * deg };

        function project(lat, lon, offset) {
          const l = lon + offset;
          const x = Math.cos(lat) * Math.sin(l);
          const y = -Math.sin(lat);
          const z = Math.cos(lat) * Math.cos(l);
          return { x: cx + x * R, y: cy + y * R, z };
        }

        function drawGlobeFrame() {
          if (globeRunning && !document.hidden) {
            gCtx.clearRect(0, 0, W, H);
            if (!prefersReducedMotion) {
              lonOffset += 0.004;
              pulsePhase += 0.06;
            }

            // Outer atmosphere ring
            gCtx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
            gCtx.lineWidth = 1.5;
            gCtx.beginPath();
            gCtx.arc(cx, cy, R, 0, Math.PI * 2);
            gCtx.stroke();

            // Latitude lines
            gCtx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
            gCtx.lineWidth = 1;
            for (let latDeg = -60; latDeg <= 60; latDeg += 30) {
              const lat = latDeg * deg;
              gCtx.beginPath();
              let started = false;
              for (let lonDeg = -180; lonDeg <= 180; lonDeg += 10) {
                const p = project(lat, lonDeg * deg, lonOffset);
                if (p.z > 0) {
                  if (!started) { gCtx.moveTo(p.x, p.y); started = true; }
                  else { gCtx.lineTo(p.x, p.y); }
                } else {
                  started = false;
                }
              }
              gCtx.stroke();
            }

            // Longitude lines
            for (let lonDeg = 0; lonDeg < 180; lonDeg += 30) {
              const lon = lonDeg * deg;
              gCtx.beginPath();
              let started = false;
              for (let latDeg = -90; latDeg <= 90; latDeg += 10) {
                const p = project(latDeg * deg, lon, lonOffset);
                if (p.z > 0) {
                  if (!started) { gCtx.moveTo(p.x, p.y); started = true; }
                  else { gCtx.lineTo(p.x, p.y); }
                } else {
                  started = false;
                }
              }
              gCtx.stroke();
            }

            // India -> Mumbai -> Borivali nodes & arc
            const pIndia = project(indiaCenter.lat, indiaCenter.lon, lonOffset);
            const pMumbai = project(mumbaiNode.lat, mumbaiNode.lon, lonOffset);
            const pBorivali = project(borivaliNode.lat, borivaliNode.lon, lonOffset);

            if (pIndia.z > 0 && pMumbai.z > 0) {
              gCtx.strokeStyle = 'rgba(34, 211, 238, 0.8)';
              gCtx.lineWidth = 1.6;
              gCtx.beginPath();
              gCtx.moveTo(pIndia.x, pIndia.y);
              gCtx.quadraticCurveTo((pIndia.x + pMumbai.x) / 2, Math.min(pIndia.y, pMumbai.y) - 18, pMumbai.x, pMumbai.y);
              gCtx.stroke();
            }

            if (pBorivali.z > 0) {
              const pulseR = 5 + Math.sin(pulsePhase) * 3;
              gCtx.strokeStyle = 'rgba(34, 211, 238, 0.7)';
              gCtx.lineWidth = 1.4;
              gCtx.beginPath();
              gCtx.arc(pBorivali.x, pBorivali.y, pulseR, 0, Math.PI * 2);
              gCtx.stroke();

              gCtx.fillStyle = '#22d3ee';
              gCtx.beginPath();
              gCtx.arc(pBorivali.x, pBorivali.y, 3.2, 0, Math.PI * 2);
              gCtx.fill();

              gCtx.fillStyle = '#e0f2fe';
              gCtx.font = '600 11px monospace';
              gCtx.fillText('Borivali, Mumbai', pBorivali.x + 10, pBorivali.y - 6);
            }
          }
          requestAnimationFrame(drawGlobeFrame);
        }
        requestAnimationFrame(drawGlobeFrame);
      }

      // Lazy/async initialization only when scrolled near viewport
      const globeObs = new IntersectionObserver((entries) => {
        globeRunning = entries[0].isIntersecting;
        if (globeRunning && !globeStarted) {
          if ('requestIdleCallback' in window) {
            requestIdleCallback(initKorakendraGlobe, { timeout: 300 });
          } else {
            setTimeout(initKorakendraGlobe, 50);
          }
        }
      }, { threshold: 0.05 });
      globeObs.observe(globeCanvas);
    }
  }

});

