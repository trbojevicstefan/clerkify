/**
 * Clerkify motion system (DESIGN-V2 section 5). Loaded once by Base.astro.
 *
 * Reveal on view
 *   data-reveal="fade|strike|draw|thump|grow|type|count"  (empty = fade)
 *   data-reveal-delay="140"      delay in ms (or set --d on the element)
 *   data-reveal-group            on a container: its [data-reveal] children reveal together
 *   data-reveal-stagger="140"    on a group: adds index x N ms to each child's delay
 * An element (or group) gets .is-in the first time 25% of it is visible. CSS in
 * src/styles/motion.css does the animation; `type` and `count` are driven here.
 * Hidden initial states apply only under html.js and prefers-reduced-motion: no-preference,
 * so without JavaScript or with reduced motion everything is visible and final.
 *
 * Loops: controlLoop(root) for the two looping scenes (pause on hover, focus within,
 * hidden tab, off screen, and a [data-loop-toggle] button).
 */

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
export const motionAllowed = (): boolean => !reduced.matches;

declare global {
  interface Window {
    __clerkifyMotion?: boolean;
  }
}

/* ---------- count ---------- */

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

function prepareCount(el: HTMLElement) {
  if (el.dataset.countReady) return;
  const final = el.textContent ?? '';
  const match = final.match(/-?[\d,]*\.?\d+/);
  if (!match) return;
  el.dataset.countReady = '1';
  el.dataset.countFinal = final;
  // Keep the final value for assistive technology; animate an aria-hidden copy.
  el.setAttribute('aria-label', final.trim());
  el.style.display = getComputedStyle(el).display === 'inline' ? 'inline-block' : '';
  reserveWidth(el);
  el.textContent = format(final, match[0], 0);
}

/**
 * Hold the final value's width while the figure counts, so nothing beside it moves.
 * An element that is not rendered yet (inside a hidden tab panel, a closed details)
 * measures 0: it is measured again when its count starts, by then it is visible.
 */
function reserveWidth(el: HTMLElement) {
  if (el.dataset.countWidth) return;
  const final = el.dataset.countFinal;
  if (!final) return;
  const shown = el.textContent;
  if (shown !== final) el.textContent = final;
  const width = el.getBoundingClientRect().width;
  if (shown !== final) el.textContent = shown;
  if (width <= 0) return;
  el.style.minWidth = `${width}px`;
  el.dataset.countWidth = '1';
}

function format(template: string, numText: string, value: number): string {
  const decimals = (numText.split('.')[1] ?? '').length;
  const grouped = numText.includes(',');
  const text = value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
    useGrouping: grouped,
  });
  return template.replace(numText, text);
}

/** A new run id for an element; a running count or typewriter stops when its id is stale. */
function newRun(el: HTMLElement): string {
  const run = String(Number(el.dataset.run ?? 0) + 1);
  el.dataset.run = run;
  return run;
}

