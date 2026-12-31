import { clips, followUps, topics } from './assistant-lines.js?v=gb-tour-2';
import { narrate } from './assistant-voice.js?v=gb-tour-2';
import { animateAssistant } from './assistant-motion.js';

const guide = document.createElement('aside');
guide.className = 'assistant';
guide.setAttribute('aria-label', 'Assistant, Dr. Rao’s medical robot and site guide');
guide.innerHTML = `
  <button type="button" class="assistant-figure" aria-label="Open the guided tour" aria-haspopup="dialog">
    <canvas aria-hidden="true" hidden></canvas>
    <img alt="" hidden>
    <span class="assistant-mouth" aria-hidden="true"></span>
  </button>
  <div class="assistant-bubble">
    <div class="assistant-bar">
      <strong>Assistant</strong>
      <span class="assistant-meter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <button type="button" class="assistant-audio">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M3 9h4l5-4v14l-5-4H3z"/><path d="M16 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/></svg>
        <span>Listen</span>
      </button>
      <button type="button" class="assistant-pause">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/><path d="M6 4l13 8-13 8z"/></svg>
      </button>
    </div>
    <p class="assistant-caption"></p>
    <p class="assistant-notice" role="status" hidden></p>
    <button type="button" class="assistant-explore" aria-haspopup="dialog">
      Choose a topic <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></svg>
    </button>
  </div>`;

const dialog = document.createElement('dialog');
dialog.className = 'assistant-dialog';
dialog.setAttribute('aria-label', 'Explore Dr. Rao’s work with the assistant');
dialog.innerHTML = `
  <div class="assistant-heading">
    <span>Medical robot · Site guide</span>
    <button type="button" aria-label="Close the guided tour" autofocus>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="m5 5 14 14M5 19 19 5"/></svg>
    </button>
  </div>
  <div class="assistant-stage"></div>
  <div class="assistant-topics" role="group" aria-label="Choose a topic"></div>
  <a class="assistant-destination" hidden></a>`;
document.body.append(dialog);

const figure = guide.querySelector('.assistant-figure');
const caption = guide.querySelector('.assistant-caption');
const soundButton = guide.querySelector('.assistant-audio');
const pauseButton = guide.querySelector('.assistant-pause');
const notice = guide.querySelector('.assistant-notice');
const destination = dialog.querySelector('.assistant-destination');
const menu = document.querySelector('.nav-mobile');
const motion = animateAssistant(figure, () => play(currentKey));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const seen = new Set();
const inView = new Set();
// Only a fresh visit should reposition the page. Back and Forward restore
// the reader's own position, even if the URL still carries a chapter ID.
const fragment = document.getElementById(location.hash.slice(1));
const deepLink = fragment?.matches('.section[data-assistant], .zen-group')
  && performance.getEntriesByType('navigation')[0]?.type === 'navigate';
let current, currentKey, cancel, activeWord, nextLine, startTimer, opener;
let voice = false, paused = false, ready = false;
try {
  voice = localStorage.getItem('assistant-voice') === 'on';
  paused = sessionStorage.getItem('assistant-paused') === 'yes';
} catch { /* Storage may be disabled. Controls still work for this page. */ }

function controls() {
  guide.classList.toggle('is-paused', paused);
  if (dialog.open) caption.setAttribute('aria-live', voice ? 'off' : 'polite');
  pauseButton.title = paused ? 'Resume the assistant' : 'Pause the assistant';
  pauseButton.setAttribute('aria-label', pauseButton.title);
  soundButton.querySelector('span').textContent = voice ? 'Mute' : 'Listen';
  soundButton.setAttribute('aria-pressed', String(voice));
  soundButton.title = voice ? 'Mute automatic narration' : 'Listen to the guided tour';
}

function display(key) {
  currentKey = key;
  const { text } = clips[key];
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
  activeWord?.classList.remove('assistant-word');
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

function play(key) {
  stop();
  if (key !== currentKey) display(key);
  if (paused || !canPlay() || (reduced.matches && !voice)) return;
  cancel = narrate(key, clips[key], voice, {
    mouth: motion.mouth,
    word(index) {
      guide.classList.add('is-talking');
      if (reduced.matches) return;
      activeWord?.classList.remove('assistant-word');
      activeWord = caption.children[index];
      activeWord?.classList.add('assistant-word');
    },
    finish() {
      rest();
      if (!dialog.open && key === followUps[current.dataset.cue]) {
        nextLine = setTimeout(() => display(current.dataset.cue), 5200);
      }
    },
    unavailable(reason) {
      voice = false;
      controls();
      if (reason !== 'NotAllowedError') {
        notice.textContent = 'Audio unavailable. Captions are on.';
        notice.hidden = false;
      }
    }
  });
}

function playSection() {
  if (!current || !canPlay() || paused || dialog.open || seen.has(current)) return;
  seen.add(current);
  const extra = followUps[current.dataset.cue];
  play(current.dataset.cue);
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
    display(current.dataset.cue);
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
  try { sessionStorage.setItem('assistant-paused', paused ? 'yes' : 'no'); } catch {}
  controls();
  motion.show(canPlay(), paused, dialog.open);
  if (paused) stop();
  else play(currentKey);
}

pauseButton.addEventListener('click', () => setPaused(!paused));
soundButton.addEventListener('click', () => {
  voice = !voice;
  try { localStorage.setItem('assistant-voice', voice ? 'on' : 'off'); } catch {}
  notice.hidden = true;
  controls();
  // Enabling sound after the idle aside should still start with the welcome.
  if (voice && !dialog.open) display(current.dataset.cue);
  seen.add(current);
  if (voice && paused) setPaused(false);
  else if (voice) play(currentKey);
  else stop();
});

const topicButtons = topics.map(([label, key, action, link]) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.addEventListener('click', () => {
    topicButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    destination.textContent = action + ' →';
    destination.href = link;
    destination.hidden = false;
    motion.faceFront();
    play(key);
  });
  dialog.querySelector('.assistant-topics').append(button);
  return button;
});

function openTour(e) {
  if (dialog.open) return;
  opener = e.currentTarget;
  seen.add(current);
  stop();
  topicButtons.forEach(item => item.setAttribute('aria-pressed', 'false'));
  destination.hidden = true;
  dialog.querySelector('.assistant-stage').append(guide);
  figure.setAttribute('aria-label', figure.classList.contains('assistant-still') ? 'Replay the assistant’s line'
    : 'Replay the assistant’s line. Use left and right arrows to turn the robot.');
  figure.removeAttribute('aria-haspopup');
  caption.setAttribute('aria-live', voice ? 'off' : 'polite');
  dialog.showModal();
  motion.show(true, paused, true);
  play('tour');
}
figure.addEventListener('click', openTour);
guide.querySelector('.assistant-explore').addEventListener('click', openTour);
dialog.querySelector('.assistant-heading button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => {
  if (e.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
});
destination.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  stop();
  current.append(guide);
  figure.setAttribute('aria-label', 'Open the guided tour');
  figure.setAttribute('aria-haspopup', 'dialog');
  caption.removeAttribute('aria-live');
  display(current.dataset.cue);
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

for (const section of document.querySelectorAll('[data-assistant]')) {
  const stop = section.querySelector('.assistant-stop') || document.createElement('div');
  stop.className = 'assistant-stop';
  stop.dataset.cue = section.dataset.assistant;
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
