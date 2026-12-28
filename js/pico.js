import { lines, topics } from './pico-lines.js';
import { narrate } from './pico-voice.js';
import { animatePico } from './pico-motion.js';

const guide = document.createElement('aside');
guide.className = 'pico';
guide.setAttribute('aria-label', 'Pico, Dr. Rao’s medical robot and site guide');
guide.innerHTML = `
  <button type="button" class="pico-figure" aria-label="Open Pico’s guided tour" aria-haspopup="dialog">
    <canvas aria-hidden="true" hidden></canvas>
    <img alt="" hidden>
    <span class="pico-mouth" aria-hidden="true"></span>
  </button>
  <div class="pico-bubble">
    <div class="pico-bar">
      <strong>Pico</strong>
      <span class="pico-meter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <button type="button" class="pico-audio">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>
        <span>Hear Pico</span>
      </button>
      <button type="button" class="pico-pause">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/><path d="M6 4l13 8-13 8z"/></svg>
      </button>
    </div>
    <p class="pico-caption"></p>
    <p class="pico-notice" role="status" hidden></p>
    <button type="button" class="pico-explore" aria-haspopup="dialog">
      Choose a topic <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>
    </button>
  </div>`;

const dialog = document.createElement('dialog');
dialog.className = 'pico-dialog';
dialog.setAttribute('aria-label', 'Explore Dr. Rao’s work with Pico');
dialog.innerHTML = `
  <div class="pico-heading">
    <span>Medical robot · Site guide</span>
    <button type="button" aria-label="Close Pico’s tour" autofocus>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>
    </button>
  </div>
  <div class="pico-stage"></div>
  <div class="pico-topics" role="group" aria-label="Choose a topic"></div>
  <a class="pico-destination" hidden></a>`;
document.body.append(dialog);

const figure = guide.querySelector('.pico-figure');
const caption = guide.querySelector('.pico-caption');
const soundButton = guide.querySelector('.pico-audio');
const pauseButton = guide.querySelector('.pico-pause');
const notice = guide.querySelector('.pico-notice');
const destination = dialog.querySelector('.pico-destination');
const menu = document.querySelector('.nav-mobile');
const motion = animatePico(figure, () => play(currentText));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const seen = new Set();
const inView = new Set();
// Only a fresh visit should reposition the page. Back and Forward restore
// the reader's own position, even if the URL still carries a chapter ID.
const fragment = document.getElementById(location.hash.slice(1));
const deepLink = fragment?.matches('.section[data-pico], .zen-group')
  && performance.getEntriesByType('navigation')[0]?.type === 'navigate';
let current, currentText, cancel, activeWord, nextLine, startTimer, opener;
let voice = false, paused = false, ready = false;
try {
  voice = localStorage.getItem('pico-voice') === 'on';
  paused = sessionStorage.getItem('pico-paused') === 'yes';
} catch { /* Storage may be disabled. Controls still work for this page. */ }

function controls() {
  guide.classList.toggle('is-paused', paused);
  if (dialog.open) caption.setAttribute('aria-live', voice ? 'off' : 'polite');
  pauseButton.title = paused ? 'Resume Pico' : 'Pause Pico';
  pauseButton.setAttribute('aria-label', pauseButton.title);
  soundButton.querySelector('span').textContent = voice ? 'Mute' : 'Hear Pico';
  soundButton.setAttribute('aria-pressed', String(voice));
  soundButton.title = voice ? 'Mute automatic narration' : 'Enable automatic narration';
}

function display(text) {
  currentText = text;
  caption.replaceChildren();
  for (const word of text.split(' ')) {
    if (caption.childElementCount) caption.append(' ');
    const span = document.createElement('span');
    span.textContent = word;
    caption.append(span);
  }
}

function rest() {
  guide.classList.remove('is-talking');
  activeWord?.classList.remove('pico-word');
  motion.rest();
}

function stop() {
  clearTimeout(startTimer);
  clearTimeout(nextLine);
  cancel?.();
  cancel = null;
  rest();
}

function canPlay() {
  return !document.hidden && !menu?.classList.contains('open')
    && (dialog.open || inView.has(current));
}

function play(text) {
  stop();
  if (text !== currentText) display(text);
  if (paused || !canPlay() || (reduced.matches && !voice)) return;
  cancel = narrate(text, voice, {
    word(index, duration) {
      guide.classList.add('is-talking');
      motion.word(duration);
      if (reduced.matches) return;
      activeWord?.classList.remove('pico-word');
      activeWord = caption.children[index];
      activeWord?.classList.add('pico-word');
    },
    finish() {
      rest();
      if (!dialog.open && text === lines[current.dataset.cue][1]) {
        nextLine = setTimeout(() => display(lines[current.dataset.cue][0]), 5200);
      }
    },
    unavailable(reason) {
      voice = false;
      controls();
      if (reason !== 'not-allowed') {
        notice.textContent = 'No voice available. Captions are on.';
        notice.hidden = false;
      }
    }
  });
}