function runCount(el: HTMLElement) {
  const run = newRun(el);
  const final = el.dataset.countFinal;
  if (!final) return;
  const numText = final.match(/-?[\d,]*\.?\d+/)?.[0];
  if (!numText) return;
  reserveWidth(el);
  const target = Number(numText.replace(/,/g, ''));
  const duration = Number(el.dataset.countDuration ?? 900);
  const delay = parseDelay(el);
  const start = performance.now() + delay;
  const step = (now: number) => {
    if (el.dataset.run !== run) return;
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    el.textContent = t >= 1 ? final : format(final, numText, target * easeOut(t));
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ---------- type ---------- */

function runType(el: HTMLElement) {
  const run = newRun(el);
  const text = el.textContent ?? '';
  if (!text.trim()) return;
  el.dataset.typeText = text;
  const perChar = Number(el.dataset.typeSpeed ?? 28);
  const delay = parseDelay(el);
  const typed = document.createElement('span');
  const caret = document.createElement('span');
  const rest = document.createElement('span');
  caret.className = 'type-caret';
  caret.setAttribute('aria-hidden', 'true');
  rest.className = 'type-rest';
  el.textContent = '';
  el.append(typed, caret, rest);
  rest.textContent = text;
  el.classList.add('is-typing');
  const start = performance.now() + delay;
  const total = text.length;
  const step = (now: number) => {
    if (el.dataset.run !== run) return;
    const n = Math.min(total, Math.max(0, Math.floor((now - start) / perChar)));
    typed.textContent = text.slice(0, n);
    rest.textContent = text.slice(n);
    if (n < total) requestAnimationFrame(step);
    else
      window.setTimeout(() => {
        if (el.dataset.run !== run) return;
        el.textContent = text;
        el.classList.remove('is-typing');
      }, 450);
  };
  requestAnimationFrame(step);
}

/* ---------- reveal ---------- */

function parseDelay(el: HTMLElement): number {
  const attr = el.dataset.revealDelay;
  if (attr) return Number(attr) || 0;
  const v = getComputedStyle(el).getPropertyValue('--d').trim();
  return v.endsWith('ms') ? Number.parseFloat(v) : v.endsWith('s') ? Number.parseFloat(v) * 1000 : 0;
}

function prepare(el: HTMLElement) {
  if (el.dataset.revealDelay) el.style.setProperty('--d', `${Number(el.dataset.revealDelay) || 0}ms`);
  const type = el.dataset.reveal || 'fade';
  if (type === 'draw') {
    el.querySelectorAll<SVGGeometryElement>('path, line, polyline, polygon, circle, rect, ellipse').forEach((p) => {
      if (!p.hasAttribute('pathLength')) p.setAttribute('pathLength', '1');
    });
  }
  if (type === 'count' && motionAllowed()) prepareCount(el);
}

/** Reveal one element now (adds .is-in and starts JS-driven effects). */
export function reveal(el: HTMLElement) {
  if (el.classList.contains('is-in')) return;
  el.classList.remove('is-settled');
  el.classList.add('is-in');
  if (!motionAllowed()) return;
  const type = el.dataset.reveal || 'fade';
  if (type === 'count') runCount(el);
  if (type === 'type') runType(el);
}

/** Reset an element so it can be revealed again (used by loops). */
export function unreveal(el: HTMLElement) {
  newRun(el);
  finishTyping(el);
  el.classList.remove('is-in', 'is-settled');
  if ((el.dataset.reveal || 'fade') === 'count' && el.dataset.countFinal && motionAllowed()) {
    const numText = el.dataset.countFinal.match(/-?[\d,]*\.?\d+/)?.[0];
    if (numText) el.textContent = format(el.dataset.countFinal, numText, 0);
  }
}

/** Put back the full text of an interrupted typewriter. */
function finishTyping(el: HTMLElement) {
  if (el.classList.contains('is-typing') && el.dataset.typeText) {
    el.textContent = el.dataset.typeText;
    el.classList.remove('is-typing');
  }
}

/**
 * Show an element in its final state at once: no transition, no count, no typing
 * (used when a reader scrolls past several steps of a scene quickly).
 */
export function settle(el: HTMLElement) {
  newRun(el);
  finishTyping(el);
  el.classList.add('is-in', 'is-settled');
  if ((el.dataset.reveal || 'fade') === 'count' && el.dataset.countFinal) el.textContent = el.dataset.countFinal;
}

function revealGroup(group: HTMLElement) {
  group.classList.add('is-in');
  const stagger = Number(group.dataset.revealStagger ?? 0);
  group.querySelectorAll<HTMLElement>('[data-reveal]').forEach((child, i) => {
    if (stagger && !child.dataset.revealDelay) {
      child.dataset.revealDelay = String(i * stagger);
      child.style.setProperty('--d', `${i * stagger}ms`);
    }
    reveal(child);
  });
}

let observer: IntersectionObserver | null = null;

function onIntersect(entries: IntersectionObserverEntry[]) {
  for (const entry of entries) {
    const el = entry.target as HTMLElement;
    const tall = entry.boundingClientRect.height > window.innerHeight * 0.8;
    if (!entry.isIntersecting || (entry.intersectionRatio < 0.25 && !tall)) continue;
    observer?.unobserve(el);
    if (el.hasAttribute('data-reveal-group')) revealGroup(el);
    else reveal(el);
  }
}

/** Observe every [data-reveal] / [data-reveal-group] under root (call again for content added later). */
export function observe(root: ParentNode = document) {
  // Elements inside [data-reveal-manual] are driven by their scene with reveal()/unreveal().
  const manual = (el: Element) => el.closest('[data-reveal-manual]') !== null;
  const everything = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));
  everything.forEach(prepare);
  const groups = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal-group]')).filter((g) => !manual(g));
  const inGroup = (el: Element) => groups.some((g) => g !== el && g.contains(el));
  const all = everything.filter((el) => !manual(el));
  if (!motionAllowed() || !('IntersectionObserver' in window)) {
    groups.forEach((g) => g.classList.add('is-in'));
    everything.forEach((el) => el.classList.add('is-in'));
    return;
  }
  observer ??= new IntersectionObserver(onIntersect, { threshold: [0, 0.25] });
  groups.forEach((g) => observer!.observe(g));
  all.filter((el) => !inGroup(el)).forEach((el) => observer!.observe(el));
}

