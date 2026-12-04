/**
 * Scene behaviours on top of the motion system (src/scripts/motion.ts).
 * Imported by the scenes that need it; Astro bundles it once per page.
 *
 *   [data-scene-replay]   a scene (a data-reveal-group) that plays again:
 *                         - when the IndexTabs panel it sits in is shown again (tabs:show), and
 *                         - when it comes back into view after it left the screen.
 *                         The first play is the normal reveal on view.
 *   [data-posted-stream]  the posted-entries ticker: a CSS loop paused and resumed by controlLoop.
 *   [data-replay]         a control that replays a scene on click: data-replay="#id" targets that
 *                         scene (or the scene inside that element); an empty value replays the
 *                         scene the control sits in (a vignette's figure).
 * From a page script: import { replay } from '@/scripts/scenes'; replay('#vignette-intake').
 */
import { controlLoop, motionAllowed, reveal, unreveal } from './motion';

const parts = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'));

/** Put a scene back in its initial state at once (no reverse transitions). */
export function resetScene(root: HTMLElement) {
  root.classList.add('sc-reset');
  root.classList.remove('is-in');
  parts(root).forEach(unreveal);
  void root.offsetWidth;
  root.classList.remove('sc-reset');
}

/** Play a scene from its initial state. */
export function playScene(root: HTMLElement) {
  root.classList.add('is-in');
  parts(root).forEach(reveal);
}

export function replayScene(root: HTMLElement) {
  if (!motionAllowed()) return;
  resetScene(root);
  requestAnimationFrame(() => playScene(root));
}

/**
 * Replay a scene on demand: pass the scene root, any element that contains one
 * (a vignette's figure), or a selector. Does nothing with reduced motion.
 */
export function replay(target: Element | string | null | undefined) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  const root = el.matches('[data-scene-replay]') ? el : el.querySelector('[data-scene-replay]');
  if (!(root instanceof HTMLElement)) return;
  delete root.dataset.sceneArmed;
  replayScene(root);
}

const inView = (el: HTMLElement) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
};

declare global {
  interface Window {
    __clerkifyScenes?: boolean;
  }
}

function boot() {
  if (window.__clerkifyScenes) return;
  window.__clerkifyScenes = true;

  document.querySelectorAll<HTMLElement>('[data-posted-stream]').forEach((root) => controlLoop(root));

  document.addEventListener('click', (e) => {
    const trigger = (e.target as Element | null)?.closest?.('[data-replay]');
    if (!trigger) return;
    const selector = trigger.getAttribute('data-replay');
    replay(selector ? document.querySelector(selector) : trigger.closest('figure, [data-scene-replay]'));
  });

  const replayable = Array.from(document.querySelectorAll<HTMLElement>('[data-scene-replay]'));
  if (!replayable.length || !('IntersectionObserver' in window)) return;

  // A scene that left the screen (or a hidden tab panel) is reset and armed;
  // it plays again when a quarter of it is back in view.
  const io = new IntersectionObserver(
    (entries) => {
      if (!motionAllowed()) return;
      for (const entry of entries) {
        const root = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
          if (root.classList.contains('is-in')) {
            resetScene(root);
            root.dataset.sceneArmed = '';
          }
        } else if (entry.intersectionRatio >= 0.25 && root.dataset.sceneArmed !== undefined) {
          delete root.dataset.sceneArmed;
          playScene(root);
        }
      }
    },
    { threshold: [0, 0.25] },
  );
  replayable.forEach((root) => io.observe(root));

  // A tab panel shown again replays its scene at once.
  document.addEventListener('tabs:show', (e) => {
    const panel = e.target as HTMLElement;
    panel.querySelectorAll<HTMLElement>('[data-scene-replay]').forEach((root) => {
      if (!inView(root)) return;
      delete root.dataset.sceneArmed;
      replayScene(root);
    });
  });
}

boot();
