(() => {
  'use strict';

  /* =========================================================================
   * 0. ANTI-CLICKJACKING FRAME GUARD
   * GitHub Pages can't send X-Frame-Options / frame-ancestors headers, so the
   * card refuses to render inside any foreign frame and breaks out instead.
   * ========================================================================= */
  const host = window.location.hostname;
  const isPreviewHost =
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.run.app');
  if (window.top !== window.self && !isPreviewHost) {
    document.documentElement.replaceChildren();
    try { window.top.location.replace(window.self.location.href); } catch { /* cross-origin: stay blank */ }
    return;
  }

  /* =========================================================================
   * 1. IMMUTABLE PROFILE & LOCKED SOCIAL CONFIGURATION (READ-ONLY)
   * ========================================================================= */
  const deepFreeze = (obj) => {
    if (obj && typeof obj === 'object' && !Object.isFrozen(obj)) {
      Object.freeze(obj);
      for (const key of Object.keys(obj)) {
        deepFreeze(obj[key]);
      }
    }
    return obj;
  };

  const PROFILE = deepFreeze({
    fullName: 'Herc Ceejay Ang',
    firstName: 'Herc Ceejay',
    lastName: 'Ang',
    handle: '@hcdang',
    role: 'BS Information Technology Student • Mapua University Makati',
    org: 'Mapua University Makati',
    // Split to keep the address out of the raw source (deters email scrapers)
    emailParts: ['hercang08', 'gmail', 'com'],
    cardUrl: 'https://bentoexploit.github.io/nfc-social-ac/',
    portfolioUrl: 'https://bentoexploit.github.io/Bento-Porfolio/',
    discordUsername: 'goodboibento',
    quotes: [
      '"Zero cursed energy. Maximum downforce. No limiter."',
      '"Box this lap? Negative. Running slicks in heavy domain rain."',
      '"Heavenly Restriction spec: 0.00 CE, 342 KM/H peak trap."',
      '"Inverted Spear aero package deployed. Purple sector locked."'
    ],
    stats: {
      ce: '0.00 CE DETECTED — Pure physical precision & clean front-end engineering without bloated runtime dependencies.',
      aero: 'APEX SPEC // GRADE 0 — F1 telemetry HUD fused with Toji Fushiguro kinetic blade VFX and strict CSP hardening.',
      sector: 'BSIT @ MAPÚA UNIVERSITY MAKATI — Ex-Media Coverage Head & Project Committee (Mapúa ICTC). CTF & Web Dev.'
    },
    socials: [
      {
        id: 'facebook',
        name: 'Facebook',
        tag: 'PADDOCK',
        subtitle: 'web.facebook.com/cj.dorao',
        url: 'https://web.facebook.com/cj.dorao/',
        color: '#1877F2',
        icon: 'facebook'
      },
      {
        id: 'instagram',
        name: 'Instagram',
        tag: 'GRID CAM',
        subtitle: '@cejg_haha',
        url: 'https://www.instagram.com/cejg_haha/',
        color: '#E4405F',
        icon: 'instagram'
      },
      {
        id: 'linkedin',
        name: 'LinkedIn',
        tag: 'TELEMETRY',
        subtitle: 'herc-ceejay-ang',
        url: 'https://www.linkedin.com/in/herc-ceejay-ang-51133a2a6',
        color: '#0A66C2',
        icon: 'linkedin'
      },
      {
        id: 'tiktok',
        name: 'TikTok',
        tag: 'TRACK REELS',
        subtitle: '@jc.s_film',
        url: 'https://www.tiktok.com/@jc.s_film?_r=1&_t=ZS-9BkrEkMKOF5',
        color: '#00F2EA',
        icon: 'tiktok'
      },
      {
        id: 'spotify',
        name: 'Spotify',
        tag: 'ON AIR',
        subtitle: 'PIT RADIO // SPOTIFY PROFILE',
        url: 'https://open.spotify.com/user/31ph5yyis2vhk5nycca2m3ufzlzu?si=aXV3uL2ySP6OtNa4dAHOrA&utm_source=copy-link',
        color: '#1DB954',
        icon: 'spotify',
        hasEqualizer: true
      },
      {
        id: 'discord',
        name: 'Discord',
        tag: 'TEAM COMMS',
        subtitle: 'goodboibento',
        url: 'https://discord.com/app',
        color: '#5865F2',
        icon: 'discord',
        copyValue: 'goodboibento',
        copyLabel: 'COPY ID'
      }
    ],
    vault: [
      {
        id: 'spear',
        name: 'Inverted Spear Front Wing',
        spec: 'SPECIAL GRADE AERO // NULLIFY DRAG',
        desc: 'Slices turbulent wake and neutralizes every rival slipstream on entry.',
        icon: 'spear'
      },
      {
        id: 'katana',
        name: 'Split Soul DRS Blade',
        spec: '342 KM/H PEAK // ZERO LATENCY',
        desc: 'Instant rear-wing flap actuation paired with razor-sharp click slash VFX.',
        icon: 'katana'
      },
      {
        id: 'chain',
        name: 'Chain of a Thousand Laps',
        spec: 'INFINITE ERS // SECTOR PURPLE',
        desc: 'Continuous telemetry stream engineered for mobile NFC speed and zero lag.',
        icon: 'chain'
      }
    ],
    projects: [
      {
        id: 'bento-portfolio',
        name: 'Bento-Porfolio',
        badge: 'FEATURED',
        desc: 'Interactive 3D portfolio & motion showcase',
        url: 'https://bentoexploit.github.io/Bento-Porfolio/',
        tags: ['3D', 'JS', 'LIVE'],
        color: '#ff1e56'
      },
      {
        id: 'nfc-social-ac',
        name: 'nfc-social-ac',
        badge: 'THIS CARD',
        desc: 'This hardened F1 × Toji NFC digital card & offline PWA',
        url: 'https://github.com/BentoExploit/nfc-social-ac',
        tags: ['PWA', 'CSP', 'NFC'],
        color: '#14f195'
      },
      {
        id: 'accessible-gallery',
        name: 'ANG-Own-Accessible-Photo-Gal',
        badge: 'A11Y LAB',
        desc: 'Keyboard-first accessible photo gallery',
        url: 'https://bentoexploit.github.io/ANG-Own-Accessible-Photo-Gal/',
        tags: ['A11Y', 'UI', 'LIVE'],
        color: '#00e5ff'
      },
      {
        id: 'responsive-stylesheet',
        name: 'ANG_Responsive_Stylsheet',
        badge: 'CSS LAB',
        desc: 'Responsive layout & stylesheet engineering lab',
        url: 'https://bentoexploit.github.io/ANG_Responsive_Stylsheet/',
        tags: ['CSS', 'RWD', 'LIVE'],
        color: '#c056ff'
      }
    ]
  });

  /* =========================================================================
   * 2. SECURITY & SANITIZATION HELPERS
   * ========================================================================= */
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const getEmail = () => `${PROFILE.emailParts[0]}@${PROFILE.emailParts[1]}.${PROFILE.emailParts[2]}`;
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const sanitizeHttpsUrl = (raw) => {
    try {
      const u = new URL(String(raw).trim());
      return u.protocol === 'https:' ? u.href : '#';
    } catch {
      return '#';
    }
  };

  const sanitizeVcfField = (val) =>
    String(val ?? '')
      .replace(/[\r\n\0]/g, ' ')
      .replace(/([\\;,])/g, '\\$1')
      .trim();

  const makeThrottle = (ms) => {
    let last = 0;
    return () => {
      const now = performance.now();
      if (now - last < ms) return false;
      last = now;
      return true;
    };
  };

  const canSlash = makeThrottle(70);
  const canSound = makeThrottle(80);
  const canDownload = makeThrottle(900);
  const canCopy = makeThrottle(250);

  const svgEl = (tag, attrs = {}) => {
    const el = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
    return el;
  };

  const buildBrandIcon = (kind) => {
    const svg = svgEl('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.9', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' });
    if (kind === 'facebook') {
      svg.appendChild(svgEl('path', { d: 'M15 3h-3a4 4 0 0 0-4 4v3H5v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z' }));
    } else if (kind === 'instagram') {
      svg.appendChild(svgEl('rect', { x: '3', y: '3', width: '18', height: '18', rx: '5' }));
      svg.appendChild(svgEl('circle', { cx: '12', cy: '12', r: '4' }));
      svg.appendChild(svgEl('circle', { cx: '17.5', cy: '6.5', r: '1', fill: 'currentColor', stroke: 'none' }));
    } else if (kind === 'linkedin') {
      svg.appendChild(svgEl('rect', { x: '3', y: '3', width: '18', height: '18', rx: '3' }));
      svg.appendChild(svgEl('path', { d: 'M8 11v6M8 7.5v.01M12 17v-6m0 2.2a2.4 2.4 0 0 1 4.5 1.1V17' }));
    } else if (kind === 'tiktok') {
      svg.appendChild(svgEl('path', { d: 'M14 4v10.5a3.5 3.5 0 1 1-3-3.46' }));
      svg.appendChild(svgEl('path', { d: 'M14 4c.8 2.6 2.7 4.2 5 4.5' }));
    } else if (kind === 'spotify') {
      svg.appendChild(svgEl('circle', { cx: '12', cy: '12', r: '9' }));
      svg.appendChild(svgEl('path', { d: 'M8 10.2c2.8-.9 6.2-.7 8.5.6M8.7 13.3c2.2-.7 4.8-.5 6.7.5M9.5 16.2c1.7-.4 3.6-.3 5 .4' }));
    } else if (kind === 'discord') {
      svg.appendChild(svgEl('path', { d: 'M8.5 7.5c2.2-.8 4.8-.8 7 0l1.8 1.5c1.2 2.4 1.5 5 1 7.6-1.5 1.1-3.1 1.7-4.7 2l-.8-1.4m-5.6 0-.8 1.4c-1.6-.3-3.2-.9-4.7-2-.5-2.6-.2-5.2 1-7.6L8.5 7.5Z' }));
      svg.appendChild(svgEl('circle', { cx: '9.5', cy: '13', r: '1.2', fill: 'currentColor', stroke: 'none' }));
      svg.appendChild(svgEl('circle', { cx: '14.5', cy: '13', r: '1.2', fill: 'currentColor', stroke: 'none' }));
    } else if (kind === 'spear') {
      svg.appendChild(svgEl('path', { d: 'M4 20 15 9m0 0 5-5-1 7-4-2Zm-4-1 5 5' }));
    } else if (kind === 'katana') {
      svg.appendChild(svgEl('path', { d: 'M3 21 19 5l2 2L5 21H3Zm10-10 3 3' }));
    } else if (kind === 'chain') {
      svg.appendChild(svgEl('rect', { x: '3', y: '9', width: '8', height: '6', rx: '3' }));
      svg.appendChild(svgEl('rect', { x: '13', y: '9', width: '8', height: '6', rx: '3' }));
      svg.appendChild(svgEl('path', { d: 'M9 12h6' }));
    }
    return svg;
  };

  /* =========================================================================
   * 3. APP STATE & WEB AUDIO SYNTHESIZER
   * ========================================================================= */
  const state = {
    streamEnabled: !REDUCED_MOTION,
    sfxEnabled: true,
    vfxEnabled: !REDUCED_MOTION,
    speedMultiplier: 1.6,
    quoteIndex: 0,
    activeStat: null,
    activeTab: 'grid',
    passFlipped: true,
    eqPlaying: false,
    eqInterval: null,
    audioCtx: null,
    qrTargetKey: 'card',
    surgeEnergy: 0
  };

  const haptic = (ms = 10) => {
    if (REDUCED_MOTION) return;
    try {
      navigator.vibrate?.(ms);
    } catch {
      /* ignore unsupported haptic environments */
    }
  };

  const getAudioCtx = () => {
    if (!state.audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) state.audioCtx = new Ctx();
    }
    if (state.audioCtx && state.audioCtx.state === 'suspended') {
      state.audioCtx.resume().catch(() => {});
    }
    return state.audioCtx;
  };

  const playBladeTurboSfx = (intense = false) => {
    if (!state.sfxEnabled || !canSound()) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Metallic katana sheen (high-pass filtered noise burst)
    const bufferSize = Math.floor(ctx.sampleRate * (intense ? 0.19 : 0.11));
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.32));
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(intense ? 3400 : 2800, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + (intense ? 0.18 : 0.1));
    filter.Q.value = 3.2;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(intense ? 0.16 : 0.09, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + (intense ? 0.19 : 0.11));

    noise.connect(filter).connect(gain).connect(ctx.destination);
    noise.start(now);

    // F1 turbo downshift whistle
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(intense ? 680 : 480, now);
    osc.frequency.exponentialRampToValueAtTime(intense ? 140 : 190, now + (intense ? 0.16 : 0.08));
    oscGain.gain.setValueAtTime(intense ? 0.06 : 0.032, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + (intense ? 0.17 : 0.09));
    osc.connect(oscGain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + (intense ? 0.18 : 0.1));
  };

  const playBassPulse = () => {
    if (!state.sfxEnabled) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(108, now);
    osc.frequency.exponentialRampToValueAtTime(44, now + 0.14);
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  };

  /* =========================================================================
   * 4. FAST, HIGH-VISIBILITY BI-DIRECTIONAL RGB HACKER x F1 STREAM CANVAS
   * ========================================================================= */
  const canvas = document.getElementById('bg-stream');
  const ctx2d = canvas.getContext('2d');
  const TOKENS = [
    'DRS_OPEN', '0x00CE', '342_KMH', 'RPM_15K', 'P1_POLE', 'ERS_100%',
    '天与呪縛', '伏黒甚爾', '特級呪具', '0呪力', 'ROOT@HCDANG', 'CAR_#00',
    'APEX_LOCK', 'SECTOR_P', '0x7F', '0xA9', 'BYPASS_OK', 'V6_TURBO',
    '101101', '011010', 'MAPUA_IT', 'SPLIT_SOUL'
  ];

  let columns = [];
  let shockwaves = [];
  let lastFrame = performance.now();

  const initColumns = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    const step = w < 640 ? 15 : 18;
    const count = Math.ceil(w / step) + 1;
    columns = Array.from({ length: count }, (_, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      const trailLen = 10 + (i % 7);
      const token = TOKENS[Math.floor(Math.random() * TOKENS.length)];
      return {
        x: i * step + 2,
        y: Math.random() * (h + 360) - 180,
        dir,
        baseSpeed: 175 + Math.random() * 210,
        hue: (i * 21) % 360,
        hueSpeed: 42 + (i % 5) * 14,
        trailLen,
        fontSize: w < 640 ? 13 : 14,
        chars: Array.from({ length: trailLen }, (_, idx) => token[idx % token.length] || '0'),
        mutateTimer: Math.random() * 0.14
      };
    });
  };

  const triggerStreamSurge = (x, y, power = 1) => {
    state.surgeEnergy = Math.min(2.6, state.surgeEnergy + power);
    if (!REDUCED_MOTION && state.streamEnabled) {
      shockwaves.push({
        x: x ?? window.innerWidth / 2,
        y: y ?? window.innerHeight / 2,
        r: 10,
        maxR: Math.max(window.innerWidth, window.innerHeight) * (0.45 + power * 0.25),
        alpha: 0.72,
        hue: Math.floor(Math.random() * 360)
      });
    }
  };

  const renderStream = (now) => {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    const w = window.innerWidth;
    const h = window.innerHeight;

    if (!state.streamEnabled) {
      ctx2d.fillStyle = '#06070b';
      ctx2d.fillRect(0, 0, w, h);
      requestAnimationFrame(renderStream);
      return;
    }

    // Fast fade keeps crisp readable motion streaks without muddy washout
    ctx2d.fillStyle = 'rgba(6, 7, 11, 0.28)';
    ctx2d.fillRect(0, 0, w, h);

    state.surgeEnergy = Math.max(0, state.surgeEnergy - dt * 2.1);
    const speedFactor = state.speedMultiplier + state.surgeEnergy * 1.45;

    ctx2d.textBaseline = 'top';
    for (let i = 0; i < columns.length; i++) {
      const col = columns[i];
      col.y += col.dir * col.baseSpeed * speedFactor * dt;
      col.hue = (col.hue + col.hueSpeed * dt) % 360;
      col.mutateTimer -= dt;

      if (col.mutateTimer <= 0) {
        col.mutateTimer = 0.055 + Math.random() * 0.07;
        const tok = TOKENS[Math.floor(Math.random() * TOKENS.length)];
        const slot = Math.floor(Math.random() * col.chars.length);
        col.chars[slot] = tok[Math.floor(Math.random() * tok.length)] || '1';
      }

      const lineH = col.fontSize + 2;
      const totalSpan = col.trailLen * lineH;
      if (col.dir === 1 && col.y - totalSpan > h + 40) {
        col.y = -30 - Math.random() * 140;
      } else if (col.dir === -1 && col.y + totalSpan < -40) {
        col.y = h + 30 + Math.random() * 140;
      }

      ctx2d.font = `700 ${col.fontSize}px "JetBrains Mono", monospace`;

      for (let t = 0; t < col.trailLen; t++) {
        const cy = col.y - col.dir * t * lineH;
        if (cy < -lineH || cy > h + lineH) continue;

        const ratio = 1 - t / col.trailLen;
        if (t === 0) {
          ctx2d.fillStyle = 'rgba(255, 255, 255, 0.96)';
        } else {
          const alpha = 0.34 + ratio * 0.6;
          const segHue = (col.hue + t * 14) % 360;
          ctx2d.fillStyle = `hsla(${segHue}, 96%, 62%, ${alpha.toFixed(2)})`;
        }
        ctx2d.fillText(col.chars[t], col.x, cy);
      }
    }

    // Expanding RGB shockwaves on tap/click
    for (let s = shockwaves.length - 1; s >= 0; s--) {
      const sw = shockwaves[s];
      sw.r += dt * 780;
      sw.alpha -= dt * 1.4;
      if (sw.alpha <= 0 || sw.r >= sw.maxR) {
        shockwaves.splice(s, 1);
        continue;
      }
      ctx2d.beginPath();
      ctx2d.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
      ctx2d.strokeStyle = `hsla(${sw.hue}, 100%, 64%, ${sw.alpha.toFixed(2)})`;
      ctx2d.lineWidth = 2.4;
      ctx2d.stroke();
    }

    requestAnimationFrame(renderStream);
  };

  /* =========================================================================
   * 5. RPM SHIFT-LIGHT BAR & CLICK-TO-SLASH KATANA VFX
   * ========================================================================= */
  const rpmLeds = Array.from(document.querySelectorAll('#rpm-bar .rpm-led'));
  const speedReadout = document.getElementById('live-speed-readout');
  const fxLayer = document.getElementById('fx-layer');
  let rpmDecayTimer = null;

  const revRpmBar = (targetCount = 11, flashLimiter = false) => {
    clearTimeout(rpmDecayTimer);
    const speed = Math.min(358, 286 + targetCount * 4 + (flashLimiter ? 12 : 0));
    speedReadout.textContent = `${speed} KM/H`;

    rpmLeds.forEach((led, idx) => {
      led.classList.toggle('is-on', idx < targetCount);
    });

    rpmDecayTimer = setTimeout(() => {
      rpmLeds.forEach((led, idx) => {
        led.classList.toggle('is-on', idx < 4);
      });
      speedReadout.textContent = '312 KM/H';
    }, flashLimiter ? 720 : 420);
  };

  const spawnSlashFx = (x, y, big = false) => {
    if (!state.vfxEnabled || REDUCED_MOTION || !canSlash()) return;

    const angle = (Math.random() * 54 - 27) - 18;
    const len = big ? 280 : 148;
    const slashSvg = svgEl('svg', { viewBox: '0 0 200 40' });
    slashSvg.style.position = 'fixed';
    slashSvg.style.left = `${x - len / 2}px`;
    slashSvg.style.top = `${y - 20}px`;
    slashSvg.style.width = `${len}px`;
    slashSvg.style.height = '40px';
    slashSvg.style.overflow = 'visible';
    slashSvg.style.pointerEvents = 'none';

    const path = svgEl('path', {
      d: 'M4 22 Q100 6 196 20 Q100 18 4 22 Z',
      fill: '#ffffff'
    });
    const glowPath = svgEl('path', {
      d: 'M0 23 Q100 2 200 20 Q100 22 0 23 Z',
      fill: big ? '#ff1e56' : '#00e5ff',
      opacity: '0.85'
    });
    slashSvg.append(glowPath, path);
    fxLayer.appendChild(slashSvg);

    slashSvg.animate(
      [
        { transform: `rotate(${angle}deg) scaleX(0.15) scaleY(1.4)`, opacity: 1 },
        { transform: `rotate(${angle}deg) scaleX(1.12) scaleY(0.85)`, opacity: 0.95, offset: 0.45 },
        { transform: `rotate(${angle}deg) scaleX(1.35) scaleY(0.1)`, opacity: 0 }
      ],
      { duration: big ? 420 : 290, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
    ).onfinish = () => slashSvg.remove();

    // Metallic RGB sparks
    const sparkCount = big ? 12 : 7;
    const sparkColors = ['#ffffff', '#ff1e56', '#00e5ff', '#14f195', '#c056ff'];
    for (let i = 0; i < sparkCount; i++) {
      const sp = document.createElement('span');
      const ang = Math.random() * Math.PI * 2;
      const dist = (big ? 58 : 34) + Math.random() * 44;
      sp.style.position = 'fixed';
      sp.style.left = `${x}px`;
      sp.style.top = `${y}px`;
      sp.style.width = `${big ? 5 : 4}px`;
      sp.style.height = `${big ? 5 : 4}px`;
      sp.style.borderRadius = '999px';
      sp.style.background = sparkColors[i % sparkColors.length];
      sp.style.pointerEvents = 'none';
      fxLayer.appendChild(sp);

      sp.animate(
        [
          { transform: 'translate(0, 0) scale(1)', opacity: 1 },
          { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist}px) scale(0.1)`, opacity: 0 }
        ],
        { duration: 340 + Math.random() * 140, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' }
      ).onfinish = () => sp.remove();
    }
  };

  const fireInteraction = (evt, intense = false) => {
    const x = evt && typeof evt.clientX === 'number' && evt.clientX > 0 ? evt.clientX : window.innerWidth / 2;
    const y = evt && typeof evt.clientY === 'number' && evt.clientY > 0 ? evt.clientY : window.innerHeight / 2;
    spawnSlashFx(x, y, intense);
    playBladeTurboSfx(intense);
    triggerStreamSurge(x, y, intense ? 1.5 : 0.7);
    revRpmBar(intense ? 15 : 10, intense);
    haptic(intense ? [18, 22, 24] : 10);
  };

  /* =========================================================================
   * 6. TOAST NOTIFICATIONS (TOP-LAYER POPOVER + MODAL INLINE FALLBACK)
   * ========================================================================= */
  const toastEl = document.getElementById('toast-popover');
  const toastMsg = document.getElementById('toast-msg');
  const qrDialog = document.getElementById('qr-dialog');
  const qrInlineStatus = document.getElementById('qr-inline-status');
  let toastTimer = null;

  const showToast = (message) => {
    if (qrDialog.open) {
      qrInlineStatus.textContent = message;
      setTimeout(() => {
        if (qrInlineStatus.textContent === message) qrInlineStatus.textContent = '';
      }, 2200);
      return;
    }

    toastMsg.textContent = message;
    clearTimeout(toastTimer);
    if (typeof toastEl.showPopover === 'function') {
      try {
        toastEl.showPopover();
      } catch {
        toastEl.classList.add('is-open');
      }
    } else {
      toastEl.classList.add('is-open');
    }

    toastTimer = setTimeout(() => {
      if (typeof toastEl.hidePopover === 'function') {
        try {
          toastEl.hidePopover();
        } catch {
          toastEl.classList.remove('is-open');
        }
      } else {
        toastEl.classList.remove('is-open');
      }
    }, 2200);
  };

  const copyText = async (value, label) => {
    if (!canCopy()) return;
    try {
      await navigator.clipboard.writeText(value);
      showToast(label);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = value;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(label);
      } catch {
        showToast('Clipboard blocked by browser.');
      }
      ta.remove();
    }
  };

  /* =========================================================================
   * 7. BUILD LOCKED SOCIAL GRID & CURSED AERO VAULT (ZERO innerHTML)
   * ========================================================================= */
  const renderSocialGrid = () => {
    const mount = document.getElementById('social-grid');
    mount.replaceChildren();

    for (const item of PROFILE.socials) {
      const safeHref = sanitizeHttpsUrl(item.url);
      const card = document.createElement('article');
      card.className = 'social-card';
      card.style.setProperty('--brand-color', item.color);

      const mainLink = document.createElement('a');
      mainLink.className = 'social-main-link';
      mainLink.href = safeHref;
      mainLink.target = '_blank';
      mainLink.rel = 'noopener noreferrer';
      mainLink.addEventListener('click', (e) => {
        fireInteraction(e, false);
        if (item.copyValue) copyText(item.copyValue, `Copied Discord ID: ${item.copyValue} — add me!`);
      });

      const iconBox = document.createElement('span');
      iconBox.className = 'social-icon-box';
      iconBox.appendChild(buildBrandIcon(item.icon));

      const copyWrap = document.createElement('span');
      copyWrap.className = 'social-copy-wrap';

      const topRow = document.createElement('span');
      topRow.className = 'social-top';

      const nameEl = document.createElement('span');
      nameEl.className = 'social-name';
      nameEl.textContent = item.name;

      const tagEl = document.createElement('span');
      tagEl.className = 'social-badge';
      tagEl.textContent = item.tag;

      topRow.append(nameEl, tagEl);

      const subEl = document.createElement('span');
      subEl.className = 'social-sub';
      subEl.textContent = item.subtitle;

      copyWrap.append(topRow, subEl);
      mainLink.append(iconBox, copyWrap);

      const actions = document.createElement('div');
      actions.className = 'social-actions';

      if (item.hasEqualizer) {
        const eqBtn = document.createElement('button');
        eqBtn.type = 'button';
        eqBtn.className = 'eq-btn';
        eqBtn.setAttribute('aria-label', 'Toggle cockpit Spotify sub-bass equalizer');
        eqBtn.setAttribute('aria-pressed', 'false');
        for (let b = 0; b < 5; b++) {
          const bar = document.createElement('span');
          bar.className = 'eq-bar';
          eqBtn.appendChild(bar);
        }
        eqBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          state.eqPlaying = !state.eqPlaying;
          eqBtn.classList.toggle('is-playing', state.eqPlaying);
          eqBtn.setAttribute('aria-pressed', String(state.eqPlaying));
          fireInteraction(e, false);
          if (state.eqPlaying) {
            playBassPulse();
            state.eqInterval = setInterval(playBassPulse, 520);
            showToast('PIT RADIO EQUALIZER // ACTIVE');
          } else {
            clearInterval(state.eqInterval);
            state.eqInterval = null;
            showToast('PIT RADIO EQUALIZER // STANDBY');
          }
        });
        actions.appendChild(eqBtn);
      }

      if (item.copyValue) {
        const copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'mini-action-btn';
        copyBtn.textContent = item.copyLabel || 'COPY';
        copyBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          fireInteraction(e, false);
          copyText(item.copyValue, `Copied Discord ID: ${item.copyValue}`);
        });
        actions.appendChild(copyBtn);
      }

      const arrow = document.createElement('a');
      arrow.className = 'ext-arrow';
      arrow.href = safeHref;
      arrow.target = '_blank';
      arrow.rel = 'noopener noreferrer';
      arrow.setAttribute('aria-label', `Open ${item.name}`);
      const arrowSvg = svgEl('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' });
      arrowSvg.appendChild(svgEl('path', { d: 'M7 17 17 7M9 7h8v8' }));
      arrow.appendChild(arrowSvg);
      arrow.addEventListener('click', (e) => fireInteraction(e, false));

      actions.appendChild(arrow);
      card.append(mainLink, actions);
      mount.appendChild(card);
    }
  };

  const renderVault = () => {
    const mount = document.getElementById('vault-grid');
    mount.replaceChildren();

    for (const tool of PROFILE.vault) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vault-card';

      const art = document.createElement('span');
      art.className = 'vault-art';
      art.appendChild(buildBrandIcon(tool.icon));

      const copy = document.createElement('span');
      copy.className = 'vault-copy';

      const name = document.createElement('span');
      name.className = 'vault-name';
      name.textContent = tool.name;

      const spec = document.createElement('span');
      spec.className = 'vault-spec';
      spec.textContent = tool.spec;

      const desc = document.createElement('span');
      desc.className = 'vault-desc';
      desc.textContent = tool.desc;

      copy.append(name, spec, desc);
      btn.append(art, copy);

      btn.addEventListener('click', (e) => {
        document.querySelectorAll('.vault-card.is-active').forEach((n) => n.classList.remove('is-active'));
        btn.classList.add('is-active');
        fireInteraction(e, true);
        showToast(`${tool.name.toUpperCase()} // ENGAGED`);
      });

      mount.appendChild(btn);
    }
  };

  const renderProjects = () => {
    const mount = document.getElementById('project-grid');
    if (!mount) return;
    mount.replaceChildren();

    for (const proj of PROFILE.projects) {
      const card = document.createElement('a');
      card.className = 'project-card';
      card.href = sanitizeHttpsUrl(proj.url);
      card.target = '_blank';
      card.rel = 'noopener noreferrer';
      card.style.setProperty('--brand-color', proj.color);
      card.addEventListener('click', (e) => fireInteraction(e, false));

      const head = document.createElement('span');
      head.className = 'project-head';

      const name = document.createElement('span');
      name.className = 'project-name';
      name.textContent = proj.name;

      const badge = document.createElement('span');
      badge.className = 'project-badge';
      badge.textContent = proj.badge;

      head.append(name, badge);

      const desc = document.createElement('span');
      desc.className = 'project-desc';
      desc.textContent = proj.desc;

      const meta = document.createElement('span');
      meta.className = 'project-meta';

      const tags = document.createElement('span');
      tags.className = 'project-tags';
      for (const t of proj.tags) {
        const tag = document.createElement('span');
        tag.className = 'project-tag';
        tag.textContent = t;
        tags.appendChild(tag);
      }

      const arrow = document.createElement('span');
      arrow.className = 'ext-arrow';
      arrow.setAttribute('aria-hidden', 'true');
      const arrowSvg = svgEl('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'aria-hidden': 'true' });
      arrowSvg.appendChild(svgEl('path', { d: 'M7 17 17 7M9 7h8v8' }));
      arrow.appendChild(arrowSvg);

      meta.append(tags, arrow);
      card.append(head, desc, meta);
      mount.appendChild(card);
    }
  };

  /* =========================================================================
   * 8. RFC 6350 SAFE VCARD (.VCF) GENERATOR (PUBLIC INFO ONLY)
   * ========================================================================= */
  const downloadVCard = (evt) => {
    if (!canDownload()) return;
    fireInteraction(evt, false);

    const cardUrl = PROFILE.cardUrl;

    const lines = [
      'BEGIN:VCARD',
      'VERSION:3.0',
      `N:${sanitizeVcfField(PROFILE.lastName)};${sanitizeVcfField(PROFILE.firstName)};;;`,
      `FN:${sanitizeVcfField(PROFILE.fullName)}`,
      `NICKNAME:${sanitizeVcfField(PROFILE.handle)}`,
      `ORG:${sanitizeVcfField(PROFILE.org)}`,
      `TITLE:${sanitizeVcfField(PROFILE.role)}`,
      `EMAIL;TYPE=INTERNET:${sanitizeVcfField(getEmail())}`,
      `URL;TYPE=PORTFOLIO:${sanitizeVcfField(PROFILE.portfolioUrl)}`,
      `URL;TYPE=NFC:${sanitizeVcfField(cardUrl)}`,
      `NOTE:${sanitizeVcfField('Discord: ' + PROFILE.discordUsername + ' | TikTok: @jc.s_film | IG: @cejg_haha')}`,
      'END:VCARD'
    ];

    const blob = new Blob([lines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
    const objUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = objUrl;
    link.download = 'Herc-Ceejay-Ang-NFC.vcf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(objUrl), 1500);
    showToast('Saved Herc-Ceejay-Ang-NFC.vcf');
  };

  /* =========================================================================
   * 9. PURE-JS ISO-18004 BYTE-MODE QR CODE ENCODER (VERSIONS 1–6, EC LEVEL L)
   * ========================================================================= */
  const QR = (() => {
    // Version specs for EC Level L: [size, totalDataCW, ecPerBlock, numBlocks, alignCoords]
    const SPECS = {
      1: [21, 19, 7, 1, []],
      2: [25, 34, 10, 1, [6, 18]],
      3: [29, 55, 15, 1, [6, 22]],
      4: [33, 80, 20, 1, [6, 26]],
      5: [37, 108, 26, 1, [6, 30]],
      6: [41, 136, 18, 2, [6, 34]]
    };

    // GF(256) log/exp tables with primitive polynomial 0x11d
    const EXP = new Uint8Array(512);
    const LOG = new Uint8Array(256);
    {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP[i] = x;
        LOG[x] = i;
        x <<= 1;
        if (x & 0x100) x ^= 0x11d;
      }
      for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
    }

    const gfMul = (a, b) => (a === 0 || b === 0 ? 0 : EXP[LOG[a] + LOG[b]]);

    const rsGenerator = (degree) => {
      let poly = [1];
      for (let i = 0; i < degree; i++) {
        const next = new Array(poly.length + 1).fill(0);
        const factor = EXP[i];
        for (let j = 0; j < poly.length; j++) {
          next[j] ^= poly[j];
          next[j + 1] ^= gfMul(poly[j], factor);
        }
        poly = next;
      }
      return poly;
    };

    const rsEncode = (data, ecLen) => {
      const gen = rsGenerator(ecLen);
      const rem = new Uint8Array(ecLen);
      for (let i = 0; i < data.length; i++) {
        const factor = data[i] ^ rem[0];
        for (let j = 0; j < ecLen - 1; j++) rem[j] = rem[j + 1];
        rem[ecLen - 1] = 0;
        if (factor !== 0) {
          for (let j = 0; j < ecLen; j++) {
            rem[j] ^= gfMul(gen[j + 1], factor);
          }
        }
      }
      return Array.from(rem);
    };

    const bchFormat = (mask) => {
      // EC Level L = 01
      const data = (0b01 << 3) | mask;
      let rem = data << 10;
      for (let i = 14; i >= 10; i--) {
        if ((rem >>> i) & 1) rem ^= 0x537 << (i - 10);
      }
      return ((data << 10) | rem) ^ 0x5412;
    };

    const encode = (text) => {
      const bytes = Array.from(new TextEncoder().encode(text));
      let version = 0;
      for (let v = 1; v <= 6; v++) {
        if (bytes.length + 2 <= SPECS[v][1]) {
          version = v;
          break;
        }
      }
      if (!version) throw new Error('Payload too long for V1-V6');

      const [size, totalDataCW, ecPerBlock, numBlocks, align] = SPECS[version];

      // Build bitstream: Mode(0100) + Length(8 bits for V1-V9) + Data + Terminator + Pad
      const bits = [];
      const pushBits = (val, len) => {
        for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
      };
      pushBits(0b0100, 4);
      pushBits(bytes.length, 8);
      for (const b of bytes) pushBits(b, 8);
      const maxBits = totalDataCW * 8;
      pushBits(0, Math.min(4, maxBits - bits.length));
      while (bits.length % 8 !== 0) bits.push(0);
      const padBytes = [0xec, 0x11];
      let pIdx = 0;
      while (bits.length < maxBits) {
        pushBits(padBytes[pIdx % 2], 8);
        pIdx++;
      }

      const dataCW = [];
      for (let i = 0; i < bits.length; i += 8) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
        dataCW.push(b);
      }

      // Split into blocks & interleave
      const blockSize = totalDataCW / numBlocks;
      const dataBlocks = [];
      const ecBlocks = [];
      for (let b = 0; b < numBlocks; b++) {
        const chunk = dataCW.slice(b * blockSize, (b + 1) * blockSize);
        dataBlocks.push(chunk);
        ecBlocks.push(rsEncode(chunk, ecPerBlock));
      }

      const finalCW = [];
      for (let i = 0; i < blockSize; i++) {
        for (let b = 0; b < numBlocks; b++) finalCW.push(dataBlocks[b][i]);
      }
      for (let i = 0; i < ecPerBlock; i++) {
        for (let b = 0; b < numBlocks; b++) finalCW.push(ecBlocks[b][i]);
      }

      const allBits = [];
      for (const cw of finalCW) {
        for (let i = 7; i >= 0; i--) allBits.push((cw >>> i) & 1);
      }

      // Initialize function module layout
      const base = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
      const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

      const setFunc = (r, c, dark) => {
        if (r < 0 || r >= size || c < 0 || c >= size) return;
        base[r][c] = dark ? 1 : 0;
        isFunc[r][c] = 1;
      };

      const drawFinder = (r0, c0) => {
        for (let dr = -1; dr <= 7; dr++) {
          for (let dc = -1; dc <= 7; dc++) {
            const r = r0 + dr;
            const c = c0 + dc;
            if (r < 0 || r >= size || c < 0 || c >= size) continue;
            const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
            const dark = inBox && (
              dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
              (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
            );
            setFunc(r, c, dark);
          }
        }
      };

      drawFinder(0, 0);
      drawFinder(0, size - 7);
      drawFinder(size - 7, 0);

      // Timing patterns
      for (let i = 8; i < size - 8; i++) {
        setFunc(6, i, i % 2 === 0);
        setFunc(i, 6, i % 2 === 0);
      }

      // Alignment patterns
      for (const ar of align) {
        for (const ac of align) {
          if (isFunc[ar][ac]) continue;
          for (let dr = -2; dr <= 2; dr++) {
            for (let dc = -2; dc <= 2; dc++) {
              const dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
              setFunc(ar + dr, ac + dc, dark);
            }
          }
        }
      }

      // Reserve format info strips + dark module
      for (let i = 0; i <= 8; i++) {
        if (i !== 6) {
          setFunc(8, i, false);
          setFunc(i, 8, false);
        }
      }
      for (let i = size - 8; i < size; i++) {
        setFunc(8, i, false);
        setFunc(i, 8, false);
      }
      setFunc(size - 8, 8, true);

      // Place data bits in zig-zag order
      let bitIdx = 0;
      let upward = true;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let step = 0; step < size; step++) {
          const r = upward ? size - 1 - step : step;
          for (let dx = 0; dx < 2; dx++) {
            const c = right - dx;
            if (!isFunc[r][c]) {
              base[r][c] = bitIdx < allBits.length ? allBits[bitIdx++] : 0;
            }
          }
        }
        upward = !upward;
      }

      const maskPredicates = [
        (r, c) => (r + c) % 2 === 0,
        (r) => r % 2 === 0,
        (_, c) => c % 3 === 0,
        (r, c) => (r + c) % 3 === 0,
        (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
        (r, c) => ((r * c) % 2 + (r * c) % 3) === 0,
        (r, c) => (((r * c) % 2 + (r * c) % 3) % 2) === 0,
        (r, c) => (((r + c) % 2 + (r * c) % 3) % 2) === 0
      ];

      const applyFormat = (mat, mask) => {
        const fmt = bchFormat(mask);
        const coordsA = [
          [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
          [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8]
        ];
        const coordsB = [
          [size - 1, 8], [size - 2, 8], [size - 3, 8], [size - 4, 8], [size - 5, 8], [size - 6, 8], [size - 7, 8],
          [8, size - 8], [8, size - 7], [8, size - 6], [8, size - 5], [8, size - 4], [8, size - 3], [8, size - 2], [8, size - 1]
        ];
        for (let i = 0; i < 15; i++) {
          const bit = (fmt >>> (14 - i)) & 1;
          mat[coordsA[i][0]][coordsA[i][1]] = bit;
          mat[coordsB[i][0]][coordsB[i][1]] = bit;
        }
      };

      const scoreMatrix = (mat) => {
        let penalty = 0;
        let darkCount = 0;
        for (let r = 0; r < size; r++) {
          let run = 1;
          for (let c = 0; c < size; c++) {
            if (mat[r][c]) darkCount++;
            if (c > 0 && mat[r][c] === mat[r][c - 1]) {
              run++;
              if (run === 5) penalty += 3;
              else if (run > 5) penalty += 1;
            } else {
              run = 1;
            }
          }
        }
        for (let c = 0; c < size; c++) {
          let run = 1;
          for (let r = 1; r < size; r++) {
            if (mat[r][c] === mat[r - 1][c]) {
              run++;
              if (run === 5) penalty += 3;
              else if (run > 5) penalty += 1;
            } else {
              run = 1;
            }
          }
        }
        for (let r = 0; r < size - 1; r++) {
          for (let c = 0; c < size - 1; c++) {
            const v = mat[r][c];
            if (v === mat[r][c + 1] && v === mat[r + 1][c] && v === mat[r + 1][c + 1]) {
              penalty += 3;
            }
          }
        }
        const ratio = Math.abs((darkCount * 100) / (size * size) - 50);
        penalty += Math.floor(ratio / 5) * 10;
        return penalty;
      };

      let bestMat = null;
      let bestScore = Infinity;
      for (let m = 0; m < 8; m++) {
        const mat = base.map((row) => Int8Array.from(row));
        const pred = maskPredicates[m];
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            if (!isFunc[r][c] && pred(r, c)) mat[r][c] ^= 1;
          }
        }
        applyFormat(mat, m);
        const sc = scoreMatrix(mat);
        if (sc < bestScore) {
          bestScore = sc;
          bestMat = mat;
        }
      }
      return bestMat;
    };

    const toSvgElement = (text) => {
      const mat = encode(text);
      const n = mat.length;
      const quiet = 3;
      const total = n + quiet * 2;
      const svg = svgEl('svg', {
        xmlns: SVG_NS,
        viewBox: `0 0 ${total} ${total}`,
        'shape-rendering': 'crispEdges',
        role: 'img',
        'aria-label': 'Scannable QR Code'
      });
      svg.appendChild(svgEl('rect', { width: total, height: total, fill: '#ffffff' }));

      let d = '';
      for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
          if (mat[r][c]) {
            d += `M${c + quiet},${r + quiet}h1v1h-1z`;
          }
        }
      }
      svg.appendChild(svgEl('path', { d, fill: '#08090f' }));
      return svg;
    };

    return { toSvgElement };
  })();

  /* =========================================================================
   * 10. QR PASS MODAL CONTROLLER
   * ========================================================================= */
  const getQrTargets = () => {
    const liveCardUrl = PROFILE.cardUrl;
    return [
      { key: 'card', label: 'Card', url: liveCardUrl },
      { key: 'tiktok', label: 'TikTok', url: PROFILE.socials.find((s) => s.id === 'tiktok').url },
      { key: 'spotify', label: 'Spotify', url: PROFILE.socials.find((s) => s.id === 'spotify').url },
      { key: 'instagram', label: 'Instagram', url: PROFILE.socials.find((s) => s.id === 'instagram').url },
      { key: 'portfolio', label: 'Portfolio', url: PROFILE.portfolioUrl }
    ];
  };

  let currentQrUrl = '';
  let currentQrSvg = null;

  const renderQrTarget = (key) => {
    const targets = getQrTargets();
    const chosen = targets.find((t) => t.key === key) || targets[0];
    state.qrTargetKey = chosen.key;
    currentQrUrl = chosen.url;

    const mount = document.getElementById('qr-svg-mount');
    const urlOut = document.getElementById('qr-target-url');
    mount.replaceChildren();
    currentQrSvg = QR.toSvgElement(currentQrUrl);
    mount.appendChild(currentQrSvg);
    urlOut.textContent = currentQrUrl;

    document.querySelectorAll('#qr-chips .qr-chip').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.qrKey === chosen.key));
    });
  };

  const initQrChips = () => {
    const chipsMount = document.getElementById('qr-chips');
    chipsMount.replaceChildren();
    for (const target of getQrTargets()) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qr-chip';
      btn.dataset.qrKey = target.key;
      btn.textContent = target.label;
      btn.setAttribute('aria-pressed', String(target.key === state.qrTargetKey));
      btn.addEventListener('click', (e) => {
        fireInteraction(e, false);
        renderQrTarget(target.key);
      });
      chipsMount.appendChild(btn);
    }
  };

  /* =========================================================================
   * 11. TAB SWITCHING, HERO INTERACTIONS, CONTROLS & BOOT SEQUENCE
   * ========================================================================= */
  const TAB_ORDER = Object.freeze(['grid', 'garage', 'telemetry']);
  let activateTab = () => {};

  const initTabs = () => {
    const tabBtns = Array.from(document.querySelectorAll('[role="tab"]'));
    const panels = {
      grid: document.getElementById('panel-grid'),
      garage: document.getElementById('panel-garage'),
      telemetry: document.getElementById('panel-telemetry')
    };

    activateTab = (targetKey, evt) => {
      if (!TAB_ORDER.includes(targetKey)) return;
      state.activeTab = targetKey;

      const updateDom = () => {
        for (const btn of tabBtns) {
          const isMatch = btn.dataset.tab === targetKey;
          btn.setAttribute('aria-selected', String(isMatch));
        }
        for (const [key, panel] of Object.entries(panels)) {
          panel.hidden = key !== targetKey;
        }
        const activePanel = panels[targetKey];
        if (activePanel) {
          activePanel.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-visible'));
        }
      };

      if (evt) fireInteraction(evt, false);
      else haptic(10);

      if (typeof document.startViewTransition === 'function' && !REDUCED_MOTION) {
        document.startViewTransition(updateDom);
      } else {
        updateDom();
      }
    };

    tabBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => activateTab(btn.dataset.tab, e));
    });
  };

  const runBootIntro = () => {
    const intro = document.getElementById('boot-intro');
    const skipIntro = new URLSearchParams(window.location.search).get('autostart') === '1';
    if (!intro || REDUCED_MOTION || skipIntro) {
      if (intro) intro.remove();
      return;
    }

    const lights = Array.from(intro.querySelectorAll('.gantry-light'));
    let finished = false;
    const timers = [];

    const finish = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      intro.classList.add('is-cleaving');
      setTimeout(() => intro.classList.add('is-done'), 360);
      setTimeout(() => intro.remove(), 650);
      revRpmBar(12, false);
    };

    intro.addEventListener('click', finish, { once: true });

    lights.forEach((light, i) => {
      timers.push(setTimeout(() => light.classList.add('is-lit'), 80 + i * 95));
    });

    timers.push(setTimeout(() => {
      lights.forEach((l) => {
        l.classList.remove('is-lit');
        l.classList.add('is-go');
      });
    }, 640));

    timers.push(setTimeout(finish, 820));
  };

  const setPassFlipped = (flipped) => {
    state.passFlipped = Boolean(flipped);
    const card = document.getElementById('pass-card');
    const flipBtn = document.getElementById('pass-flip-btn');
    const flipLabel = document.getElementById('pass-flip-label');
    if (card) {
      card.classList.toggle('is-flipped', state.passFlipped);
      const front = card.querySelector('.pass-face--front');
      const back = card.querySelector('.pass-face--back');
      if (front) front.setAttribute('aria-hidden', String(state.passFlipped));
      if (back) back.setAttribute('aria-hidden', String(!state.passFlipped));
    }
    if (flipBtn) {
      flipBtn.setAttribute('aria-pressed', String(state.passFlipped));
    }
    if (flipLabel) {
      flipLabel.textContent = state.passFlipped ? 'SHOW NFC PASS' : 'SHOW QR CODE';
    }
  };

  const togglePassFlip = (evt) => {
    setPassFlipped(!state.passFlipped);
    if (evt) fireInteraction(evt, false);
    else haptic(12);
  };

  const openQrDialog = (evt) => {
    if (evt) fireInteraction(evt, false);
    else haptic(12);
    initQrChips();
    renderQrTarget(state.qrTargetKey);
    setPassFlipped(true);
    if (typeof qrDialog.showModal === 'function') {
      if (!qrDialog.open) qrDialog.showModal();
    } else {
      qrDialog.setAttribute('open', '');
    }
  };

  const closeQrDialog = () => {
    if (typeof qrDialog.close === 'function') {
      if (qrDialog.open) qrDialog.close();
    } else {
      qrDialog.removeAttribute('open');
    }
  };

  const triggerDrsWarp = (evt) => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    fireInteraction(evt, true);
    revRpmBar(15, true);
    setTimeout(() => spawnSlashFx(w * 0.28, h * 0.34, true), 90);
    setTimeout(() => spawnSlashFx(w * 0.72, h * 0.52, true), 190);
    setTimeout(() => spawnSlashFx(w * 0.5, h * 0.24, true), 290);
    triggerStreamSurge(w * 0.5, h * 0.45, 2.2);
    showToast('DRS WARP // 358 KM/H OVERDRIVE');
  };

  const shareCard = async (evt) => {
    fireInteraction(evt, false);
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${PROFILE.fullName} // CAR #00`,
          text: `${PROFILE.fullName} (${PROFILE.handle}) — APEX RESTRICTION NFC Digital Card`,
          url: PROFILE.cardUrl
        });
        showToast('CARD SHARED // SIGNAL SENT');
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    copyText(PROFILE.cardUrl, 'Card URL copied to clipboard');
  };

  const initSwipeTabs = () => {
    const shell = document.getElementById('main-cockpit');
    if (!shell) return;
    let startX = 0;
    let startY = 0;
    let tracking = false;

    shell.addEventListener('touchstart', (e) => {
      if (qrDialog.open || e.touches.length !== 1) {
        tracking = false;
        return;
      }
      if (e.target instanceof Element && e.target.closest('input, textarea, select, .ticker')) {
        tracking = false;
        return;
      }
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      tracking = true;
    }, { passive: true });

    shell.addEventListener('touchend', (e) => {
      if (!tracking || e.changedTouches.length !== 1) return;
      tracking = false;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = Math.abs(e.changedTouches[0].clientY - startY);
      if (Math.abs(dx) < 55 || dy >= 40) return;
      const idx = TAB_ORDER.indexOf(state.activeTab);
      const nextIdx = dx < 0 ? idx + 1 : idx - 1;
      if (nextIdx >= 0 && nextIdx < TAB_ORDER.length) {
        activateTab(TAB_ORDER[nextIdx], null);
      }
    }, { passive: true });
  };

  const initKeyboardShortcuts = () => {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target instanceof Element && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;

      const key = e.key.toLowerCase();
      if (qrDialog.open) {
        if (key === 'q') {
          e.preventDefault();
          closeQrDialog();
        } else if (key === 'f') {
          e.preventDefault();
          togglePassFlip(null);
        }
        return;
      }

      if (key === '1') {
        activateTab('grid', null);
      } else if (key === '2') {
        activateTab('garage', null);
      } else if (key === '3') {
        activateTab('telemetry', null);
      } else if (key === 'q') {
        e.preventDefault();
        openQrDialog(null);
      } else if (key === 'w') {
        e.preventDefault();
        triggerDrsWarp(null);
      }
    });
  };

  const wireEvents = () => {
    // Interactive Crest
    const crestBtn = document.getElementById('crest-btn');
    const quoteOut = document.getElementById('radio-quote');
    crestBtn.addEventListener('click', (e) => {
      crestBtn.classList.remove('is-recoil');
      void crestBtn.offsetWidth;
      crestBtn.classList.add('is-recoil');
      state.quoteIndex = (state.quoteIndex + 1) % PROFILE.quotes.length;
      quoteOut.textContent = PROFILE.quotes[state.quoteIndex];
      fireInteraction(e, true);
    });

    // Interactive Stat Pills
    const statBtns = Array.from(document.querySelectorAll('.stat-chip'));
    const drawer = document.getElementById('stat-drawer');
    const drawerText = document.getElementById('stat-drawer-text');
    statBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const key = btn.dataset.stat;
        const closing = state.activeStat === key;
        state.activeStat = closing ? null : key;
        statBtns.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.stat === state.activeStat)));
        if (closing) {
          drawer.hidden = true;
        } else {
          drawerText.textContent = PROFILE.stats[key] || '';
          drawer.hidden = false;
        }
        fireInteraction(e, false);
      });
    });

    // Garage & Dock Actions
    document.getElementById('garage-vcf-btn').addEventListener('click', downloadVCard);
    document.getElementById('dock-vcf').addEventListener('click', downloadVCard);
    document.getElementById('dock-copy').addEventListener('click', shareCard);
    document.getElementById('dock-qr').addEventListener('click', openQrDialog);
    document.getElementById('qr-close-btn').addEventListener('click', closeQrDialog);

    qrDialog.addEventListener('click', (e) => {
      if (e.target === qrDialog) closeQrDialog();
    });

    // 3D Wallet Pass Flip Controls
    const passCard = document.getElementById('pass-card');
    const passFlipBtn = document.getElementById('pass-flip-btn');
    if (passCard) {
      passCard.addEventListener('click', togglePassFlip);
      passCard.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          togglePassFlip(null);
        }
      });
    }
    if (passFlipBtn) {
      passFlipBtn.addEventListener('click', togglePassFlip);
    }

    document.getElementById('qr-copy-btn').addEventListener('click', (e) => {
      fireInteraction(e, false);
      copyText(currentQrUrl, 'QR target URL copied');
    });

    document.getElementById('qr-download-btn').addEventListener('click', (e) => {
      if (!currentQrSvg || !canDownload()) return;
      fireInteraction(e, false);
      const xml = new XMLSerializer().serializeToString(currentQrSvg);
      const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hcdang-qr-${state.qrTargetKey}.svg`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(`Downloaded hcdang-qr-${state.qrTargetKey}.svg`);
    });

    // DRS WARP 3-Slash Overdrive
    document.getElementById('dock-warp').addEventListener('click', triggerDrsWarp);

    // Livery Switcher
    const liveryBtns = Array.from(document.querySelectorAll('[data-livery-pick]'));
    liveryBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const pick = btn.dataset.liveryPick;
        if (!LIVERIES.includes(pick)) return;
        document.documentElement.setAttribute('data-livery', pick);
        liveryBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        fireInteraction(e, false);
        showToast(`LIVERY LOADED // ${pick.toUpperCase()}`);
      });
    });

    // Cockpit System Toggles & Speed Slider
    const streamToggle = document.getElementById('toggle-stream');
    const sfxToggle = document.getElementById('toggle-sfx');
    const vfxToggle = document.getElementById('toggle-vfx');
    const speedSlider = document.getElementById('speed-slider');
    const speedVal = document.getElementById('speed-value');

    streamToggle.checked = state.streamEnabled;
    vfxToggle.checked = state.vfxEnabled;

    streamToggle.addEventListener('change', (e) => {
      state.streamEnabled = e.target.checked;
      showToast(`RGB STREAM // ${state.streamEnabled ? 'ACTIVE' : 'PAUSED'}`);
    });

    sfxToggle.addEventListener('change', (e) => {
      state.sfxEnabled = e.target.checked;
      if (state.sfxEnabled) playBladeTurboSfx(false);
      showToast(`AUDIO SFX // ${state.sfxEnabled ? 'ENABLED' : 'MUTED'}`);
    });

    vfxToggle.addEventListener('change', (e) => {
      state.vfxEnabled = e.target.checked;
      showToast(`SLASH VFX // ${state.vfxEnabled ? 'ENABLED' : 'OFF'}`);
    });

    speedSlider.addEventListener('input', (e) => {
      state.speedMultiplier = Number(e.target.value);
      speedVal.textContent = `${state.speedMultiplier.toFixed(1)}×`;
    });

    window.addEventListener('resize', initColumns, { passive: true });
  };

  /* =========================================================================
   * 11b. DESIGN ENHANCEMENTS (tilt, spotlight, clock, ticker, reveal, livery)
   * ========================================================================= */
  const LIVERIES = Object.freeze(['zenin', 'circuit', 'titanium', 'phantom']);
  const LIVERY_KEY = 'hcdang-livery';

  const restoreLivery = () => {
    let saved = null;
    try { saved = localStorage.getItem(LIVERY_KEY); } catch { /* storage blocked */ }
    if (!LIVERIES.includes(saved)) return; // strict allowlist: ignore anything tampered
    document.documentElement.setAttribute('data-livery', saved);
    document.querySelectorAll('[data-livery-pick]').forEach((b) => {
      b.setAttribute('aria-pressed', String(b.dataset.liveryPick === saved));
    });
  };

  const watchLivery = () => {
    new MutationObserver(() => {
      const v = document.documentElement.getAttribute('data-livery');
      if (!LIVERIES.includes(v)) return;
      try { localStorage.setItem(LIVERY_KEY, v); } catch { /* storage blocked */ }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-livery'] });
  };

  const initEmailLink = () => {
    const link = document.getElementById('garage-email-link');
    const label = document.getElementById('garage-email-label');
    if (!link || !label) return;
    const reveal = () => {
      const email = getEmail();
      link.href = `mailto:${email}`;
      label.textContent = email;
    };
    // Reveal on first real interaction only; bots that never interact never see it
    ['pointerenter', 'focus', 'touchstart'].forEach((evt) => {
      link.addEventListener(evt, reveal, { once: true, passive: true });
    });
    link.addEventListener('click', (e) => {
      if (!link.href.startsWith('mailto:')) {
        e.preventDefault();
        reveal();
        window.location.href = link.href;
      }
      fireInteraction(e, false);
    });
  };

  const initHeroTilt = () => {
    const card = document.getElementById('hero-card');
    if (!card || REDUCED_MOTION || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let raf = 0;
    const apply = (px, py) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        card.style.setProperty('--tilt-x', `${(0.5 - py) * 7}deg`);
        card.style.setProperty('--tilt-y', `${(px - 0.5) * 9}deg`);
        card.style.setProperty('--sheen-x', `${px * 100}%`);
        card.style.setProperty('--sheen-y', `${py * 100}%`);
      });
    };
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      apply((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      card.classList.add('is-tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('is-tilting');
      apply(0.5, 0.5);
    });
  };

  const initSpotlight = () => {
    document.addEventListener('pointermove', (e) => {
      const target = e.target instanceof Element ? e.target.closest('.social-card, .dossier-card, .project-card, .vault-card') : null;
      if (!target) return;
      const r = target.getBoundingClientRect();
      target.style.setProperty('--mx', `${e.clientX - r.left}px`);
      target.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });
  };

  const initClock = () => {
    const out = document.getElementById('mnl-clock');
    if (!out) return;
    let fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Manila', hour: '2-digit', minute: '2-digit', hour12: false });
    } catch { return; }
    const tick = () => {
      const now = new Date();
      out.textContent = fmt.format(now);
      out.dateTime = now.toISOString();
    };
    tick();
    setInterval(tick, 15000);
  };

  const initTicker = () => {
    const track = document.getElementById('ticker-track');
    if (!track) return;
    // Duplicate items once for a seamless loop (clones hidden from screen readers)
    Array.from(track.children).forEach((li) => {
      const clone = li.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      track.appendChild(clone);
    });
  };

  const initReveal = () => {
    const nodes = document.querySelectorAll('.hero-card, .ticker, .tab-nav, .social-card, .dossier-card, .project-card, .vault-card, .site-footer');
    if (REDUCED_MOTION || !('IntersectionObserver' in window)) return;
    nodes.forEach((n, i) => {
      n.classList.add('reveal');
      n.style.setProperty('--reveal-delay', `${Math.min(i, 10) * 55}ms`);
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-visible');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    nodes.forEach((n) => io.observe(n));
    // Panels hidden at load become visible later: reveal their cards on tab switch
    document.querySelectorAll('[role="tab"]').forEach((t) => t.addEventListener('click', () => {
      setTimeout(() => document.querySelectorAll('.tab-panel:not([hidden]) .reveal').forEach((n) => n.classList.add('is-visible')), 30);
    }));
  };

  const initNameGlitch = () => {
    const name = document.getElementById('driver-name');
    const crest = document.getElementById('crest-btn');
    if (!name || !crest) return;
    crest.addEventListener('click', () => {
      name.classList.remove('is-glitching');
      void name.offsetWidth;
      name.classList.add('is-glitching');
    });
    name.addEventListener('animationend', () => name.classList.remove('is-glitching'));
  };

  const initYear = () => {
    const y = document.getElementById('year');
    if (y) y.textContent = String(new Date().getFullYear());
  };

  const registerServiceWorker = () => {
    if (
      'serviceWorker' in navigator &&
      (window.location.protocol === 'https:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1')
    ) {
      let scriptUrl = './sw.js';
      if (window.trustedTypes && typeof window.trustedTypes.createPolicy === 'function') {
        const swPolicy = window.trustedTypes.createPolicy('nfc-sw-policy', {
          createScriptURL: (input) => {
            if (input !== './sw.js') throw new TypeError('Blocked untrusted service worker URL');
            return input;
          }
        });
        scriptUrl = swPolicy.createScriptURL('./sw.js');
      }
      navigator.serviceWorker.register(scriptUrl).catch(() => {});
    }
  };

  const initClickableTextFx = () => {
    const fx = window.TextFx;
    if (!fx || REDUCED_MOTION) return;

    const active = new WeakMap();
    const cooldowns = new WeakMap();
    const SCRAMBLE_MS = 270;
    const COOLDOWN_MS = 320;

    const stopScramble = (textEl, restore = true) => {
      const job = active.get(textEl);
      if (!job) return;
      cancelAnimationFrame(job.raf);
      clearTimeout(job.timer);
      active.delete(textEl);
      if (restore && textEl.textContent === job.lastWritten) {
        textEl.textContent = job.original;
      }
      textEl.classList.remove('is-text-touch');
    };

    const runScramble = (textEl) => {
      if (!textEl || !textEl.isConnected) return;
      // Avoid touching containers with nested elements (except text-only controls)
      if (textEl.childElementCount > 0) return;

      const now = performance.now();
      const last = cooldowns.get(textEl) || 0;
      if (now - last < COOLDOWN_MS) return;
      cooldowns.set(textEl, now);

      stopScramble(textEl, true);

      const original = textEl.textContent || '';
      if (original.trim().length < 2) return;

      textEl.classList.remove('is-text-touch');
      void textEl.offsetWidth;
      textEl.classList.add('is-text-touch');

      const start = performance.now();
      let tick = 1;
      const job = {
        original,
        lastWritten: original,
        raf: 0,
        timer: 0
      };
      active.set(textEl, job);

      job.timer = setTimeout(() => stopScramble(textEl, true), SCRAMBLE_MS + 140);

      const step = (ts) => {
        if (active.get(textEl) !== job || !textEl.isConnected) return;
        // If application code updated text externally, abort immediately without clobbering
        if (textEl.textContent !== job.lastWritten) {
          clearTimeout(job.timer);
          active.delete(textEl);
          textEl.classList.remove('is-text-touch');
          return;
        }

        const progress = Math.min(1, (ts - start) / SCRAMBLE_MS);
        tick += 1;
        const nextText = fx.computeScrambleFrame(original, progress, tick);
        textEl.textContent = nextText;
        job.lastWritten = nextText;

        if (progress < 1) {
          job.raf = requestAnimationFrame(step);
        } else {
          clearTimeout(job.timer);
          active.delete(textEl);
          setTimeout(() => textEl.classList.remove('is-text-touch'), 60);
        }
      };

      job.raf = requestAnimationFrame(step);
    };

    // Track last entered control so moving between children inside the same link doesn't re-trigger
    let lastControl = null;

    document.addEventListener('pointerover', (e) => {
      if (e.pointerType === 'touch') return;
      const resolved = fx.resolveClickableTextTarget(e.target instanceof Element ? e.target : null);
      if (!resolved) {
        lastControl = null;
        return;
      }
      if (resolved.control === lastControl) return;
      lastControl = resolved.control;

      // Defer one micro-frame so element-level pointerenter hooks (e.g. email reveal) run first
      requestAnimationFrame(() => {
        if (lastControl === resolved.control) {
          runScramble(resolved.textEl);
        }
      });
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      if (!lastControl) return;
      const related = e.relatedTarget instanceof Element ? e.relatedTarget : null;
      if (related && lastControl.contains(related)) return;
      lastControl = null;
    }, { passive: true });

    // Restore original text immediately before click handlers fire
    document.addEventListener('pointerdown', (e) => {
      const resolved = fx.resolveClickableTextTarget(e.target instanceof Element ? e.target : null);
      if (resolved) stopScramble(resolved.textEl, true);
    }, { capture: true, passive: true });
  };

  /* =========================================================================
   * 12. BOOTSTRAP
   * ========================================================================= */
  renderSocialGrid();
  renderProjects();
  renderVault();
  initTabs();
  initSwipeTabs();
  initKeyboardShortcuts();
  wireEvents();
  initColumns();
  revRpmBar(4, false);
  requestAnimationFrame(renderStream);
  runBootIntro();
  restoreLivery();
  watchLivery();
  initEmailLink();
  initHeroTilt();
  initSpotlight();
  initClock();
  initTicker();
  initReveal();
  initNameGlitch();
  initClickableTextFx();
  initYear();
  registerServiceWorker();
})();
