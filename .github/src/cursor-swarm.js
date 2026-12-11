/**
 * cursor-swarm.js
 * Original Figma-style Multi-Cursor Page Builder & Boids Flocking Engine.
 *
 * Behaviour:
 *   1. After the preloader settles, collects cards, images/videos, headings,
 *      paragraphs, stats, buttons, and divider lines across the page.
 *   2. Conceals unbuilt elements (`visibility: hidden`) and dispatches a swarm
 *      of multiplayer cursors (crosshair, I-beam, pen, arrow) with name tags
 *      to draw selection boxes (with corner handles & WxH badges), wipe/type
 *      every text block, and draw every image/frame as you scroll.
 *   3. Supports bi-directional scrolling (both top-to-bottom AND bottom-to-top):
 *      elements that scroll completely offscreen reset cleanly and rebuild
 *      whenever you scroll back to them.
 *   4. Moving the mouse prioritizes elements near the pointer; idle cursors
 *      and `Go live` mode orbit the pointer with a 52px repulsion halo.
 */
(function () {
  'use strict';

  if (window.__khalidCursorSwarm) return;

  function getProfile() {
    const vw = window.innerWidth || 1280;
    if (vw <= 540) {
      return {
        minAgents: 4,
        maxAgents: 4,
        flockAgents: 4,
        repulse: 38,
        neighbor: 96,
        sep: 54,
        orbitMin: 42,
        orbitMax: 88
      };
    }
    if (vw <= 960) {
      return {
        minAgents: 5,
        maxAgents: 5,
        flockAgents: 5,
        repulse: 48,
        neighbor: 112,
        sep: 62,
        orbitMin: 64,
        orbitMax: 124
      };
    }
    return {
      minAgents: 6,
      maxAgents: 7,
      flockAgents: 7,
      repulse: 60,
      neighbor: 128,
      sep: 72,
      orbitMin: 88,
      orbitMax: 172
    };
  }

  const BLUE = '#0D99FF';

  const AGENT_NAMES = ['KHALID'];

  const PALETTE = [
    '#F24E1E', '#A259FF', '#1ABCFE', '#0ACF83',
    '#FF7262', '#FFC700', '#9747FF', '#E8467C',
    '#14AE5C', '#0D99FF', '#FF8A00', '#00B5CE'
  ];

  const ARROW_PATH =
    'M4.6 3.9 C4.2 3.1 4.9 2.4 5.7 2.8 L20.6 9.4 C21.5 9.8 21.4 11.1 20.4 11.3 ' +
    'L13.9 12.9 C13.4 13 13 13.4 12.9 13.9 L11.3 20.4 C11.1 21.4 9.8 21.5 9.4 20.6 Z';

  const HOTSPOTS = {
    arrow: [5, 3.5],
    cross: [12, 12],
    ibeam: [12, 12],
    pen: [4, 4]
  };

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOut(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function isLightColor(hex) {
    return hex.toUpperCase() === '#FFC700';
  }

  function cursorShapeSVG(shape, color) {
    const stroke = 'stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"';
    switch (shape) {
      case 'cross':
        return (
          `<g stroke="#FFFFFF" stroke-width="3.2" stroke-linecap="round">` +
          `<path d="M12 4.5 V19.5 M4.5 12 H19.5"/></g>` +
          `<g stroke="${color}" stroke-width="1.6" stroke-linecap="round">` +
          `<path d="M12 4.5 V19.5 M4.5 12 H19.5"/></g>`
        );
      case 'ibeam':
        return (
          `<g stroke="#FFFFFF" stroke-width="3" stroke-linecap="round">` +
          `<path d="M9 5 H15 M12 5 V19 M9 19 H15"/></g>` +
          `<g stroke="${color}" stroke-width="1.5" stroke-linecap="round">` +
          `<path d="M9 5 H15 M12 5 V19 M9 19 H15"/></g>`
        );
      case 'pen':
        return (
          `<path d="M17.4 10.6 L20.6 13.8 L13.8 20.6 L10.6 17.4 Z" fill="${color}" ${stroke}/>` +
          `<path d="M3.5 3.5 L13.1 6.3 L17.4 10.6 L10.6 17.4 L6.3 13.1 Z" fill="${color}" ${stroke}/>` +
          `<path d="M4.2 4.2 L8.9 8.9" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round"/>` +
          `<circle cx="10.2" cy="10.2" r="1.6" fill="none" stroke="#FFFFFF" stroke-width="1.2"/>`
        );
      case 'arrow':
      default:
        return `<path d="${ARROW_PATH}" fill="${color}" ${stroke}/>`;
    }
  }

  function shouldDisable() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('swarm') === 'off' || params.get('swarm') === '0') return true;
      if (params.get('lite') === '1' || localStorage.getItem('khalid_lite') === '1') return true;
    } catch (_) {}
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    return false;
  }

  function isLiteOrReduced() {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('lite') === '1' || localStorage.getItem('khalid_lite') === '1') return true;
    } catch (_) {}
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  class CursorCycleManager {
    constructor(gapMs = 120000, activeMs = 120000) {
      this.gapMs = gapMs;
      this.activeMs = activeMs;
      this.pageLoaded = document.readyState === 'complete';
      this.bottomReached = false;
      this.initialCompleted = false;
      this.paused = false;
      this.phase = 'initial_active'; // initial_active | reading_gap | active
      this.phaseEndsAt = 0;
      this.timerId = 0;
      this.listeners = new Set();

      if (!this.pageLoaded) {
        window.addEventListener('load', () => {
          this.pageLoaded = true;
          this.emit();
        }, { once: true });
      }
    }

    isPaused() {
      return this.paused;
    }

    getState() {
      return {
        phase: this.phase,
        paused: this.paused,
        pageLoaded: this.pageLoaded,
        bottomReached: this.bottomReached,
        initialCompleted: this.initialCompleted,
        gapMs: this.gapMs,
        activeMs: this.activeMs,
        remainingMs: this.phaseEndsAt ? Math.max(0, this.phaseEndsAt - Date.now()) : 0
      };
    }

    onCycleChange(fn) {
      if (typeof fn !== 'function') return () => {};
      this.listeners.add(fn);
      return () => this.listeners.delete(fn);
    }

    emit() {
      const state = this.getState();
      this.listeners.forEach((fn) => {
        try { fn(state); } catch (_) {}
      });
      try {
        window.dispatchEvent(new CustomEvent('khalid:cursor-state', { detail: state }));
      } catch (_) {}
    }

    startReadingGap() {
      clearTimeout(this.timerId);
      this.initialCompleted = true;
      this.bottomReached = true;
      this.paused = true;
      this.phase = 'reading_gap';
      this.phaseEndsAt = Date.now() + this.gapMs;
      document.body?.classList.add('cursor-reading-gap');
      document.body?.classList.remove('has-attractive-cursor');
      this.emit();

      this.timerId = setTimeout(() => {
        this.startActiveWindow();
      }, this.gapMs);
    }

    startActiveWindow() {
      clearTimeout(this.timerId);
      this.paused = false;
      this.phase = 'active';
      this.phaseEndsAt = Date.now() + this.activeMs;
      document.body?.classList.remove('cursor-reading-gap');
      this.emit();

      this.timerId = setTimeout(() => {
        this.startReadingGap();
      }, this.activeMs);
    }
  }

  const cursorCycle = window.__khalidCursorCycle || new CursorCycleManager(120000, 120000);
  window.__khalidCursorCycle = cursorCycle;

  function waitForPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader || preloader.classList.contains('is-done')) {
      return Promise.resolve();
    }
    return new Promise((resolve) => {
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        observer.disconnect();
        resolve();
      };
      const observer = new MutationObserver(() => {
        if (preloader.classList.contains('is-done')) done();
      });
      observer.observe(preloader, { attributes: true, attributeFilter: ['class'] });
      setTimeout(done, 3200);
    });
  }

  function injectLightDomStyles() {
    if (document.getElementById('swarm-dom-style')) return;
    const style = document.createElement('style');
    style.id = 'swarm-dom-style';
    style.textContent = `
      [data-swarm="pending"] {
        visibility: hidden !important;
        pointer-events: none !important;
      }
      [data-swarm="building"] {
        visibility: visible !important;
      }
      @media (pointer: fine) {
        body.has-attractive-cursor,
        body.has-attractive-cursor *:not(input):not(textarea):not(select):not([contenteditable="true"]) {
          cursor: none !important;
        }
        body.has-attractive-cursor input,
        body.has-attractive-cursor textarea,
        body.has-attractive-cursor select,
        body.has-attractive-cursor [contenteditable="true"] {
          cursor: text !important;
        }
      }
    `;
    document.head.appendChild(style);
  }

  class MainCursorController {
    constructor() {
      this.x = -100;
      this.y = -100;
      this.rx = -100;
      this.ry = -100;
      this.prevX = -100;
      this.tilt = 0;
      this.scale = 1;
      this.visible = false;
      this.isTextInput = false;
      this.isHover = false;
      this.label = '';
      this.lastTs = performance.now();
      this.rafId = 0;

      this.host = document.createElement('div');
      this.host.id = 'main-cursor-host';
      this.host.setAttribute('aria-hidden', 'true');
      this.host.style.cssText =
        'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9900;overflow:hidden;';

      this.shadow = this.host.attachShadow({ mode: 'open' });
      this.shadow.innerHTML = `
        <style>
          :host {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 9900;
            overflow: hidden;
          }
          .mc-ring {
            position: absolute;
            left: 0;
            top: 0;
            width: 34px;
            height: 34px;
            margin: -17px 0 0 -17px;
            border-radius: 999px;
            border: 1.5px solid rgba(242, 92, 5, 0.58);
            background: radial-gradient(circle, rgba(242, 92, 5, 0.12) 0%, rgba(242, 92, 5, 0) 70%);
            box-shadow: 0 0 18px rgba(242, 92, 5, 0.22);
            display: flex;
            align-items: center;
            justify-content: center;
            font: 700 9.5px/1 "JetBrains Mono", Inter, system-ui, sans-serif;
            letter-spacing: 0.12em;
            color: #FFFFFF;
            opacity: 0;
            will-change: transform, width, height, margin, opacity;
            transition: width 0.22s cubic-bezier(0.2, 0.8, 0.2, 1),
                        height 0.22s cubic-bezier(0.2, 0.8, 0.2, 1),
                        margin 0.22s cubic-bezier(0.2, 0.8, 0.2, 1),
                        border-color 0.22s ease,
                        background 0.22s ease,
                        box-shadow 0.22s ease,
                        opacity 0.2s ease;
          }
          .mc-ring::after {
            content: '';
            position: absolute;
            inset: -4px;
            border-radius: 999px;
            border: 1px dashed rgba(255, 138, 0, 0.35);
            animation: mcSpin 7s linear infinite;
          }
          @keyframes mcSpin {
            to { transform: rotate(360deg); }
          }
          .mc-ring.is-hover {
            width: 48px;
            height: 48px;
            margin: -24px 0 0 -24px;
            border-color: #FF8A00;
            background: radial-gradient(circle, rgba(242, 92, 5, 0.22) 0%, rgba(242, 92, 5, 0.03) 72%);
            box-shadow: 0 0 24px rgba(242, 92, 5, 0.42);
          }
          .mc-ring.is-label {
            width: 68px;
            height: 68px;
            margin: -34px 0 0 -34px;
            border-color: #FFFFFF;
            background: linear-gradient(135deg, rgba(242, 92, 5, 0.92), rgba(255, 138, 0, 0.92));
            box-shadow: 0 8px 26px rgba(242, 92, 5, 0.45);
          }
          .mc-pointer {
            position: absolute;
            left: 0;
            top: 0;
            width: 34px;
            height: 34px;
            margin: -3px 0 0 -3px;
            opacity: 0;
            overflow: visible;
            will-change: transform, opacity;
            filter: drop-shadow(0 3px 8px rgba(0, 0, 0, 0.36));
            transition: opacity 0.16s ease;
          }
          .mc-led {
            transform-origin: 11px 20px;
            animation: mcLedPulse 1.4s ease-in-out infinite;
          }
          .mc-wave-1 {
            animation: mcWavePulse 1.6s ease-out infinite;
          }
          .mc-wave-2 {
            animation: mcWavePulse 1.6s ease-out 0.35s infinite;
          }
          .mc-headset {
            transform-origin: 19px 20px;
            animation: mcFloat 2.4s ease-in-out infinite;
          }
          @keyframes mcLedPulse {
            0%, 100% { opacity: 1; transform: scale(1); }
            50% { opacity: 0.45; transform: scale(0.75); }
          }
          @keyframes mcWavePulse {
            0% { opacity: 0.95; }
            60% { opacity: 0.25; }
            100% { opacity: 0.95; }
          }
          @keyframes mcFloat {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-1.1px); }
          }
          .mc-ripple {
            position: absolute;
            left: 0;
            top: 0;
            width: 14px;
            height: 14px;
            margin: -7px 0 0 -7px;
            border-radius: 50%;
            border: 1.5px solid #FF8A00;
            pointer-events: none;
            animation: mcRipple 0.42s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          }
          @keyframes mcRipple {
            0% {
              transform: translate3d(var(--rx), var(--ry), 0) scale(0.7);
              opacity: 0.95;
            }
            100% {
              transform: translate3d(var(--rx), var(--ry), 0) scale(3.8);
              opacity: 0;
            }
          }
          @media (max-width: 960px) {
            .mc-pointer {
              width: 30px;
              height: 30px;
            }
            .mc-ring {
              width: 30px;
              height: 30px;
              margin: -15px 0 0 -15px;
            }
            .mc-ring.is-hover {
              width: 42px;
              height: 42px;
              margin: -21px 0 0 -21px;
            }
          }
          @media (max-width: 540px) {
            .mc-pointer {
              width: 26px;
              height: 26px;
            }
            .mc-ring {
              width: 26px;
              height: 26px;
              margin: -13px 0 0 -13px;
            }
            .mc-ring.is-hover {
              width: 36px;
              height: 36px;
              margin: -18px 0 0 -18px;
            }
          }
        </style>
        <div class="mc-ring"></div>
        <svg class="mc-pointer" viewBox="0 0 34 34" aria-hidden="true">
          <defs>
            <linearGradient id="mcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#FF9A2E"/>
              <stop offset="55%" stop-color="#F25C05"/>
              <stop offset="100%" stop-color="#C83D00"/>
            </linearGradient>
          </defs>
          <!-- Precision click tip at (2.8, 2.8) -->
          <path d="M2.8 2.8 L11.4 6.2 L7.1 7.6 L5.6 11.8 Z" fill="url(#mcGrad)" stroke="#FFFFFF" stroke-width="1.5" stroke-linejoin="round"/>
          <!-- Animated IT Support Headset -->
          <g class="mc-headset">
            <!-- Outer white contrast halo for light & dark sections -->
            <path d="M11.5 18.8 A7.5 7.5 0 0 1 26.5 18.8" fill="none" stroke="#FFFFFF" stroke-width="4.2" stroke-linecap="round"/>
            <path d="M26.5 23.2 Q26.5 28.4 20.6 28.4" fill="none" stroke="#FFFFFF" stroke-width="3.4" stroke-linecap="round"/>
            <rect x="8.6" y="16.5" width="4.8" height="8" rx="2.4" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.6"/>
            <rect x="24.6" y="16.5" width="4.8" height="8" rx="2.4" fill="#FFFFFF" stroke="#FFFFFF" stroke-width="1.6"/>
            <!-- Main orange IT headset -->
            <path d="M11.5 18.8 A7.5 7.5 0 0 1 26.5 18.8" fill="none" stroke="url(#mcGrad)" stroke-width="2.2" stroke-linecap="round"/>
            <rect x="9.1" y="17" width="3.8" height="7" rx="1.9" fill="url(#mcGrad)"/>
            <rect x="25.1" y="17" width="3.8" height="7" rx="1.9" fill="url(#mcGrad)"/>
            <!-- Boom mic + glowing capsule -->
            <path d="M26.5 23.2 Q26.5 28.4 20.6 28.4" fill="none" stroke="#1F140E" stroke-width="1.6" stroke-linecap="round"/>
            <circle cx="19.6" cy="28.4" r="1.9" fill="#0ACF83" stroke="#FFFFFF" stroke-width="1"/>
            <!-- Live green status LED on earcup -->
            <circle class="mc-led" cx="11" cy="20.5" r="1.5" fill="#0ACF83"/>
            <!-- Animated live signal arcs -->
            <path class="mc-wave-1" d="M26.8 9.2 A4.5 4.5 0 0 1 30.2 12.6" fill="none" stroke="#0ACF83" stroke-width="1.5" stroke-linecap="round"/>
            <path class="mc-wave-2" d="M28.4 6.6 A7.2 7.2 0 0 1 32.8 11.2" fill="none" stroke="#FF8A00" stroke-width="1.4" stroke-linecap="round"/>
          </g>
        </svg>
      `;

      this.ringEl = this.shadow.querySelector('.mc-ring');
      this.ptrEl = this.shadow.querySelector('.mc-pointer');

      this.onMove = this.onMove.bind(this);
      this.onDown = this.onDown.bind(this);
      this.onUp = this.onUp.bind(this);
      this.onOver = this.onOver.bind(this);
      this.onLeave = this.onLeave.bind(this);
      this.onTouchMove = this.onTouchMove.bind(this);
      this.onTouchEnd = this.onTouchEnd.bind(this);
      this.onCycleState = this.onCycleState.bind(this);
      this.touchHideTimer = 0;
      this.tick = this.tick.bind(this);
    }

    onCycleState(state) {
      if (state.paused) {
        this.visible = false;
        this.ptrEl.style.opacity = '0';
        this.ringEl.style.opacity = '0';
        document.body.classList.remove('has-attractive-cursor');
      }
    }

    start() {
      injectLightDomStyles();
      document.body.appendChild(this.host);
      cursorCycle.onCycleChange(this.onCycleState);
      window.addEventListener('pointermove', this.onMove, { passive: true });
      window.addEventListener('pointerdown', this.onDown, { passive: true });
      window.addEventListener('pointerup', this.onUp, { passive: true });
      window.addEventListener('touchstart', this.onTouchMove, { passive: true });
      window.addEventListener('touchmove', this.onTouchMove, { passive: true });
      window.addEventListener('touchend', this.onTouchEnd, { passive: true });
      document.addEventListener('pointerover', this.onOver, { passive: true });
      document.documentElement.addEventListener('pointerleave', this.onLeave);
      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    }

    updateAt(x, y, isMouse) {
      if (cursorCycle.isPaused()) {
        this.visible = false;
        this.ptrEl.style.opacity = '0';
        this.ringEl.style.opacity = '0';
        document.body.classList.remove('has-attractive-cursor');
        return;
      }
      clearTimeout(this.touchHideTimer);
      if (!this.visible) {
        this.visible = true;
        this.rx = x;
        this.ry = y;
      }
      if (isMouse) {
        document.body.classList.add('has-attractive-cursor');
      } else {
        document.body.classList.remove('has-attractive-cursor');
      }
      const dx = this.prevX >= 0 ? x - this.prevX : 0;
      this.prevX = x;
      this.x = x;
      this.y = y;
      this.tilt = clamp(dx * 0.45, -12, 12);

      const showCustom = !this.isTextInput;
      this.ptrEl.style.opacity = showCustom && !this.label ? '1' : '0';
      this.ringEl.style.opacity = showCustom ? '1' : '0';
      this.ptrEl.style.transform = `translate3d(${this.x}px, ${this.y}px, 0) rotate(${this.tilt.toFixed(1)}deg) scale(${this.scale})`;
    }

    onMove(e) {
      const isMouse = !e.pointerType || e.pointerType === 'mouse';
      this.updateAt(e.clientX, e.clientY, isMouse);
    }

    onTouchMove(e) {
      const t = e.touches && e.touches[0];
      if (!t) return;
      this.updateAt(t.clientX, t.clientY, false);
    }

    onTouchEnd() {
      clearTimeout(this.touchHideTimer);
      this.touchHideTimer = setTimeout(() => {
        if (!document.body.classList.contains('has-attractive-cursor')) {
          this.visible = false;
          this.ptrEl.style.opacity = '0';
          this.ringEl.style.opacity = '0';
        }
      }, 2200);
    }

    onOver(e) {
      if (cursorCycle.isPaused()) return;
      const target = e.target;
      if (!target || !target.closest) return;

      const textField = target.closest('input, textarea, select, [contenteditable="true"]');
      this.isTextInput = Boolean(textField);

      const labelEl = target.closest('[data-cursor]');
      const nextLabel = labelEl ? labelEl.getAttribute('data-cursor').toUpperCase() : '';
      if (nextLabel !== this.label) {
        this.label = nextLabel;
        this.ringEl.textContent = nextLabel;
        this.ringEl.classList.toggle('is-label', Boolean(nextLabel));
      }

      const clickable = target.closest(
        'a, button, summary, [role="button"], .pill-btn, .case-card, .glass-card, .bento-card, .stack-tile, .webdev-tile'
      );
      this.isHover = Boolean(clickable) && !this.isTextInput;
      this.ringEl.classList.toggle('is-hover', this.isHover && !this.label);

      if (this.visible) {
        const showCustom = !this.isTextInput;
        this.ptrEl.style.opacity = showCustom && !this.label ? '1' : '0';
        this.ringEl.style.opacity = showCustom ? '1' : '0';
      }
    }

    onDown(e) {
      if (cursorCycle.isPaused() || this.isTextInput) return;
      const isMouse = !e.pointerType || e.pointerType === 'mouse';
      if (!this.visible) {
        this.updateAt(e.clientX, e.clientY, isMouse);
      }
      this.scale = 0.82;
      this.ptrEl.style.transform = `translate3d(${this.x}px, ${this.y}px, 0) rotate(${this.tilt.toFixed(1)}deg) scale(${this.scale})`;

      const ripple = document.createElement('div');
      ripple.className = 'mc-ripple';
      ripple.style.setProperty('--rx', `${e.clientX}px`);
      ripple.style.setProperty('--ry', `${e.clientY}px`);
      this.shadow.appendChild(ripple);
      setTimeout(() => ripple.remove(), 440);
    }

    onUp() {
      this.scale = 1;
      if (this.visible) {
        this.ptrEl.style.transform = `translate3d(${this.x}px, ${this.y}px, 0) rotate(${this.tilt.toFixed(1)}deg) scale(1)`;
      }
    }

    onLeave() {
      this.visible = false;
      this.ptrEl.style.opacity = '0';
      this.ringEl.style.opacity = '0';
      document.body.classList.remove('has-attractive-cursor');
    }

    tick(now) {
      this.rafId = requestAnimationFrame(this.tick);
      if (cursorCycle.isPaused() || !this.visible || document.hidden) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
      this.lastTs = now;

      const follow = 1 - Math.exp(-dt * 14);
      this.rx += (this.x - this.rx) * follow;
      this.ry += (this.y - this.ry) * follow;
      this.tilt *= Math.exp(-dt * 12);

      const ringScale = this.scale < 1 ? 0.88 : 1;
      this.ringEl.style.transform = `translate3d(${this.rx.toFixed(1)}px, ${this.ry.toFixed(1)}px, 0) scale(${ringScale})`;
      if (!this.label && !this.isTextInput) {
        this.ptrEl.style.transform = `translate3d(${this.x}px, ${this.y}px, 0) rotate(${this.tilt.toFixed(1)}deg) scale(${this.scale})`;
      }
    }
  }

  const EXCLUDED_ANCESTORS =
    '#preloader, #nav-overlay, #cmd-palette, #case-modal-backdrop, header.site-header, .mouse-follow-img, .webdev-marquee, .hero-video-wrap';

  function collectBuildTargets() {
    const boxSelectors = [
      '.hero-console-line',
      '.webdev-card',
      '.webdev-marquee-wrap',
      '.webdev-learning-pill',
      '.stat-card',
      '.currently-card',
      '.pillar-card',
      '.cap-card',
      '.kpi-card',
      '.ring-card',
      '.case-card',
      '.timeline-card',
      '.cert-card',
      '.lead-stat',
      '.pill-btn',
      '.faq-item',
      '.terminal-window',
      '.noc-panel',
      '.contact-form',
      '#security-shader-box',
      '.leadership-media',
      '.portrait-frame',
      '.bento-card',
      '.stack-tile',
      '.fx-pill',
      'main img',
      'main video',
      '.page-shell img'
    ];

    const textSelectors = [
      'h1',
      'h2:not(.sr-only)',
      'h3',
      'h4',
      'main p:not(.sr-only)',
      '.page-shell p:not(.sr-only)',
      'main summary',
      'main li',
      'main label',
      '.hero-chapter-tag',
      '.hero-scroll-hint',
      '.chapter-label',
      '.about-lead',
      '.stat-value',
      '.stat-label',
      '.currently-lbl',
      '.currently-val',
      '.kpi-value',
      '.kpi-label',
      '.ring-title',
      '.ring-pct',
      '.lead-stat-num',
      '.lead-stat-lbl',
      '.timeline-date',
      '.timeline-role',
      '.timeline-org',
      '.case-tag',
      '.case-metric',
      '.cert-title',
      '.cert-meta',
      '.contact-detail-lbl',
      '.contact-detail-val',
      '.bento-title',
      '.bento-desc',
      '.footer-copy'
    ];

    const lineSelectors = [
      '.chapter-line',
      '.sim-underline'
    ];

    const seen = new Set();
    const candidates = [];

    const addNodes = (selectors, kind) => {
      document.querySelectorAll(selectors.join(',')).forEach((el) => {
        if (seen.has(el)) return;
        if (el.closest(EXCLUDED_ANCESTORS)) return;
        if (el.classList.contains('sr-only') || el.classList.contains('visually-hidden')) return;

        const cs = getComputedStyle(el);
        if (cs.display === 'none') return;

        const r = el.getBoundingClientRect();
        if (r.width < 10 || (kind !== 'line' && r.height < 6)) return;
        if (kind === 'text' && !el.textContent.trim()) return;

        // Avoid double-drawing a media child that covers the exact same bounds as a wrapper frame already collected
        if ((el.tagName === 'IMG' || el.tagName === 'VIDEO') && el.parentElement && seen.has(el.parentElement)) {
          const pr = el.parentElement.getBoundingClientRect();
          if (Math.abs(pr.width - r.width) < 6 && Math.abs(pr.height - r.height) < 6) {
            return;
          }
        }

        seen.add(el);
        candidates.push({
          el,
          kind,
          docTop: r.top + window.scrollY,
          docLeft: r.left + window.scrollX,
          area: r.width * Math.max(1, r.height)
        });
      });
    };

    addNodes(boxSelectors, 'box');
    addNodes(textSelectors, 'text');
    addNodes(lineSelectors, 'line');

    // Sort top-to-bottom; for same row, bigger containers first so parents build before children
    candidates.sort((a, b) => {
      if (Math.abs(a.docTop - b.docTop) > 12) return a.docTop - b.docTop;
      if (a.area !== b.area) return b.area - a.area;
      return a.docLeft - b.docLeft;
    });

    const elToTask = new Map();
    const tasks = candidates.map((c, idx) => {
      const t = {
        id: idx,
        el: c.el,
        kind: c.kind,
        docTop: c.docTop,
        docLeft: c.docLeft,
        area: c.area,
        state: 'pending', // pending | active | done
        progress: 0,
        duration:
          c.kind === 'line'
            ? rand(0.28, 0.42)
            : c.kind === 'text'
              ? clamp(0.34 + Math.sqrt(c.area) * 0.0014, 0.34, 0.65)
              : clamp(0.36 + Math.sqrt(c.area) * 0.0013, 0.36, 0.68),
        parentTask: null
      };
      elToTask.set(c.el, t);
      c.el.setAttribute('data-swarm', 'pending');
      return t;
    });

    // Link ancestor tasks so containers finish right before inner headings/images/text
    for (const t of tasks) {
      let cur = t.el.parentElement;
      while (cur) {
        if (elToTask.has(cur)) {
          t.parentTask = elToTask.get(cur);
          break;
        }
        cur = cur.parentElement;
      }
    }

    return tasks;
  }

  class SwarmBuilderEngine {
    constructor() {
      this.agents = [];
      this.tasks = [];
      this.flashes = [];
      this.mouse = null;
      this.prevMouse = null;
      this.targetVel = { x: 0, y: 0 };
      this.time = 0;
      this.lastTs = 0;
      this.rafId = 0;
      this.spawnTimer = 0;
      this.nextAgentId = 0;
      this.running = false;
      this.mode = 'building'; // building | flocking
      this.lastScrollY = window.scrollY || 0;
      this.scrollDir = 1; // 1 = top-to-bottom, -1 = bottom-to-top
      this.scrollBoostTimer = 0;
      this.gateHoldTime = 0;
      this.lastBlockedDir = 0;
      this.jumpBypassUntil = 0;
      this.lastTouchGateY = null;
      this.paused = false;
      this.completedInitialPass = false;
      this.atBottomSince = 0;
      this.startedAt = performance.now();

      injectLightDomStyles();

      this.host = document.createElement('div');
      this.host.id = 'cursor-swarm-host';
      this.host.setAttribute('aria-hidden', 'true');
      this.host.style.cssText =
        'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:9500;overflow:hidden;';

      this.shadow = this.host.attachShadow({ mode: 'open' });
      this.shadow.innerHTML = `
        <style>
          :host {
            position: fixed;
            inset: 0;
            pointer-events: none;
            z-index: 9500;
            overflow: hidden;
          }
          .swarm-root {
            position: absolute;
            inset: 0;
            pointer-events: none;
            overflow: hidden;
          }
          .ov-svg {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            overflow: visible;
            pointer-events: none;
          }
          .badges,
          .cursors {
            position: absolute;
            inset: 0;
            pointer-events: none;
            overflow: hidden;
          }
          .badge {
            position: absolute;
            left: 0;
            top: 0;
            transform: translate(-50%, 0);
            padding: 2px 6px;
            border-radius: 3px;
            background: ${BLUE};
            color: #FFFFFF;
            font: 600 10px/14px "JetBrains Mono", Inter, system-ui, sans-serif;
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
            box-shadow: 0 2px 6px rgba(13, 153, 255, 0.35);
          }
          .swarm-agent {
            position: absolute;
            left: 0;
            top: 0;
            will-change: transform;
            pointer-events: none;
          }
          .swarm-arrow {
            position: absolute;
            left: 0;
            top: 0;
            width: 24px;
            height: 24px;
            overflow: visible;
            filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.34));
          }
          .swarm-tag {
            position: absolute;
            left: 14px;
            top: 15px;
            padding: 2px 7px;
            border-radius: 999px;
            font-family: "JetBrains Mono", Inter, system-ui, -apple-system, sans-serif;
            font-size: 10px;
            font-weight: 600;
            line-height: 14px;
            letter-spacing: 0.02em;
            white-space: nowrap;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.28);
            user-select: none;
          }
          @media (max-width: 960px) {
            .swarm-arrow {
              width: 21px;
              height: 21px;
            }
            .swarm-tag {
              left: 12px;
              top: 13px;
              padding: 1.5px 6px;
              font-size: 9px;
              line-height: 13px;
            }
          }
          @media (max-width: 540px) {
            .swarm-arrow {
              width: 18px;
              height: 18px;
            }
            .swarm-tag {
              left: 10px;
              top: 11px;
              padding: 1px 5px;
              font-size: 8.5px;
              line-height: 12px;
            }
          }
        </style>
        <div class="swarm-root">
          <svg class="ov-svg"></svg>
          <div class="badges"></div>
          <div class="cursors"></div>
        </div>
      `;

      this.ovSvg = this.shadow.querySelector('.ov-svg');
      this.badgesEl = this.shadow.querySelector('.badges');
      this.cursorsEl = this.shadow.querySelector('.cursors');

      this.onPointerMove = this.onPointerMove.bind(this);
      this.onPointerLeave = this.onPointerLeave.bind(this);
      this.onPointerDown = this.onPointerDown.bind(this);
      this.onTouch = this.onTouch.bind(this);
      this.onTouchEnd = this.onTouchEnd.bind(this);
      this.touchClearTimer = 0;
      this.onKeyDown = this.onKeyDown.bind(this);
      this.onWheelGate = this.onWheelGate.bind(this);
      this.onTouchStartGate = this.onTouchStartGate.bind(this);
      this.onTouchMoveGate = this.onTouchMoveGate.bind(this);
      this.onVisibility = this.onVisibility.bind(this);
      this.onCycleState = this.onCycleState.bind(this);
      this.tick = this.tick.bind(this);
    }

    onCycleState(state) {
      this.paused = Boolean(state.paused);
      if (this.paused) {
        this.host.style.transition = 'opacity 0.35s ease';
        this.host.style.opacity = '0';
        this.ovSvg.innerHTML = '';
        this.badgesEl.innerHTML = '';
        this.flashes = [];
      } else {
        this.mode = 'flocking';
        this.host.style.transition = 'opacity 0.35s ease';
        this.host.style.opacity = '1';
        this.lastTs = performance.now();
      }
    }

    completeFullScrollPass() {
      if (this.completedInitialPass) return;
      this.completedInitialPass = true;
      this.goLive();
      cursorCycle.startReadingGap();
    }

    start() {
      if (this.running) return;
      this.running = true;
      document.body.appendChild(this.host);
      cursorCycle.onCycleChange(this.onCycleState);

      this.tasks = collectBuildTargets();
      this.mode = this.tasks.length ? 'building' : 'flocking';

      const prof = getProfile();
      for (let i = 0; i < prof.minAgents; i++) {
        this.spawnAgent();
      }

      window.addEventListener('pointermove', this.onPointerMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', this.onPointerLeave);
      window.addEventListener('pointerdown', this.onPointerDown, { passive: true });
      window.addEventListener('touchstart', this.onTouch, { passive: true });
      window.addEventListener('touchmove', this.onTouch, { passive: true });
      window.addEventListener('touchend', this.onTouchEnd, { passive: true });
      window.addEventListener('wheel', this.onWheelGate, { passive: false, capture: true });
      window.addEventListener('touchstart', this.onTouchStartGate, { passive: true, capture: true });
      window.addEventListener('touchmove', this.onTouchMoveGate, { passive: false, capture: true });
      window.addEventListener('keydown', this.onKeyDown, { capture: true });
      document.addEventListener('visibilitychange', this.onVisibility);

      // Allow intentional anchor/menu jumps without fighting the scroll gate
      document.addEventListener('click', (e) => {
        if (e.target?.closest?.('[data-scroll-to], .nav-overlay-link, #back-top-btn')) {
          this.jumpBypassUntil = performance.now() + 1400;
        }
      }, { passive: true });

      // Re-collect dynamic cards if language toggle re-renders sections while in build mode
      document.getElementById('lang-toggle')?.addEventListener('click', () => {
        if (this.mode !== 'building') return;
        setTimeout(() => this.refreshTasks(), 80);
      });

      this.lastTs = performance.now();
      this.rafId = requestAnimationFrame(this.tick);
    }

    refreshTasks() {
      for (const a of this.agents) {
        a.task = null;
        a.taskPhase = 'idle';
        a.press = 0;
        this.setAgentShape(a, 'arrow');
      }
      document.querySelectorAll('[data-swarm]').forEach((el) => {
        el.removeAttribute('data-swarm');
        el.style.clipPath = '';
      });
      this.tasks = collectBuildTargets();
    }

    onPointerMove(e) {
      clearTimeout(this.touchClearTimer);
      this.mouse = { x: e.clientX, y: e.clientY };
    }

    onTouch(e) {
      const t = e.touches && e.touches[0];
      if (!t) return;
      clearTimeout(this.touchClearTimer);
      this.mouse = { x: t.clientX, y: t.clientY };
    }

    onTouchEnd() {
      clearTimeout(this.touchClearTimer);
      this.touchClearTimer = setTimeout(() => {
        this.mouse = null;
        this.prevMouse = null;
      }, 2400);
    }

    onPointerLeave() {
      this.mouse = null;
      this.prevMouse = null;
    }

    onPointerDown(e) {
      if (cursorCycle.isPaused()) return;
      const cx = e.clientX;
      const cy = e.clientY;
      this.mouse = { x: cx, y: cy };
      for (const a of this.agents) {
        if (a.task) continue;
        const dx = a.x - cx;
        const dy = a.y - cy;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 260) {
          const strength = (1 - d / 260) * 320 + 90;
          a.vx += (dx / d) * strength;
          a.vy += (dy / d) * strength;
        }
        a.press = 1;
      }
    }

    isModalOpen() {
      return Boolean(
        document.querySelector('#nav-overlay.is-open, #palette-backdrop.is-open, #case-modal-backdrop.is-open')
      );
    }

    shouldGateScroll(dir) {
      if (this.mode !== 'building') return false;
      if (performance.now() < this.jumpBypassUntil) return false;
      if (this.isModalOpen()) return false;

      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const y = window.scrollY || 0;
      if (dir > 0 && y >= maxScroll - 2) return false;
      if (dir < 0 && y <= 2) return false;

      let blockingCount = 0;
      for (const t of this.tasks) {
        if (!t.el.isConnected || t.state === 'done') continue;
        const r = t.el.getBoundingClientRect();
        if (r.width < 4 || r.height < 2) continue;

        if (dir > 0) {
          // Scrolling top-to-bottom: block if an unbuilt element reached mid/upper view or >3 are queued in view
          if (r.top < vh * 0.56 && r.bottom > 24) return true;
          if (r.top <= vh * 0.92 && r.bottom >= 16) {
            blockingCount++;
            if (blockingCount > 3) return true;
          }
        } else {
          // Scrolling bottom-to-top: block if an unbuilt element moved past upper-mid view or >3 are queued in view
          if (r.bottom > vh * 0.44 && r.top < vh - 24) return true;
          if (r.bottom >= 16 && r.top <= vh * 0.92) {
            blockingCount++;
            if (blockingCount > 3) return true;
          }
        }
      }
      return false;
    }

    onWheelGate(e) {
      if (e.ctrlKey || Math.abs(e.deltaY) < 1) return;
      const dir = e.deltaY > 0 ? 1 : -1;
      if (this.shouldGateScroll(dir)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        this.scrollDir = dir;
        this.scrollBoostTimer = 0.28;
        this.lastBlockedDir = dir;
      } else {
        this.gateHoldTime = 0;
      }
    }

    onTouchStartGate(e) {
      const t = e.touches && e.touches[0];
      this.lastTouchGateY = t ? t.clientY : null;
    }

    onTouchMoveGate(e) {
      const t = e.touches && e.touches[0];
      if (!t || this.lastTouchGateY === null) return;
      const dy = this.lastTouchGateY - t.clientY;
      this.lastTouchGateY = t.clientY;
      if (Math.abs(dy) < 1.5) return;
      const dir = dy > 0 ? 1 : -1;
      if (this.shouldGateScroll(dir)) {
        e.preventDefault();
        this.scrollDir = dir;
        this.scrollBoostTimer = 0.28;
        this.lastBlockedDir = dir;
      } else {
        this.gateHoldTime = 0;
      }
    }

    onKeyDown(e) {
      if (e.key === 'Escape' && this.mode === 'building') {
        this.goLive();
        return;
      }
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;

      let dir = 0;
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey)) dir = 1;
      else if (e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey)) dir = -1;

      if (dir && this.shouldGateScroll(dir)) {
        e.preventDefault();
        e.stopPropagation();
        this.scrollDir = dir;
        this.scrollBoostTimer = 0.28;
        this.lastBlockedDir = dir;
      }
    }

    onVisibility() {
      if (!document.hidden) {
        this.lastTs = performance.now();
      }
    }

    spawnAgent() {
      const idx = this.nextAgentId++;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 720;
      const fromLeft = idx % 2 === 0;
      const x = fromLeft ? -rand(24, 140) : vw + rand(24, 140);
      const y = rand(0.08, 0.92) * vh;

      const color = PALETTE[idx % PALETTE.length];
      const name = AGENT_NAMES[idx % AGENT_NAMES.length];
      const fast = Math.random() < 0.3;

      const el = document.createElement('div');
      el.className = 'swarm-agent';

      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'swarm-arrow');
      svg.setAttribute('width', '24');
      svg.setAttribute('height', '24');
      svg.setAttribute('viewBox', '0 0 28 28');
      svg.innerHTML = cursorShapeSVG('arrow', color);

      const tag = document.createElement('span');
      tag.className = 'swarm-tag';
      tag.textContent = name;
      tag.style.backgroundColor = color;
      tag.style.color = isLightColor(color) ? '#141418' : '#FFFFFF';

      el.appendChild(svg);
      el.appendChild(tag);
      this.cursorsEl.appendChild(el);

      this.agents.push({
        id: idx,
        el,
        svg,
        color,
        shape: 'arrow',
        x,
        y,
        vx: fromLeft ? rand(140, 240) : -rand(140, 240),
        vy: rand(-60, 60),
        angle: fromLeft ? 0 : 180,
        maxSpeed: fast ? rand(560, 820) : rand(280, 480),
        maxForce: fast ? rand(1800, 3000) : rand(750, 1400),
        orbit: rand(getProfile().orbitMin, getProfile().orbitMax),
        spin: fast ? rand(1.2, 1.9) : rand(0.55, 1.1),
        curl: (Math.random() < 0.72 ? 1 : -1) * rand(0.65, 1.15),
        phase: rand(0, Math.PI * 2),
        press: 0,
        task: null,
        taskPhase: 'idle' // idle | approach | work
      });
    }

    setAgentShape(agent, shape) {
      if (agent.shape === shape) return;
      agent.shape = shape;
      agent.svg.innerHTML = cursorShapeSVG(shape, agent.color);
      const [hx, hy] = HOTSPOTS[shape] || HOTSPOTS.arrow;
      agent.svg.style.transformOrigin = `${hx}px ${hy}px`;
    }

    revealTaskElement(task, withFlash = true) {
      task.state = 'done';
      task.progress = 1;
      task.el.removeAttribute('data-swarm');
      task.el.style.clipPath = '';

      if (withFlash) {
        const r = task.el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < window.innerHeight) {
          this.flashes.push({
            x: r.left,
            y: r.top,
            w: r.width,
            h: r.height,
            life: 1
          });
        }
      }
    }

    resetTaskToPending(task) {
      task.state = 'pending';
      task.progress = 0;
      task.el.style.clipPath = '';
      task.el.setAttribute('data-swarm', 'pending');
    }

    goLive() {
      this.mode = 'flocking';

      for (const a of this.agents) {
        a.task = null;
        a.taskPhase = 'idle';
        a.press = 0;
        this.setAgentShape(a, 'arrow');
      }

      document.querySelectorAll('[data-swarm]').forEach((el) => {
        el.removeAttribute('data-swarm');
        el.style.clipPath = '';
      });

      for (const t of this.tasks) {
        t.state = 'done';
        t.progress = 1;
      }
      this.ovSvg.innerHTML = '';
      this.badgesEl.innerHTML = '';
    }

    replay() {
      this.ovSvg.innerHTML = '';
      this.badgesEl.innerHTML = '';
      this.flashes = [];
      for (const a of this.agents) {
        a.task = null;
        a.taskPhase = 'idle';
        a.press = 0;
        this.setAgentShape(a, 'arrow');
      }

      this.refreshTasks();
      this.mode = this.tasks.length ? 'building' : 'flocking';
    }

    getFlockTarget() {
      if (this.mouse) return this.mouse;
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 720;
      const t = this.time;
      return {
        x: vw * (0.5 + 0.27 * Math.sin(t * 0.37)),
        y: vh * (0.5 + 0.24 * Math.sin(t * 0.53 + 1.0))
      };
    }

    pickNextTaskFor(agent) {
      const vh = window.innerHeight || 800;
      const avail = [];
      const unlockTopLimit = window.scrollY < 40 ? vh : vh * 0.96;

      for (const t of this.tasks) {
        if (t.state !== 'pending') continue;
        if (!t.el.isConnected) {
          t.state = 'done';
          continue;
        }
        if (t.parentTask && t.parentTask.state !== 'done') continue;

        const r = t.el.getBoundingClientRect();
        if (r.width < 4) continue;

        // Unlock tasks intersecting the current viewport (works scrolling down OR up)
        if (r.bottom >= -12 && r.top <= unlockTopLimit) {
          avail.push({ task: t, rect: r });
        }
      }

      if (!avail.length) return null;

      let best = null;
      let bestScore = Infinity;

      for (const item of avail) {
        const r = item.rect;
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const distAgent = Math.hypot(cx - agent.x, cy - agent.y);

        // Prioritize elements near the user's mouse cursor when the mouse is active
        let mouseBias = 0;
        if (this.mouse) {
          const distMouse = Math.hypot(cx - this.mouse.x, cy - this.mouse.y);
          mouseBias = distMouse < 340 ? -(340 - distMouse) * 1.45 : distMouse * 0.12;
        }

        // Direction-aware priority: top-to-bottom when scrolling down, bottom-to-top when scrolling up
        const dirBias =
          this.scrollDir >= 0
            ? Math.max(0, r.top) * 0.35
            : Math.max(0, vh - r.bottom) * 0.35;

        const score = distAgent * 0.5 + dirBias + mouseBias;
        if (score < bestScore) {
          bestScore = score;
          best = item.task;
        }
      }

      return best;
    }

    stepBuild(dt) {
      const vh = window.innerHeight || 800;
      const curScrollY = window.scrollY || 0;
      if (Math.abs(curScrollY - this.lastScrollY) > 2) {
        this.scrollDir = curScrollY > this.lastScrollY ? 1 : -1;
        this.lastScrollY = curScrollY;
      }

      const prof = getProfile();
      if (this.agents.length < prof.maxAgents) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawnAgent();
          this.spawnTimer = 0.075;
        }
      }

      if (this.scrollBoostTimer > 0) {
        this.scrollBoostTimer = Math.max(0, this.scrollBoostTimer - dt);
      }
      const speedMult = this.scrollBoostTimer > 0 ? 1.65 : 1;

      // Safety un-stall guard: never let an off-flow or hidden element freeze scroll > 2.2s
      if (this.lastBlockedDir && this.shouldGateScroll(this.lastBlockedDir)) {
        this.gateHoldTime += dt;
        if (this.gateHoldTime > 2.2) {
          for (const t of this.tasks) {
            if (!t.el.isConnected || t.state === 'done') continue;
            const r = t.el.getBoundingClientRect();
            if (r.bottom >= 0 && r.top <= vh) {
              this.revealTaskElement(t, false);
            }
          }
          this.gateHoldTime = 0;
        }
      } else {
        this.gateHoldTime = 0;
      }

      // 1. Reset tasks that scrolled completely offscreen so scrolling up OR down rebuilds them
      if (!this.completedInitialPass) {
        for (const t of this.tasks) {
          if (!t.el.isConnected) continue;
          const r = t.el.getBoundingClientRect();
          if (r.bottom < -90 || r.top > vh + 90) {
            if (t.state !== 'pending') {
              for (const a of this.agents) {
                if (a.task === t) {
                  a.task = null;
                  a.taskPhase = 'idle';
                  a.press = 0;
                  this.setAgentShape(a, 'arrow');
                }
              }
              this.resetTaskToPending(t);
            }
          }
        }
      }

      let ovMarkup = '';
      let badgeMarkup = '';

      // 2. Assign visible tasks to free agents and advance active constructions
      const freeAgents = [];
      for (const a of this.agents) {
        if (!a.task) {
          const next = this.pickNextTaskFor(a);
          if (next) {
            next.state = 'active';
            next.progress = 0;
            a.task = next;
            a.taskPhase = 'approach';
          }
        }

        if (!a.task) {
          freeAgents.push(a);
          continue;
        }

        const t = a.task;
        const r = t.el.getBoundingClientRect();
        if (r.width < 2 || r.bottom < -90 || r.top > vh + 90) {
          this.resetTaskToPending(t);
          a.task = null;
          a.taskPhase = 'idle';
          a.press = 0;
          this.setAgentShape(a, 'arrow');
          freeAgents.push(a);
          continue;
        }

        if (a.taskPhase === 'approach') {
          this.setAgentShape(a, 'arrow');
          a.press = 0;

          const startX = r.left;
          const startY = t.kind === 'box' ? r.top : r.top + r.height * 0.5;
          const dx = startX - a.x;
          const dy = startY - a.y;
          const dist = Math.hypot(dx, dy);

          if (dist < 22) {
            a.x = startX;
            a.y = startY;
            a.taskPhase = 'work';
            if (t.kind === 'text') {
              t.el.setAttribute('data-swarm', 'building');
              t.el.style.clipPath = 'inset(0 100% 0 0)';
            }
          } else {
            const moveSpeed = Math.max(520, a.maxSpeed * 1.05) * speedMult;
            const step = Math.min(dist, moveSpeed * dt);
            a.vx = (dx / dist) * moveSpeed;
            a.vy = (dy / dist) * moveSpeed;
            a.x += (dx / dist) * step;
            a.y += (dy / dist) * step;
            const targetAngle = (Math.atan2(a.vy, a.vx) * 180) / Math.PI + 135;
            const diff = ((targetAngle - a.angle + 540) % 360) - 180;
            a.angle += diff * Math.min(1, dt * 18);
          }
        } else if (a.taskPhase === 'work') {
          t.progress = Math.min(1, t.progress + (dt * speedMult) / t.duration);
          const p = easeInOut(t.progress);

          if (t.kind === 'box') {
            this.setAgentShape(a, 'cross');
            a.angle = 0;
            a.press = 1;

            const cw = Math.max(8, r.width * p);
            const ch = Math.max(8, r.height * p);
            a.x = r.left + cw;
            a.y = r.top + ch;

            ovMarkup +=
              `<rect x="${r.left.toFixed(1)}" y="${r.top.toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" ` +
              `fill="rgba(13,153,255,0.08)" stroke="${BLUE}" stroke-width="1.2"/>`;

            for (const [hx, hy] of [
              [r.left, r.top],
              [r.left + cw, r.top],
              [r.left, r.top + ch],
              [r.left + cw, r.top + ch]
            ]) {
              ovMarkup += `<rect x="${(hx - 3).toFixed(1)}" y="${(hy - 3).toFixed(1)}" width="6" height="6" fill="#FFFFFF" stroke="${BLUE}" stroke-width="1.2"/>`;
            }

            const vw = window.innerWidth || 1280;
            const dimW = Math.round(cw);
            const dimH = Math.round(ch);
            const badgeX = clamp(r.left + cw / 2, 36, vw - 36);
            badgeMarkup +=
              `<div class="badge" style="transform:translate(${badgeX.toFixed(1)}px,${(r.top + ch + 8).toFixed(1)}px) translateX(-50%)">${dimW} × ${dimH}</div>`;
          } else if (t.kind === 'text') {
            this.setAgentShape(a, 'ibeam');
            a.angle = 0;
            a.press = 0.5;

            const pctRemain = Math.max(0, 100 - p * 100);
            t.el.style.clipPath = `inset(0 ${pctRemain.toFixed(1)}% 0 0)`;

            const cursorX = r.left + r.width * p;
            const cursorY = r.top + r.height * 0.5;
            a.x = cursorX;
            a.y = cursorY;

            ovMarkup +=
              `<rect x="${r.left.toFixed(1)}" y="${r.top.toFixed(1)}" width="${r.width.toFixed(1)}" height="${r.height.toFixed(1)}" ` +
              `fill="none" stroke="${BLUE}" stroke-width="1" stroke-opacity="0.7"/>` +
              `<line x1="${r.left.toFixed(1)}" x2="${cursorX.toFixed(1)}" y1="${(r.bottom + 2).toFixed(1)}" y2="${(r.bottom + 2).toFixed(1)}" ` +
              `stroke="${BLUE}" stroke-width="1.6"/>`;
          } else {
            this.setAgentShape(a, 'pen');
            a.angle = 0;
            a.press = 1;

            const curX = r.left + r.width * p;
            const cy = r.top + r.height * 0.5;
            a.x = curX;
            a.y = cy;

            ovMarkup +=
              `<line x1="${r.left.toFixed(1)}" y1="${cy.toFixed(1)}" x2="${curX.toFixed(1)}" y2="${cy.toFixed(1)}" stroke="${BLUE}" stroke-width="1.6"/>` +
              `<rect x="${(r.left - 3).toFixed(1)}" y="${(cy - 3).toFixed(1)}" width="6" height="6" fill="#FFFFFF" stroke="${BLUE}" stroke-width="1.2"/>` +
              `<rect x="${(curX - 3).toFixed(1)}" y="${(cy - 3).toFixed(1)}" width="6" height="6" fill="#FFFFFF" stroke="${BLUE}" stroke-width="1.2"/>`;
          }

          if (t.progress >= 1) {
            this.revealTaskElement(t, true);
            a.task = null;
            a.taskPhase = 'idle';
            a.press = 0;
            this.setAgentShape(a, 'arrow');
          }
        }
      }

      // Idle agents orbit/flock smoothly around the active mouse pointer
      if (freeAgents.length) {
        this.stepBoids(dt, freeAgents);
      }

      // Render completion flashes
      for (let i = this.flashes.length - 1; i >= 0; i--) {
        const f = this.flashes[i];
        f.life -= dt * 3.0;
        if (f.life <= 0) {
          this.flashes.splice(i, 1);
          continue;
        }
        const op = easeOut(f.life) * 0.7;
        ovMarkup +=
          `<rect x="${f.x.toFixed(1)}" y="${f.y.toFixed(1)}" width="${f.w.toFixed(1)}" height="${f.h.toFixed(1)}" ` +
          `fill="none" stroke="${BLUE}" stroke-width="1.2" opacity="${op.toFixed(2)}"/>`;
      }

      this.ovSvg.innerHTML = ovMarkup;
      this.badgesEl.innerHTML = badgeMarkup;

      // Check if full website is loaded AND top-to-bottom scroll pass reached the bottom
      if (!this.completedInitialPass) {
        const docH = document.documentElement.scrollHeight;
        const maxScroll = Math.max(0, docH - vh);
        const atBottom = maxScroll < 80 || (curScrollY + vh >= docH - 72);
        if (atBottom) {
          cursorCycle.bottomReached = true;
          if (!this.atBottomSince) this.atBottomSince = performance.now();
          let pendingVisible = 0;
          for (const t of this.tasks) {
            if (!t.el.isConnected || t.state === 'done') continue;
            const r = t.el.getBoundingClientRect();
            if (r.width >= 4 && r.bottom >= 0 && r.top <= vh) {
              pendingVisible++;
            }
          }
          const elapsedAtBottom = performance.now() - this.atBottomSince;
          const minWait = maxScroll < 80 ? 2000 : 500;
          if (cursorCycle.pageLoaded && elapsedAtBottom >= minWait && (pendingVisible === 0 || elapsedAtBottom >= 2400)) {
            this.completeFullScrollPass();
          }
        } else {
          this.atBottomSince = 0;
        }
      }
    }

    stepBoids(dt, list) {
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 720;
      const prof = getProfile();
      const target = this.getFlockTarget();

      if (this.prevMouse) {
        const ivx = (target.x - this.prevMouse.x) / dt;
        const ivy = (target.y - this.prevMouse.y) / dt;
        const blend = 1 - Math.exp(-dt * 10);
        this.targetVel.x += (ivx - this.targetVel.x) * blend;
        this.targetVel.y += (ivy - this.targetVel.y) * blend;
      }
      this.prevMouse = { x: target.x, y: target.y };

      const n = list.length;
      for (let i = 0; i < n; i++) {
        const a = list[i];
        this.setAgentShape(a, 'arrow');

        const dxT = target.x - a.x;
        const dyT = target.y - a.y;
        const distT = Math.hypot(dxT, dyT) || 1;
        const rx = dxT / distT;
        const ry = dyT / distT;
        const tx = -ry * a.curl;
        const ty = rx * a.curl;

        const desiredR = a.orbit * (1 + 0.18 * Math.sin(this.time * 0.55 + a.phase));
        const radialErr = distT - desiredR;

        let ax = rx * radialErr * 3.0 + tx * a.spin * 78 + this.targetVel.x * 0.14;
        let ay = ry * radialErr * 3.0 + ty * a.spin * 78 + this.targetVel.y * 0.14;

        let alignVx = 0;
        let alignVy = 0;
        let alignCount = 0;

        for (let j = 0; j < n; j++) {
          if (i === j) continue;
          const b = list[j];
          const nx = a.x - b.x;
          const ny = a.y - b.y;
          const nd = Math.hypot(nx, ny);
          if (nd > 0 && nd < prof.neighbor) {
            alignVx += b.vx;
            alignVy += b.vy;
            alignCount++;
            if (nd < prof.sep) {
              const push = ((prof.sep - nd) / prof.sep) * 920;
              ax += (nx / nd) * push;
              ay += (ny / nd) * push;
            }
          }
        }

        if (alignCount > 0) {
          ax += (alignVx / alignCount - a.vx) * 1.15;
          ay += (alignVy / alignCount - a.vy) * 1.15;
        }

        const padLeft = 18;
        const padRight = vw < 640 ? 54 : 36;
        const padTop = 18;
        const padBottom = 26;
        if (a.x < padLeft) ax += (padLeft - a.x) * 28;
        else if (a.x > vw - padRight) ax -= (a.x - (vw - padRight)) * 28;
        if (a.y < padTop) ay += (padTop - a.y) * 28;
        else if (a.y > vh - padBottom) ay -= (a.y - (vh - padBottom)) * 28;

        const aMag = Math.hypot(ax, ay);
        if (aMag > a.maxForce) {
          ax = (ax / aMag) * a.maxForce;
          ay = (ay / aMag) * a.maxForce;
        }

        a.vx += ax * dt;
        a.vy += ay * dt;

        const damp = Math.exp(-dt * 1.4);
        a.vx *= damp;
        a.vy *= damp;

        const speed = Math.hypot(a.vx, a.vy);
        if (speed > a.maxSpeed) {
          a.vx = (a.vx / speed) * a.maxSpeed;
          a.vy = (a.vy / speed) * a.maxSpeed;
        }

        a.x += a.vx * dt;
        a.y += a.vy * dt;

        if (this.mouse) {
          const mx = a.x - this.mouse.x;
          const my = a.y - this.mouse.y;
          const md = Math.hypot(mx, my) || 0.001;
          if (md < prof.repulse) {
            const ux = mx / md;
            const uy = my / md;
            a.x = this.mouse.x + ux * prof.repulse;
            a.y = this.mouse.y + uy * prof.repulse;
            const vn = a.vx * ux + a.vy * uy;
            if (vn < 0) {
              a.vx -= 1.6 * vn * ux;
              a.vy -= 1.6 * vn * uy;
            }
            a.vx += ux * 240;
            a.vy += uy * 240;
          }
        }

        if (speed > 14) {
          const targetAngle = (Math.atan2(a.vy, a.vx) * 180) / Math.PI + 135;
          const diff = ((targetAngle - a.angle + 540) % 360) - 180;
          a.angle += diff * Math.min(1, dt * 14);
        }

        if (a.press > 0) {
          a.press = Math.max(0, a.press - dt * 6);
        }
      }
    }

    renderAgents() {
      for (const a of this.agents) {
        const [hx, hy] = HOTSPOTS[a.shape] || HOTSPOTS.arrow;
        const scale = 1 - a.press * 0.14;
        a.el.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0)`;
        a.svg.style.transform = `translate(${-hx}px, ${-hy}px) rotate(${a.angle.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      }
    }

    tick(now) {
      if (!this.running) return;
      this.rafId = requestAnimationFrame(this.tick);
      if (this.paused || cursorCycle.isPaused() || document.hidden) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
      this.lastTs = now;
      this.time += dt;

      if (this.mode === 'building') {
        this.stepBuild(dt);
      } else {
        const prof = getProfile();
        if (this.agents.length < prof.flockAgents) {
          this.spawnTimer -= dt;
          if (this.spawnTimer <= 0) {
            this.spawnAgent();
            this.spawnTimer = 0.045;
          }
        }
        this.stepBoids(dt, this.agents);
        if (!this.completedInitialPass && cursorCycle.pageLoaded) {
          const vh = window.innerHeight || 800;
          const docH = document.documentElement.scrollHeight;
          const maxScroll = Math.max(0, docH - vh);
          if (maxScroll < 80 || ((window.scrollY || 0) + vh >= docH - 72)) {
            if (!this.atBottomSince) this.atBottomSince = performance.now();
            if (performance.now() - this.atBottomSince >= 1800) {
              this.completeFullScrollPass();
            }
          }
        }
      }

      this.renderAgents();
    }
  }

  async function initSwarm() {
    if (isLiteOrReduced()) return;

    // Fallback watcher if SwarmBuilderEngine is disabled via ?swarm=off
    if (shouldDisable()) {
      const watchFallbackBottom = () => {
        if (cursorCycle.initialCompleted) return;
        const vh = window.innerHeight || 800;
        const docH = document.documentElement.scrollHeight;
        const maxScroll = Math.max(0, docH - vh);
        if (maxScroll < 80 || (window.scrollY + vh >= docH - 72)) {
          if (cursorCycle.pageLoaded) {
            setTimeout(() => {
              if (!cursorCycle.initialCompleted) cursorCycle.startReadingGap();
            }, maxScroll < 80 ? 2200 : 800);
          }
        }
      };
      window.addEventListener('scroll', watchFallbackBottom, { passive: true });
      window.addEventListener('load', watchFallbackBottom, { once: true });
      return;
    }

    if (document.readyState === 'loading') {
      await new Promise((r) => document.addEventListener('DOMContentLoaded', r, { once: true }));
    }
    if (shouldDisable()) return;

    const mainCursor = new MainCursorController();
    mainCursor.start();
    window.__khalidMainCursor = mainCursor;

    await waitForPreloader();
    if (shouldDisable()) return;

    // Allow initial layout/i18n pass to settle for one frame before snapshotting target elements
    await new Promise((r) => requestAnimationFrame(() => r()));

    const engine = new SwarmBuilderEngine();
    engine.start();
    window.__khalidCursorSwarm = engine;
  }

  initSwarm();
})();
