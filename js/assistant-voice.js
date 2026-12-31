// Use one media element for the whole tour, including on mobile browsers
// that grant playback permission to a particular element after a tap.
let player;

export function narrate(key, clip, audible, events) {
  let cancelled = false, frame, watchdog, media;
  let index = -1, lastPose = -1, began = 0;
  const duration = clip.mouth.length / 20;

  function detach() {
    cancelAnimationFrame(frame);
    clearTimeout(watchdog);
    if (!media) return;
    media.onplaying = media.onwaiting = media.onended = media.onerror = null;
    media.pause();
    if (media.readyState < 2) {
      media.removeAttribute('src');
      media.load();
    }
    media = null;
  }

  function finish() {
    if (cancelled) return;
    cancelled = true;
    detach();
    events.finish();
  }

  // Follow playback time so buffering, loading and CPU load cannot move
  // the captions ahead of what the visitor actually hears.
  function tick() {
    if (cancelled) return;
    const time = media ? media.currentTime : (performance.now() - began) / 1000;
    if (!media && time >= duration) return finish();
    let next = index;
    while (next + 1 < clip.starts.length && clip.starts[next + 1] <= time * 100) next++;
    if (next !== index) {
      index = next;
      events.word(index);
    }
    const pose = Math.floor(time * 20);
    if (pose !== lastPose) {
      lastPose = pose;
      events.mouth(Number(clip.mouth[pose] || 0) / 9);
    }
    frame = requestAnimationFrame(tick);
  }

  function silent() {
    index = lastPose = -1;
    began = performance.now();
    tick();
  }

  function failed(reason) {
    if (cancelled || !media) return;
    detach();
    events.unavailable(reason);
    silent();
  }

  if (!audible) {
    silent();
  } else {
    try {
      media = player ??= new Audio();
      const clip = new URL('../audio/assistant/' + key + '.mp3', import.meta.url);
      if (key === 'research' || key === 'studies') clip.search = new URL(import.meta.url).search;
      const url = clip.href;
      if (media.src !== url) media.src = url;
      else media.currentTime = 0;
      media.onplaying = () => {
        clearTimeout(watchdog);
        cancelAnimationFrame(frame);
        lastPose = -1;
        tick();
      };
      media.onwaiting = () => {
        cancelAnimationFrame(frame);
        events.mouth(0);
        clearTimeout(watchdog);
        watchdog = setTimeout(() => failed('timeout'), 8000);
      };
      media.onended = finish;
      media.onerror = () => failed('unavailable');
      watchdog = setTimeout(() => failed('timeout'), 8000);
      // Start synchronously in the Listen button's activation handler.
      media.play()?.catch(err => failed(err.name));
    } catch {
      if (media) failed('unavailable');
      else {
        events.unavailable('unavailable');
        silent();
      }
    }
  }

  return () => {
    cancelled = true;
    detach();
  };
}
