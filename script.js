/**
 * AMRITANSHU SINGH — PORTFOLIO
 * Dark particle-field rebuild.
 *
 * 1. Project database
 * 2. IST clock (top bar)
 * 3. Canvas field: pixel-mosaic portrait → flying work thumbnails
 * 4. Scroll-driven work selector
 * 5. Project detail panel
 * 6. Live LeetCode stats card
 * 7. Service rows accordion
 * 8. Experience cursor preview
 * 9. Reveal on scroll + mailto fallback + hero name fit
 */
document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================
     01 · PROJECT DATABASE
     ========================================================== */
  const WORK_ORDER = ['dayflow', 'devflow', 'redis-leaderboard', 'stratadb', 'zonify'];

  const PROJECTS = {
    dayflow: {
      short: 'HR platform',
      title: 'DayFlow',
      type: '/Full-Stack HRMS',
      tags: ['Full Stack', 'HRMS'],
      desc: "A modern Human Resource Management System that brings employees, HR teams, attendance, leave, payroll, announcements, real-time chat, and Google Meet collaboration into one unified workspace. Built on a custom 'Paper Motion' design system with TypeScript and React.js (tRPC) on the frontend, and Node.js, Express, and TypeScript on the backend with role-based access for Employee and HR/Admin views.",
      service: 'Full-Stack Development, UI/UX',
      tools: 'TypeScript · React.js · tRPC · Tailwind CSS · Node.js · Express · PostgreSQL',
      shots: ['assets/dayflow-workspace.png', 'assets/dayflow-bulletin.png', 'assets/dayflow-actions.png'],
      action: { label: 'Live Preview', url: 'https://dayflowhrm-eq7f4z79.manus.space/app' }
    },
    devflow: {
      short: 'Team collaboration',
      title: 'DevFlow',
      type: '/Collaboration Platform',
      tags: ['Collaboration', 'GitHub Integration'],
      desc: 'A full-stack collaboration platform for software teams to create workspaces, manage projects, organize tasks, and track progress — Kanban boards with drag-and-drop status changes, list and calendar views, labels, member assignments, email invitations with expiry validation, and workspace-scoped roles (Owner / Admin / Member). Express REST API with server-side Supabase bearer-token verification and a Prisma-backed PostgreSQL database. Kanban planning, GitHub integration, and sprint analytics on the roadmap.',
      service: 'Full-Stack Development, Team Collaboration',
      tools: 'TypeScript · React · Express · Supabase · Prisma 7 · Tailwind CSS',
      shots: ['assets/devflow-dashboard.png', 'assets/devflow-board.png', 'assets/devflow-sprints.png'],
      action: { label: 'View on GitHub', url: 'https://github.com/Amrittt22/DevFlow' }
    },
    'redis-leaderboard': {
      short: 'Redis leaderboard',
      title: 'Redis Leaderboard',
      type: '/Open Source API',
      tags: ['Redis', 'Docker'],
      desc: 'A live leaderboard app with a browser frontend and JSON API served from the same Node.js + Express server. It displays the top 10 users with scores and ranks, refreshes automatically every five seconds, increments post-view counters, and looks up individual ranks. Redis Sorted Sets (ZSET) power the atomic score updates and rank lookups, and Docker Compose starts the app and Redis together so a clone runs anywhere without installing Redis.',
      service: 'Backend & Data Systems',
      tools: 'Node.js · Express · Redis Sorted Sets · Docker Compose · REST API',
      shots: ['assets/redis-leaderboard.png'],
      action: { label: 'View on GitHub', url: 'https://github.com/Amrittt22/live-leaderboard-using-redis' }
    },
    stratadb: {
      short: 'Storage engine',
      title: 'StrataDB',
      type: '/LSM-Tree Storage Engine',
      tags: ['C++17', 'React Dashboard'],
      desc: 'A persistent C++17 LSM-tree key-value storage engine with a live React dashboard. Writes append to a binary WAL and apply to a SkipList-backed MemTable; at the flush threshold the MemTable becomes an immutable SSTable with a Bloom filter and an advanced manifest checkpoint. Reads merge the MemTable and SSTables by sequence number, tombstones mark deletes until compaction, and recovery replays the WAL after the checkpoint. A small C++ HTTP API exposes PUT, GET, DELETE, ordered range scan, records, and stats, and the dark-theme dashboard provides CRUD, range scan, statistics, and a Data Explorer. Ships with a GoogleTest suite (110 tests) and a repeatable local benchmark.',
      service: 'Systems Engineering, Backend & Data Systems',
      tools: 'C++17 · CMake · cpp-httplib · GoogleTest · React 19 · TypeScript · Vite · Docker · Railway · Vercel',
      shots: ['assets/stratadb-dashboard.png'],
      action: { label: 'View on GitHub', url: 'https://github.com/Amrittt22/StrataDB' }
    },
    zonify: {
      short: 'Focus timer',
      title: 'Zonify',
      type: '/Browser Extension',
      tags: ['Chrome MV3', 'React'],
      desc: 'A Pomodoro focus timer and site blocker for Chrome built on Manifest V3 with TypeScript, React 18, Vite, and @crxjs/vite-plugin — no accounts, no remote code. The live timer survives closing the popup, declarativeNetRequest blocking runs only during focus sessions with a blocked-page countdown, and an options page manages the blocklist, timer settings, and stats. An optional opt-in weekly insights service (with a mock-mode backend on Render) delivers AI summaries of aggregate weekly numbers without ever seeing raw browsing data. Ships with CI, tests, and tagged releases.',
      service: 'Developer Tools & Extensions',
      tools: 'TypeScript · React 18 · Vite · CRXJS · declarativeNetRequest · Node.js API',
      shots: ['assets/zonify-extension.svg'],
      action: { label: 'View on GitHub', url: 'https://github.com/Amrittt22/Zonify-Extension' }
    }
  };

  const esc = (str) =>
    String(str).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================
     00 · INTRO
     The A mark draws in the center, then flies to the logo
     slot in the top bar while the page fades in.
     ========================================================== */
  (function initIntro() {
    const root = document.documentElement;
    if (!root.classList.contains('has-intro')) return;
    const intro = document.getElementById('intro');
    const mark = document.getElementById('introMark');
    const logo = document.querySelector('.topbar .logo');

    const finish = () => {
      window.__introDone = true;
      root.classList.remove('has-intro', 'intro-lock', 'intro-reveal');
      if (intro) intro.hidden = true;
    };

    // Skip for reduced motion and for deep links (#work, #project=...).
    if (reduceMotion || !intro || !mark || !logo || (location.hash && location.hash.length > 1)) {
      finish();
      return;
    }

    // Always play the reveal from the top of the page.
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

    setTimeout(() => {
      const from = mark.getBoundingClientRect();
      const to = logo.getBoundingClientRect();
      if (!from.width || !to.width) {
        finish();
        return;
      }
      const dx = to.left + to.width / 2 - (from.left + from.width / 2);
      const dy = to.top + to.height / 2 - (from.top + from.height / 2);
      mark.style.transformOrigin = '50% 50%';
      mark.style.transition = 'transform 0.9s cubic-bezier(0.65, 0, 0.2, 1)';
      mark.style.transform =
        'translate(' + dx.toFixed(2) + 'px, ' + dy.toFixed(2) + 'px) scale(' + (to.width / from.width).toFixed(4) + ')';
      root.classList.add('intro-reveal');
      setTimeout(finish, 1250);
    }, 1500);
  })();

  /* ==========================================================
     02 · IST CLOCK (top bar "Based in")
     ========================================================== */
  const clockEl = document.getElementById('istClock');
  if (clockEl) {
    const tick = () => {
      try {
        clockEl.textContent = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false
        }).format(new Date());
      } catch (err) {
        clockEl.textContent = 'IST';
      }
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ==========================================================
     03 · CANVAS FIELD
     Hero: pixel-mosaic portrait sampled from assets/portrait-cutout.png
     Work: flying cloud of project thumbnails
     ========================================================== */
  (function initField() {
    const canvas = document.getElementById('field');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const heroEl = document.getElementById('hero');
    const heroContentEl = document.querySelector('.hero-content');
    const topbarEl = document.querySelector('.topbar');
    const workEl = document.getElementById('work');
    const aboutEl = document.getElementById('about');
    const card = document.getElementById('activeCard');
    const cardImg = document.getElementById('activeCardImg');
    const chipText = document.getElementById('activeChipText');
    const idxEl = document.getElementById('workIndex');
    const nameEl = document.getElementById('workName');
    const typeEl = document.getElementById('workType');
    const countEl = document.getElementById('workCount');
    const labelBtn = document.getElementById('workLabel');
    const backHome = document.getElementById('backHome');

    const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
    const smooth = (a, b, v) => {
      const t = clamp((v - a) / (b - a), 0, 1);
      return t * t * (3 - 2 * t);
    };

    let W = window.innerWidth;
    let H = window.innerHeight;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + 'px';
      canvas.style.height = H + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    /* ---------- Background stars (drift slowly behind the whole page) ---------- */
    const STAR_TINTS = [
      [190, 215, 255],
      [150, 180, 255],
      [255, 214, 170],
      [200, 170, 255],
      [140, 235, 210]
    ];
    const stars = [];
    const STAR_COUNT = 220;
    for (let i = 0; i < STAR_COUNT; i++) {
      const depth = Math.random(); // bigger dots are a little closer and faster
      const tint = Math.random() < 0.72 ? [255, 255, 255] : STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)];
      stars.push({
        x: Math.random(),
        y: Math.random(),
        s: depth < 0.55 ? 1 : depth < 0.86 ? 1.6 : 2.3,
        a: 0.2 + Math.random() * 0.55,
        vx: (Math.random() - 0.5) * 0.016 * (0.6 + depth),
        vy: -(0.005 + Math.random() * 0.012) * (0.6 + depth),
        ph: Math.random() * Math.PI * 2,
        tw: 0.8 + Math.random() * 1.8,
        fill: 'rgb(' + tint[0] + ',' + tint[1] + ',' + tint[2] + ')'
      });
    }

    /* ---------- Portrait particles ---------- */
    const cells = [];
    let portraitReady = false;

    let gridCols = 118;

    function buildPortrait() {
      const img = new Image();
      img.onload = () => {
        const GW = 118;
        gridCols = GW;
        const GH = Math.max(8, Math.round((GW * img.height) / img.width));
        const off = document.createElement('canvas');
        off.width = GW;
        off.height = GH;
        const octx = off.getContext('2d', { willReadFrequently: true });
        if (!octx) return;
        octx.drawImage(img, 0, 0, GW, GH);
        let data;
        try {
          data = octx.getImageData(0, 0, GW, GH).data;
        } catch (err) {
          return;
        }

        // Remove the white studio background connected to the image border
        // (flood fill), so the white shirt inside the cutout stays intact.
        const bg = new Uint8Array(GW * GH);
        const isLight = (x, y) => {
          const i = (y * GW + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const mx = Math.max(r, g, b);
          const mn = Math.min(r, g, b);
          return mx > 228 && mx - mn < 30;
        };
        // Seed top, left and right edges only — the white shirt touches the
        // bottom edge of the photo, so the bottom edge is not a seed.
        const stack = [];
        for (let x = 0; x < GW; x++) {
          stack.push([x, 0]);
        }
        for (let y = 0; y < GH; y++) {
          stack.push([0, y], [GW - 1, y]);
        }
        while (stack.length) {
          const pair = stack.pop();
          const x = pair[0];
          const y = pair[1];
          if (x < 0 || y < 0 || x >= GW || y >= GH) continue;
          const k = y * GW + x;
          if (bg[k] || !isLight(x, y)) continue;
          bg[k] = 1;
          stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
        }

        for (let y = 0; y < GH; y++) {
          for (let x = 0; x < GW; x++) {
            const k = y * GW + x;
            if (bg[k]) continue;
            const i = k * 4;
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];
            const a = data[i + 3];
            if (a < 40) continue;
            if (Math.random() < 0.015) continue;

            // White only: every pixel is white, and only its brightness
            // comes from the photo. No colors and no confetti.
            const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
            const bright = Math.min(255, Math.round(48 + 207 * Math.pow(lum, 0.78)));

            cells.push({
              u: (x + 0.5) / GW,
              v: (y + 0.5) / GH,
              k: 0.9 + Math.random() * 0.22,
              a: 0.95 + Math.random() * 0.05,
              fill: 'rgb(' + bright + ',' + bright + ',' + bright + ')',
              fx: (Math.random() * 2 - 1) * 1.5,
              fy: (Math.random() * 2 - 1) * 1.25,
              fz: 0.45 + Math.random() * 2.2,
              ph: Math.random() * Math.PI * 2
            });
          }
        }
        portraitReady = true;
      };
      img.src = 'assets/portrait-cutout.png';
    }
    buildPortrait();

    /* ---------- Flying project thumbnails ---------- */
    const tileImgs = WORK_ORDER.map((key) => {
      const im = new Image();
      im.src = PROJECTS[key].shots[0];
      return im;
    });

    const TILE_COUNT = 100;
    const tiles = [];
    for (let i = 0; i < TILE_COUNT; i++) {
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.sqrt(Math.random()) * 1.06;
      tiles.push({
        img: i % tileImgs.length,
        x: Math.cos(ang) * rad,
        y: Math.sin(ang) * rad * 0.94,
        z: Math.random(),
        size: 22 + Math.random() * 22
      });
    }

    /* ---------- Scroll-driven work selector ---------- */
    let activeIdx = -1;

    function setActive(idx) {
      if (idx === activeIdx) return;
      activeIdx = idx;
      const key = WORK_ORDER[idx];
      const p = PROJECTS[key];
      if (!p) return;
      if (idxEl) idxEl.textContent = String(idx + 1).padStart(3, '0');
      if (nameEl) nameEl.textContent = p.title;
      if (typeEl) typeEl.textContent = p.type.replace(/^\//, '');
      if (countEl) countEl.textContent = idx + 1 + ' of ' + WORK_ORDER.length + ' works';
      if (chipText) chipText.textContent = p.short;
      if (cardImg && cardImg.getAttribute('src') !== p.shots[0]) {
        cardImg.src = p.shots[0];
        cardImg.alt = p.title + ' preview';
      }
      if (card) {
        card.dataset.project = key;
        card.classList.remove('is-swapping');
        void card.offsetWidth;
        card.classList.add('is-swapping');
      }
      if (labelBtn) {
        labelBtn.dataset.project = key;
        labelBtn.setAttribute('aria-label', 'Open details for ' + p.title);
      }
    }

    if (backHome) {
      backHome.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
    }

    /* ---------- Render loop ---------- */
    const start = performance.now();

    function frame(now) {
      const time = reduceMotion ? 0 : (now - start) / 1000;
      const scrollY = window.scrollY || window.pageYOffset || 0;

      const heroH = heroEl ? heroEl.offsetHeight : H;
      const workTop = workEl ? workEl.offsetTop : H;
      const workH = workEl ? workEl.offsetHeight : H;
      const aboutTop = aboutEl ? aboutEl.offsetTop : Number.MAX_SAFE_INTEGER;
      const vh = window.innerHeight;

      const span = Math.max(1, workH - vh);
      const pRaw = clamp((scrollY - workTop) / span, 0, 1);
      const idx = clamp(Math.floor(pRaw * WORK_ORDER.length), 0, WORK_ORDER.length - 1);
      setActive(idx);

      ctx.clearRect(0, 0, W, H);

      /* Background stars: always on, drifting upward, dimmed below the hero */
      const starDim = 1 - 0.45 * smooth(heroH * 0.9, aboutTop, scrollY);
      for (let i = 0; i < stars.length; i++) {
        const d = stars[i];
        const x = (((d.x + time * d.vx) % 1) + 1) % 1;
        const y = (((d.y + time * d.vy) % 1) + 1) % 1;
        const tw = 0.62 + 0.38 * Math.sin(time * d.tw + d.ph);
        ctx.globalAlpha = d.a * starDim * tw;
        ctx.fillStyle = d.fill;
        ctx.fillRect(x * W, y * H, d.s, d.s);
      }
      ctx.globalAlpha = 1;

      if (scrollY < aboutTop) {
        const minDim = Math.min(W, H);
        const cx = W * 0.5;
        const cy = H * 0.46;
        const heroT = clamp(scrollY / (heroH * 0.82), 0, 1);

        /* Flying thumbnails */
        const tileIn = smooth(0.42, 0.92, heroT);
        if (tileIn > 0.01 && scrollY >= heroH * 0.35) {
          const flight = pRaw * WORK_ORDER.length * 1.1 + time * 0.016;
          const items = [];
          for (let i = 0; i < tiles.length; i++) {
            const t = tiles[i];
            const z = (((t.z - flight) % 1) + 1) % 1;
            const zz = 0.2 + z * 2.5;
            items.push({ t: t, zz: zz, s: 1 / zz });
          }
          items.sort((a, b) => b.zz - a.zz);

          const spread = minDim * 0.42;
          for (let i = 0; i < items.length; i++) {
            const it = items[i];
            const im = tileImgs[it.t.img];
            if (!im || !im.complete || !im.naturalWidth) continue;
            const s = it.s;
            const w = it.t.size * s * 1.55;
            const h = it.t.size * s;
            const x = cx + it.t.x * spread * s;
            const y = cy + it.t.y * spread * s * 0.9;
            if (x + w * 0.5 < 0 || x - w * 0.5 > W || y + h * 0.5 < 0 || y - h * 0.5 > H) continue;

            let a = clamp((it.zz - 0.2) / 0.17, 0, 1);
            a *= tileIn * 0.92;
            if (a <= 0.01) continue;

            const rx = x - w * 0.5;
            const ry = y - h * 0.5;
            const rad = Math.min(w, h) * 0.1;
            ctx.globalAlpha = a;
            ctx.save();
            ctx.beginPath();
            if (ctx.roundRect) ctx.roundRect(rx, ry, w, h, rad);
            else ctx.rect(rx, ry, w, h);
            ctx.clip();
            const ir = im.naturalWidth / im.naturalHeight;
            const br = w / h;
            let sw;
            let sh;
            let sx;
            let sy;
            if (ir > br) {
              sh = im.naturalHeight;
              sw = sh * br;
              sx = (im.naturalWidth - sw) / 2;
              sy = 0;
            } else {
              sw = im.naturalWidth;
              sh = sw / br;
              sx = 0;
              sy = (im.naturalHeight - sh) / 2;
            }
            ctx.drawImage(im, sx, sy, sw, sh, rx, ry, w, h);
            ctx.restore();
          }
        }

        /* Portrait particles */
        if (portraitReady && cells.length && heroT < 1) {
          const pAlpha = 1 - smooth(0.7, 1, heroT);
          // Fit the whole square photo between the top bar and the hero text.
          const topbarH = topbarEl ? topbarEl.offsetHeight : 84;
          const contentH = heroContentEl ? heroContentEl.offsetHeight : 230;
          const padTop = topbarH + 8;
          const availH = Math.max(160, heroH - padTop - contentH - 26);
          const boxH = Math.min(availH, W * 0.94, 860);
          const boxW = boxH;
          const boxL = (W - boxW) / 2;
          const boxT = padTop + Math.max(0, (availH - boxH) / 2);
          const cellSize = boxW / (gridCols || 118);
          const ang = time * 0.05 + scrollY * 0.0011;
          const ca = Math.cos(ang);
          const sa = Math.sin(ang);
          const R = minDim * 0.5;
          // Eased scatter: starts slowly, then the photo breaks apart fast.
          const e = heroT < 0.5 ? 4 * heroT * heroT * heroT : 1 - Math.pow(-2 * heroT + 2, 3) / 2;

          for (let i = 0; i < cells.length; i++) {
            const c = cells[i];
            const hx = boxL + c.u * boxW;
            const hy = boxT + c.v * boxH;
            let px = hx;
            let py = hy;
            const baseSz = Math.max(1.4, cellSize * c.k);
            let sz = baseSz;
            if (e > 0.001) {
              const s = 1 / c.fz;
              const fxr = c.fx * ca - c.fy * sa;
              const fyr = c.fx * sa + c.fy * ca;
              const gx = cx + fxr * R * s * 0.82;
              const gy = cy + fyr * R * s * 0.66;
              px = hx + (gx - hx) * e;
              py = hy + (gy - hy) * e;
              sz = baseSz + (baseSz * s * 0.8 - baseSz) * e;
            }
            if (px < -12 || px > W + 12 || py < -12 || py > H + 12) continue;
            ctx.globalAlpha = c.a * pAlpha * (0.95 + 0.05 * Math.sin(time * 1.7 + c.ph));
            ctx.fillStyle = c.fill;
            ctx.fillRect(px, py, sz, sz);
          }
        }

        ctx.globalAlpha = 1;
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  })();

  /* ==========================================================
     04 · PROJECT DETAIL PANEL
     ========================================================== */
  const panel = document.getElementById('projectPanel');
  const projectClose = document.getElementById('projectClose');
  const projectCopy = document.getElementById('projectCopy');
  const projectAction = document.getElementById('projectAction');
  const projectKicker = document.getElementById('projectKicker');
  const projectTitle = document.getElementById('projectTitle');
  const projectDesc = document.getElementById('projectDesc');
  const projectService = document.getElementById('projectService');
  const projectTools = document.getElementById('projectTools');
  const projectShots = document.getElementById('projectShots');

  let currentKey = null;
  let copyTimer = 0;

  function openProject(key) {
    const p = PROJECTS[key];
    if (!panel || !p) return;
    currentKey = key;
    if (projectKicker) projectKicker.textContent = p.tags.join(' · ');
    if (projectTitle) projectTitle.textContent = p.title;
    if (projectDesc) projectDesc.textContent = p.desc;
    if (projectService) projectService.textContent = p.service;
    if (projectTools) projectTools.textContent = p.tools;
    if (projectShots) {
      projectShots.innerHTML = p.shots
        .map(
          (src) =>
            '<figure class="panel-shot"><img src="' +
            esc(src) +
            '" alt="' +
            esc(p.title) +
            ' preview" loading="lazy" decoding="async" /></figure>'
        )
        .join('');
    }
    if (projectAction) {
      projectAction.innerHTML = p.action
        ? '<a class="pill-white" href="' +
          esc(p.action.url) +
          '" target="_blank" rel="noopener noreferrer"><span>' +
          esc(p.action.label) +
          '</span><span aria-hidden="true">↗</span></a>'
        : '';
    }
    if (projectCopy) projectCopy.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg><span>Copy link</span>';
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.classList.add('panel-open');
    panel.scrollTop = 0;
    if (projectClose) projectClose.focus({ preventScroll: true });
  }

  function closeProject() {
    if (!panel || !panel.classList.contains('is-open')) return;
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('panel-open');
  }

  const workCard = document.getElementById('activeCard');
  const workLabel = document.getElementById('workLabel');
  if (workCard) workCard.addEventListener('click', () => openProject(workCard.dataset.project));
  if (workLabel) workLabel.addEventListener('click', () => openProject(workLabel.dataset.project));
  if (projectClose) projectClose.addEventListener('click', closeProject);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProject();
  });

  document.addEventListener('click', (e) => {
    if (!panel || !panel.classList.contains('is-open')) return;
    const t = e.target instanceof Element ? e.target : null;
    if (!t) return;
    if (panel.contains(t)) return;
    if (t.closest('#activeCard, #workLabel')) return;
    closeProject();
  });

  document.querySelectorAll('[data-close-panel]').forEach((link) => {
    link.addEventListener('click', closeProject);
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true).catch(() => fallbackCopy(text));
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (err) {
      ok = false;
    }
    ta.remove();
    return ok;
  }

  if (projectCopy) {
    projectCopy.addEventListener('click', () => {
      if (!currentKey) return;
      const url = location.origin + location.pathname + '#project=' + currentKey;
      copyText(url).then((ok) => {
        const label = projectCopy.querySelector('span');
        if (!label) return;
        label.textContent = ok ? 'Link copied ✓' : 'Copy failed';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          label.textContent = 'Copy link';
        }, 1600);
      });
    });
  }

  // Deep link: #project=<key>
  const hashMatch = location.hash.match(/^#project=(.+)$/);
  if (hashMatch) {
    const deepKey = decodeURIComponent(hashMatch[1]);
    if (PROJECTS[deepKey]) {
      const idx = WORK_ORDER.indexOf(deepKey);
      const workEl = document.getElementById('work');
      if (workEl) {
        const vh = window.innerHeight;
        const span = Math.max(1, workEl.offsetHeight - vh);
        const targetTop = workEl.offsetTop + (span * (idx + 0.5)) / WORK_ORDER.length;
        window.scrollTo(0, targetTop);
      }
      openProject(deepKey);
    }
  }

  /* ==========================================================
     05 · LIVE LEETCODE STATS CARD
     Fetches real LeetCode numbers the first time the
     "Core Programming & DSA" row opens, with localStorage cache.
     ========================================================== */
  const dsaLive = document.getElementById('dsaLive');
  const dsaCard = document.getElementById('dsaLiveCard');
  const expFloatCard = document.getElementById('experienceFloatCard');
  let loadDsaLive = () => {};
  let loadExpLeetCode = () => Promise.resolve(null);
  let lcData = null;

  if (dsaLive && dsaCard) {
    const LC_USER = 'amrittt_22';
    const LC_API = 'https://alfa-leetcode-api.onrender.com/' + LC_USER;
    const LC_FALLBACK_API = 'https://leetcode-api-faisalshohag.vercel.app/' + LC_USER;
    const LC_REFRESH_MS = 10 * 60 * 1000;
    const LC_CACHE_KEY = 'amritanshu-lc-live-v3';
    const LC_TTL_MS = 10 * 60 * 1000;
    const dsaReduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let dsaLoaded = false;
    let lcInflight = null;
    let lcFetchedAt = 0;
    let lcFailAt = 0;

    function showStaticPreview() {
      dsaCard.hidden = true;
      dsaLive.dataset.state = 'static';
      dsaCard.classList.remove('is-loading');
    }

    async function dsaFetch(url, timeoutMs = 15000) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      try {
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.json();
      } finally {
        clearTimeout(timer);
      }
    }

    function lcCacheGet(allowStale = false) {
      try {
        const raw = JSON.parse(localStorage.getItem(LC_CACHE_KEY) || 'null');
        if (!raw || !raw.d || !raw.d.solved) return null;
        if (allowStale || Date.now() - raw.t < LC_TTL_MS) return raw.d;
      } catch (cacheErr) {
        /* storage unavailable — fetch live instead */
      }
      return null;
    }

    function lcCacheSet(data) {
      try {
        localStorage.setItem(LC_CACHE_KEY, JSON.stringify({ t: Date.now(), d: data }));
      } catch (cacheErr) {
        /* non-fatal */
      }
    }

    function dsaCount(el, value) {
      if (!el) return;
      const final = value.toLocaleString('en-US');
      if (window.countUp && window.countUp.CountUp && value > 0 && !dsaReduce) {
        new window.countUp.CountUp(el, value, { duration: 1.2 }).start();
        setTimeout(() => {
          if (!el.textContent || el.textContent === '0') el.textContent = final;
        }, 1700);
      } else {
        el.textContent = final;
      }
    }

    const lcLogoPath =
      'M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z';

    function paintLcCard(container, profile, solved, contest, loading) {
      const hasLc = !!(solved && (solved.solvedProblem != null || solved.acSubmissionNum));
      const total = (solved && solved.solvedProblem) != null ? solved.solvedProblem : (solved && solved.acSubmissionNum && solved.acSubmissionNum[0] && solved.acSubmissionNum[0].count) || 0;
      const easy = (solved && solved.easySolved) || 0;
      const medium = (solved && solved.mediumSolved) || 0;
      const hard = (solved && solved.hardSolved) || 0;
      const rating = contest && contest.contestRating ? Math.round(contest.contestRating) : null;
      const rank =
        profile && profile.ranking != null
          ? profile.ranking
          : contest && contest.contestGlobalRanking != null
          ? contest.contestGlobalRanking
          : null;
      const displayName = (profile && profile.name) || 'LeetCode';
      const max = Math.max(easy, medium, hard, 1);
      const dash = '&mdash;';

      container.innerHTML =
        '<div class="dsa-live-head">' +
        '<img class="dsa-live-avatar" src="' +
        esc((profile && profile.avatar) || 'assets/leetcode-avatar.png') +
        '" alt="" onerror="this.onerror=null;this.src=&#39;assets/leetcode-avatar.png&#39;" />' +
        '<div class="dsa-live-id">' +
        '<span class="dsa-live-name">' + esc(displayName) + '</span>' +
        '<span class="dsa-live-handle">@' + esc((profile && profile.username) || LC_USER) + '</span>' +
        '</div>' +
        '<svg class="dsa-live-glyph" viewBox="0 0 24 24" fill="#FFA116"><path d="' + lcLogoPath + '"/></svg>' +
        '<span class="dsa-live-badge"><span class="live-dot"></span>LIVE</span>' +
        '</div>' +
        '<div class="dsa-live-total">' +
        (hasLc ? '<span class="dsa-live-big" data-lc="total">0</span>' : '<span class="dsa-live-big is-muted">&mdash;</span>') +
        '<span class="dsa-live-big-label">problems solved</span>' +
        '</div>' +
        '<div class="dsa-live-bars">' +
        '<div class="dsa-live-bar"><span class="dsa-bar-label">Easy</span><span class="dsa-bar-track"><span class="dsa-bar-fill" data-difficulty="easy" data-count="' + easy + '"></span></span><span class="dsa-bar-value" data-lc="easy">' + (hasLc ? '0' : dash) + '</span></div>' +
        '<div class="dsa-live-bar"><span class="dsa-bar-label">Medium</span><span class="dsa-bar-track"><span class="dsa-bar-fill" data-difficulty="medium" data-count="' + medium + '"></span></span><span class="dsa-bar-value" data-lc="medium">' + (hasLc ? '0' : dash) + '</span></div>' +
        '<div class="dsa-live-bar"><span class="dsa-bar-label">Hard</span><span class="dsa-bar-track"><span class="dsa-bar-fill" data-difficulty="hard" data-count="' + hard + '"></span></span><span class="dsa-bar-value" data-lc="hard">' + (hasLc ? '0' : dash) + '</span></div>' +
        '</div>' +
        '<div class="dsa-live-meta">' +
        '<span>Rating <b>' + (rating != null ? rating : dash) + '</b></span>' +
        '<span>Rank <b>' + (rank != null ? '#' + rank.toLocaleString('en-US') : dash) + '</b></span>' +
        '</div>';

      container.hidden = false;
      container.classList.add('is-ready');
      container.classList.toggle('is-loading', !hasLc && !!loading);
      if (!hasLc) return;

      const fillBars = () => {
        container.querySelectorAll('.dsa-bar-fill').forEach((bar) => {
          const count = parseInt(bar.dataset.count, 10) || 0;
          bar.style.width = Math.max((count / max) * 100, count > 0 ? 8 : 0) + '%';
        });
      };
      requestAnimationFrame(() => requestAnimationFrame(fillBars));
      setTimeout(fillBars, 80);

      dsaCount(container.querySelector('[data-lc="total"]'), total);
      dsaCount(container.querySelector('[data-lc="easy"]'), easy);
      dsaCount(container.querySelector('[data-lc="medium"]'), medium);
      dsaCount(container.querySelector('[data-lc="hard"]'), hard);
    }

    async function lcRequest() {
      let profile = null;
      let solved = null;
      let contest = null;

      // Primary source: alfa-leetcode-api (profile, solved split, contest rating)
      try {
        const results = await Promise.all([
          dsaFetch(LC_API).catch(() => null),
          dsaFetch(LC_API + '/solved').catch(() => null),
          dsaFetch(LC_API + '/contest').catch(() => null)
        ]);
        profile = results[0];
        solved = results[1];
        contest = results[2];
      } catch (err) {
        /* fall through to the backup source */
      }

      // Backup source: public LeetCode stats API (solved split + global rank)
      if (!solved || solved.solvedProblem == null) {
        try {
          const alt = await dsaFetch(LC_FALLBACK_API);
          if (alt && alt.totalSolved != null) {
            solved = {
              solvedProblem: alt.totalSolved,
              easySolved: alt.easySolved || 0,
              mediumSolved: alt.mediumSolved || 0,
              hardSolved: alt.hardSolved || 0
            };
            profile = Object.assign({}, profile || {}, {
              username: (profile && profile.username) || LC_USER,
              ranking: (profile && profile.ranking != null) ? profile.ranking : (alt.ranking != null ? alt.ranking : null)
            });
          }
        } catch (err) {
          /* both sources failed */
        }
      }

      if (solved && solved.solvedProblem != null) {
        return { profile: profile, solved: solved, contest: contest };
      }
      return lcCacheGet(true);
    }

    // Shared by the DSA service card and the experience preview card.
    function loadLeetCode() {
      if (lcData && Date.now() - lcFetchedAt <= LC_REFRESH_MS) return Promise.resolve(lcData);
      if (lcInflight) return lcInflight;
      if (!lcData) {
        if (lcFailAt && Date.now() - lcFailAt < 60 * 1000) return Promise.resolve(null);
        const cached = lcCacheGet();
        if (cached) {
          lcData = cached;
          lcFetchedAt = Date.now();
          return Promise.resolve(lcData);
        }
      }
      lcInflight = lcRequest()
        .then((data) => {
          lcInflight = null;
          if (data) {
            lcData = data;
            lcFetchedAt = Date.now();
            lcCacheSet(data);
            return lcData;
          }
          lcFailAt = Date.now();
          return null;
        })
        .catch(() => {
          lcInflight = null;
          lcFailAt = Date.now();
          return null;
        });
      return lcInflight;
    }
    loadExpLeetCode = loadLeetCode;

    loadDsaLive = async function loadDsaLive() {
      if (dsaLoaded && Date.now() - lcFetchedAt <= LC_REFRESH_MS) return;
      if (!dsaLoaded) {
        if (dsaCard.hidden) paintLcCard(dsaCard, null, null, null, true);
        dsaLive.dataset.state = 'live';
      }
      const data = await loadLeetCode();
      if (data) {
        paintLcCard(dsaCard, data.profile, data.solved, data.contest, false);
        dsaLive.dataset.state = 'live';
        dsaLoaded = true;
      } else if (!dsaLoaded) {
        // Both sources unreachable — keep the static 425+ graphic.
        showStaticPreview();
      }
    };
  }

  /* ==========================================================
     06 · SERVICE ROWS (hover-open on desktop, tap on touch)
     ========================================================== */
  const serviceRows = document.querySelectorAll('.svc-row');
  const isTouch = window.matchMedia('(hover: none)').matches || 'ontouchstart' in window;

  function openServiceRow(row) {
    serviceRows.forEach((other) => {
      if (other !== row) {
        other.classList.remove('is-open');
        const head = other.querySelector('.svc-head');
        const arrow = other.querySelector('.svc-arrow');
        if (head) head.setAttribute('aria-expanded', 'false');
        if (arrow) arrow.textContent = '↗';
      }
    });
    row.classList.add('is-open');
    const head = row.querySelector('.svc-head');
    const arrow = row.querySelector('.svc-arrow');
    if (head) head.setAttribute('aria-expanded', 'true');
    if (arrow) arrow.textContent = '✕';

    if (row.querySelector('#dsaLive')) {
      try {
        loadDsaLive();
      } catch (err) {
        /* not ready yet */
      }
    }
  }

  function closeServiceRow(row) {
    row.classList.remove('is-open');
    const head = row.querySelector('.svc-head');
    const arrow = row.querySelector('.svc-arrow');
    if (head) head.setAttribute('aria-expanded', 'false');
    if (arrow) arrow.textContent = '↗';
  }

  serviceRows.forEach((row) => {
    if (!isTouch) {
      row.addEventListener('mouseenter', () => openServiceRow(row));
      row.addEventListener('mouseleave', () => closeServiceRow(row));
    }
    const head = row.querySelector('.svc-head');
    if (head) {
      head.addEventListener('click', () => {
        row.classList.contains('is-open') ? closeServiceRow(row) : openServiceRow(row);
      });
    }
  });

  /* ==========================================================
     07 · EXPERIENCE FLOATING CURSOR PREVIEW
     ========================================================== */
  const expFloat = document.getElementById('experienceFloat');
  const expFloatImg = document.getElementById('experienceFloatImg');
  const expRows = document.querySelectorAll('.exp-row');

  let floatRAF = null;
  let floatX = 0;
  let floatY = 0;

  function floatLoop() {
    if (expFloat) expFloat.style.transform = 'translate(' + floatX + 'px, ' + floatY + 'px)';
    floatRAF = null;
  }

  if (expFloat && expFloatImg && expFloatCard) {
    let cycleTimer = null;
    let swapTimer = null;
    let hoverToken = 0;

    const stopExpCycle = () => {
      if (cycleTimer) {
        clearInterval(cycleTimer);
        cycleTimer = null;
      }
      if (swapTimer) {
        clearTimeout(swapTimer);
        swapTimer = null;
      }
      expFloatImg.style.opacity = '1';
    };

    expRows.forEach((row) => {
      // A row can list several previews (comma separated) to cycle through,
      // or ask for the live LeetCode card with data-live="leetcode".
      const previews = (row.dataset.previews || row.dataset.preview || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const isLiveLc = row.dataset.live === 'leetcode';

      row.addEventListener('mouseenter', () => {
        stopExpCycle();
        hoverToken += 1;
        if (!previews.length && !isLiveLc) {
          expFloat.classList.remove('is-visible');
          return;
        }
        expFloat.style.left = '0px';
        expFloat.style.top = '0px';
        expFloat.style.marginLeft = '-120px';
        expFloat.style.marginTop = '-165px';

        if (isLiveLc) {
          // Same live LeetCode card as the "Core Programming & DSA" service row.
          const token = hoverToken;
          if (lcData) {
            paintLcCard(expFloatCard, lcData.profile, lcData.solved, lcData.contest, false);
          } else {
            paintLcCard(expFloatCard, null, null, null, true);
          }
          expFloatImg.hidden = true;
          expFloatCard.hidden = false;
          expFloat.classList.add('is-visible');
          loadExpLeetCode().then((data) => {
            if (token !== hoverToken) return;
            if (data) {
              paintLcCard(expFloatCard, data.profile, data.solved, data.contest, false);
              expFloatImg.hidden = true;
              expFloatCard.hidden = false;
            } else {
              // Both sources down — show the static graphic instead.
              expFloatCard.hidden = true;
              expFloatImg.src = 'assets/leetcode-stats.svg';
              expFloatImg.hidden = false;
            }
          });
          return;
        }

        let index = 0;
        expFloatCard.hidden = true;
        expFloatImg.hidden = false;
        expFloatImg.src = previews[0];
        expFloatImg.style.opacity = '1';
        expFloat.classList.add('is-visible');

        if (previews.length > 1) {
          cycleTimer = setInterval(() => {
            index = (index + 1) % previews.length;
            const next = previews[index];
            expFloatImg.style.opacity = '0';
            swapTimer = setTimeout(() => {
              expFloatImg.src = next;
              expFloatImg.style.opacity = '1';
            }, 140);
          }, 1100);
        }
      });

      row.addEventListener('mousemove', (e) => {
        floatX = e.clientX;
        floatY = e.clientY;
        if (!floatRAF) floatRAF = requestAnimationFrame(floatLoop);
      });

      row.addEventListener('mouseleave', () => {
        stopExpCycle();
        hoverToken += 1;
        expFloat.classList.remove('is-visible');
      });
    });
  }

  /* ==========================================================
     08 · REVEAL ON SCROLL
     ========================================================== */
  const revealTargets = document.querySelectorAll(
    '.section .eyebrow, .section .display, .section .lead, .about-stats, .section-sub, .svc-row, .exp-row, .contact-title, .contact-side, .contact-socials, .site-footer'
  );

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-inview'));
  } else {
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-inview');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  /* ==========================================================
     09 · HERO NAME FIT (edge-to-edge, like the reference)
     ========================================================== */
  function fitHeroName() {
    const hero = document.getElementById('hero');
    const span = document.getElementById('heroNameText');
    if (!hero || !span) return;
    const cs = getComputedStyle(hero);
    const gutter = parseFloat(cs.paddingLeft) || 24;
    const avail = hero.clientWidth - gutter * 2 - 4;
    span.style.fontSize = '100px';
    const w = span.getBoundingClientRect().width || 1;
    let size = (100 * avail) / w * 0.995;
    size = Math.min(size, 300, window.innerHeight * 0.28);
    span.style.fontSize = size.toFixed(2) + 'px';
  }
  fitHeroName();
  window.addEventListener('resize', fitHeroName);
  window.addEventListener('load', fitHeroName);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(fitHeroName).catch(() => {});
  }

  /* ==========================================================
     10 · MAILTO FALLBACK
     Open a Gmail compose tab when no mail handler takes over.
     ========================================================== */
  document.addEventListener('click', (event) => {
    const target =
      event.target instanceof Element ? event.target.closest('a[href^="mailto:"]') : null;
    if (!target) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const address = decodeURIComponent(
      target.getAttribute('href').replace(/^mailto:/i, '').split('?')[0]
    );
    if (!address) return;

    event.preventDefault();
    window.open(
      'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(address),
      '_blank',
      'noopener'
    );
  });
});