function playSection() {
  if (!current || !canPlay() || paused || dialog.open || seen.has(current)) return;
  seen.add(current);
  const [text, extra] = lines[current.dataset.cue];
  play(text);
  if (extra && !reduced.matches) {
    nextLine = setTimeout(() => {
      if (canPlay() && !dialog.open && !guide.matches(':focus-within, :hover')) play(extra);
    }, 13500);
  }
}

function sync() {
  if (deepLink && !ready) return;
  if (!dialog.open && inView.size && !inView.has(current)) {
    stop();
    current = inView.values().next().value;
    current.append(guide);
    display(lines[current.dataset.cue][0]);
    notice.hidden = true;
    if (!reduced.matches) {
      guide.animate([{ opacity: .3, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 320 });
    }
  }
  const visible = canPlay();
  motion.show(visible, paused, dialog.open);
  if (!visible) stop();
  else if (ready && !dialog.open && !seen.has(current)) {
    clearTimeout(startTimer);
    startTimer = setTimeout(playSection, 320);
  }
}

function setPaused(value) {
  paused = value;
  seen.add(current);
  try { sessionStorage.setItem('pico-paused', paused ? 'yes' : 'no'); } catch {}
  controls();
  motion.show(canPlay(), paused, dialog.open);
  if (paused) stop();
  else play(currentText);
}

pauseButton.addEventListener('click', () => setPaused(!paused));
soundButton.addEventListener('click', () => {
  voice = !voice;
  try { localStorage.setItem('pico-voice', voice ? 'on' : 'off'); } catch {}
  notice.hidden = true;
  controls();
  // Enabling sound after the idle aside should still start with the welcome.
  if (voice && !dialog.open) display(lines[current.dataset.cue][0]);
  seen.add(current);
  if (voice && paused) setPaused(false);
  else if (voice) play(currentText);
  else stop();
});

const topicButtons = topics.map(([label, text, action, link]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', () => {
    topicButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    destination.textContent = action + ' →';
    destination.href = link;
    destination.hidden = false;
    motion.faceFront();
    play(text);
  });
  dialog.querySelector('.pico-topics').append(button);
  return button;
});

function openTour(e) {
  if (dialog.open) return;
  opener = e.currentTarget;
  seen.add(current);
  stop();
  topicButtons.forEach(item => item.setAttribute('aria-pressed', 'false'));
  destination.hidden = true;
  dialog.querySelector('.pico-stage').append(guide);
  figure.setAttribute('aria-label', figure.classList.contains('pico-still') ? 'Replay Pico’s line'
    : 'Replay Pico’s line. Use left and right arrows to turn the robot.');
  figure.removeAttribute('aria-haspopup');
  caption.setAttribute('aria-live', voice ? 'off' : 'polite');
  dialog.showModal();
  motion.show(true, paused, true);
  play('I’m Pico, your guide. Choose a topic and I’ll show you where to find it.');
}
figure.addEventListener('click', openTour);
guide.querySelector('.pico-explore').addEventListener('click', openTour);
dialog.querySelector('.pico-heading button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
});
destination.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  stop();
  current.append(guide);
  figure.setAttribute('aria-label', 'Open Pico’s guided tour');
  figure.setAttribute('aria-haspopup', 'dialog');
  caption.removeAttribute('aria-live');
  display(lines[current.dataset.cue][0]);
  sync();
  opener?.focus({ preventScroll: true });
});

// Unmarked sections retain their exact layout. Markers in the vertical
// padding also give a direct #fragment visit a place to meet the guide.
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) {
    if (entry.intersectionRatio >= .45) inView.add(entry.target);
    else inView.delete(entry.target);
  }
  sync();
}, { rootMargin: '-76px 0px 0px 0px', threshold: [.45] });

for (const section of document.querySelectorAll('[data-pico]')) {
  const stop = section.querySelector('.pico-stop') || document.createElement('div');
  stop.className = 'pico-stop';
  stop.dataset.cue = section.dataset.pico;
  if (!stop.isConnected) section.prepend(stop);
  observer.observe(stop);
}

controls();
function begin() {
  if (deepLink && location.hash.slice(1) === fragment.id) {
    // Avoid narrating the header or intermediate stops while the browser
    // is still scrolling to a distant anchor such as the Zenodo collection.
    fragment.scrollIntoView({ block: 'start', behavior: 'instant' });
    for (const stop of inView) {
      const box = stop.getBoundingClientRect();
      if (box.bottom < 76 || box.top > innerHeight) inView.delete(stop);
    }
  }
  ready = true;
  sync();
}
if (document.readyState === 'complete') begin();
else window.addEventListener('load', begin, { once: true });
document.addEventListener('visibilitychange', sync);
window.addEventListener('pagehide', () => {
  stop();
  motion.show(false, paused, false);
});
window.addEventListener('pageshow', sync);
if (menu) new MutationObserver(sync).observe(menu, { attributes: true, attributeFilter: ['class'] });
