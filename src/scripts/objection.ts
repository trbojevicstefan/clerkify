/**
 * A small thing for the people this site is for. Type the word "objection" anywhere
 * on the site (not in a form field) and a stamp answers: OVERRULED. Type "sustained"
 * and it says so. It lasts a second and a half and changes nothing.
 */
const words: Record<string, string> = { objection: 'Overruled', sustained: 'So ordered', hearsay: 'Noted for the record' };
const longest = Math.max(...Object.keys(words).map((w) => w.length));
let typed = '';
let showing = false;

function stamp(text: string) {
  if (showing) return;
  showing = true;
  const el = document.createElement('div');
  el.className = 'objection-stamp';
  el.setAttribute('role', 'status');
  el.innerHTML = '<span></span>';
  el.firstElementChild!.textContent = text;
  document.body.append(el);
  window.setTimeout(() => el.classList.add('is-out'), 1400);
  window.setTimeout(() => {
    el.remove();
    showing = false;
  }, 1900);
}

document.addEventListener('keydown', (e) => {
  const t = e.target as HTMLElement | null;
  if (e.metaKey || e.ctrlKey || e.altKey || e.key.length !== 1) return;
  if (t && (t.isContentEditable || /^(input|textarea|select)$/i.test(t.tagName))) return;
  typed = (typed + e.key.toLowerCase()).slice(-longest);
  for (const [word, answer] of Object.entries(words)) {
    if (typed.endsWith(word)) {
      typed = '';
      stamp(answer);
      break;
    }
  }
});
