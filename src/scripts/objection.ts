/**
 * Small things for the people this site is for. Type "objection" anywhere on the site
 * (not in a form field) and a stamp answers: OVERRULED. A few other courtroom words
 * get an answer too. It lasts a second and a half and changes nothing. And a tab left
 * in the background says what every lawyer knows about a clock.
 */
const words: Record<string, string> = {
  objection: 'Overruled',
  sustained: 'So ordered',
  hearsay: 'Noted for the record',
  privileged: 'Redacted',
  recess: 'Back in ten',
  billable: 'That is a 0.1',
  adjourned: 'So adjourned',
};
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

// Leave the tab and the title reminds you; come back and it is as it was.
const title = document.title;
document.addEventListener('visibilitychange', () => {
  document.title = document.hidden ? 'The clock is still running · Clerkify' : title;
});
