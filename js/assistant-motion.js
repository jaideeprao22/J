// Only one canvas is ever mounted. It follows the guide between chapters
// and into the close-up view. The animation loop stops while off screen.
export function animateAssistant(button, replay) {
  const canvas = button.querySelector('canvas');
  const poster = button.querySelector('img');
  const mouth = button.querySelector('.assistant-mouth');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = x => Math.max(-1, Math.min(x, 1));
  const { sin, cos, PI } = Math;
  let renderer, loading = false, visible = false, paused = false, expanded = false;
  let frame = 0, last = 0, greeting = 0, gesture = 0, blinkAt = 2300, talking = false, opening = 0, jaw = 0;
  let x = 0, y = 0, aimX = 0, aimY = 0, away = 0, turn = 0, targetTurn = 0, drag;
  let size = 0, slowFrames = 0, economical = false;

  function paint(now, still = false) {
    if (!renderer || !visible) return;
    const time = still ? .41 : now / 1000;
    const delta = Math.min(.12, (now - last) / 1000);
    last = now;
    if (now > blinkAt + 180) blinkAt = now + 2400 + Math.random() * 3100;
    if (now > away) aimX = aimY = 0;
    const ease = 1 - Math.exp(-delta * 9);
    x += (aimX - x) * ease;
    y += (aimY - y) * ease;
    turn += (targetTurn - turn) * (drag ? .75 : ease);
    if (still) turn = targetTurn;
    const age = now - greeting;
    const hello = Math.min(1, Math.max(0, 1 - (age - 1550) / 800));
    // Smooth the measured jaw poses, including the silences between words.
    jaw += (opening - jaw) * (1 - Math.exp(-delta * 38));
    const talk = still ? 0 : jaw;
    gesture += ((talking ? .22 + .18 * sin(time * 3) : .06) - gesture) * ease;
    renderer.draw({
      time, turn,
      yaw: still ? .26 : .19 + .139 * sin(time * 1.19) + x * .56,
      pitch: still ? .028 : .029 + .064 * sin(time * 2.2) - .24 * y + talk * .044,
      roll: still ? .071 : .036 + .073 * cos(time * 1.65) - x * .09,
      lookX: still ? 0 : x, lookY: still ? 0 : y,
      blink: still ? 0 : Math.max(0, 1 - Math.abs(now - blinkAt - 77) / 77),
      wave: still ? 1 : gesture * (1 - hello) + .042 * sin(time * 2.6) + hello * (.90 + .124 * cos(age * .012)),
      smile: .62 + sin(time * 2.3) * .22, talk
    });
    canvas.hidden = false;
    poster.hidden = true;
  }

  function loop(now) {
    frame = requestAnimationFrame(loop);
    const busy = talking || now < greeting + 2400 || expanded || now < away;
    const interval = economical ? (busy ? 56 : 112) : (busy ? 33 : 66);
    if (now - last < interval) return;
    // If frames are consistently late, ease the load without changing
    // where the robot sits or how the captions and speech are timed.
    if (!economical) {
      slowFrames = last && now - last > 96 ? slowFrames + 1 : 0;
      if (slowFrames >= 5) {
        economical = true;
        renderer.resize(button.clientWidth, true);
      }
    }
    paint(now);
  }

  function update() {
    cancelAnimationFrame(frame);
    if (!visible || !renderer) return;
    if (paused || reduced.matches) paint(performance.now(), true);
    else frame = requestAnimationFrame(loop);
  }

  function fallback() {
    renderer = null;
    cancelAnimationFrame(frame);
    canvas.hidden = true;
    poster.src = new URL('../images/assistant.webp', import.meta.url);
    poster.hidden = false;
    button.classList.add('assistant-still');
  }

  async function load() {
    if (loading || renderer) return;
    loading = true;
    try {
      const { createAssistant } = await import('./assistant-renderer.js');
      renderer = createAssistant(canvas);
      if (!renderer) return fallback();
      button.classList.remove('assistant-still');
      renderer.resize(button.clientWidth, economical);
      update();
    } catch {
      fallback();
    } finally {
      loading = false;
    }
  }

  reduced.addEventListener?.('change', update);
  canvas.addEventListener('webglcontextlost', e => {
    e.preventDefault();
    fallback();
  });
  canvas.addEventListener('webglcontextrestored', load);
  new ResizeObserver(() => {
    if (button.clientWidth && size !== button.clientWidth) {
      size = button.clientWidth;
      renderer?.resize(size, economical);
      update();
    }
  }).observe(button);

  button.addEventListener('pointermove', e => {
    if (drag) {
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) drag.moved = true;
      if (drag.moved) {
        targetTurn = drag.start + dx / size * PI * 2;
        if (paused || reduced.matches) update();
      }
    } else if (e.pointerType === 'mouse' && !paused && !reduced.matches) {
      const rect = button.getBoundingClientRect();
      aimX = clamp((e.clientX - rect.left) / rect.width * 2.6 - 1.3);
      aimY = clamp(1.15 - (e.clientY - rect.top) / rect.height * 2.6);
      away = performance.now() + 2100;
    }
  });
  button.addEventListener('pointerdown', e => {
    if (expanded && renderer && e.isPrimary && e.button === 0) {
      button.setPointerCapture(e.pointerId);
      drag = { x: e.clientX, start: targetTurn, moved: false };
    }
  });
  button.addEventListener('pointercancel', () => { drag = null; });
  button.addEventListener('click', () => {
    if (expanded && !drag?.moved) replay();
    drag = null;
  });
  button.addEventListener('keydown', e => {
    if (expanded && renderer && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      e.preventDefault();
      targetTurn += e.key === 'ArrowRight' ? PI / 6 : -PI / 6;
      if (paused || reduced.matches) update();
    }
  });

  return {
    show(active, frozen, open) {
      if (active && (!visible || expanded !== open || (paused && !frozen))) greeting = performance.now();
      if (!active) last = 0;
      visible = active;
      paused = frozen;
      expanded = open;
      if (!open) {
        turn = targetTurn = 0;
        drag = null;
      }
      if (active && !renderer && !button.classList.contains('assistant-still')) load();
      update();
    },
    mouth(value) {
      talking = true;
      opening = value;
      if (!renderer && !reduced.matches) mouth.style.backgroundPositionX = Math.round(value * 4) * 25 + '%';
    },
    rest() {
      talking = false;
      opening = jaw = 0;
      mouth.style.backgroundPositionX = '0%';
    },
    faceFront() {
      targetTurn = Math.round(turn / (PI * 2)) * PI * 2;
      greeting = performance.now();
      update();
    }
  };
}