/* ---------- loops ---------- */

export interface LoopHandle {
  /** True while the loop may advance. */
  running(): boolean;
  /** Called whenever the running state changes. */
  onChange(cb: (running: boolean) => void): void;
}

/**
 * Pause control for a looping scene. Running only when: motion is allowed, the
 * user has not paused it, the pointer is not over it, focus is not inside it,
 * the tab is visible and the scene is on screen. Mirrors the state in
 * data-running="true|false" on the root (CSS loops can use animation-play-state).
 * A [data-loop-toggle] button inside the root toggles the user pause; it gets
 * aria-pressed and its label from data-label-pause / data-label-play.
 */
export function controlLoop(root: HTMLElement): LoopHandle {
  const state = { user: false, hover: false, focus: false, hidden: document.hidden, offscreen: true };
  const listeners: ((running: boolean) => void)[] = [];
  const button = root.querySelector<HTMLButtonElement>('[data-loop-toggle]');
  let last: boolean | null = null;

  const isRunning = () =>
    motionAllowed() && !state.user && !state.hover && !state.focus && !state.hidden && !state.offscreen;

  const sync = () => {
    const now = isRunning();
    root.dataset.running = String(now);
    if (button) {
      button.setAttribute('aria-pressed', String(state.user || !motionAllowed()));
      const label = state.user || !motionAllowed() ? button.dataset.labelPlay : button.dataset.labelPause;
      if (label) {
        button.setAttribute('aria-label', label);
        const text = button.querySelector('[data-loop-label]');
        if (text) text.textContent = label;
      }
    }
    if (now !== last) {
      last = now;
      listeners.forEach((cb) => cb(now));
    }
  };

  root.addEventListener('mouseenter', () => ((state.hover = true), sync()));
  root.addEventListener('mouseleave', () => ((state.hover = false), sync()));
  root.addEventListener('focusin', (e) => {
    // The toggle button itself must not pause the loop it controls.
    state.focus = e.target !== button;
    sync();
  });
  root.addEventListener('focusout', (e) => {
    if (!root.contains(e.relatedTarget as Node | null)) state.focus = false;
    sync();
  });
  document.addEventListener('visibilitychange', () => ((state.hidden = document.hidden), sync()));
  button?.addEventListener('click', () => {
    state.user = !state.user;
    sync();
  });
  reduced.addEventListener('change', sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        for (const e of entries) state.offscreen = !e.isIntersecting;
        sync();
      },
      { threshold: 0.15 },
    ).observe(root);
  } else {
    state.offscreen = false;
  }
  sync();

  return {
    running: isRunning,
    onChange: (cb) => {
      listeners.push(cb);
      cb(isRunning());
    },
  };
}

/* ---------- boot ---------- */

if (!window.__clerkifyMotion) {
  window.__clerkifyMotion = true;
  observe(document);
}
