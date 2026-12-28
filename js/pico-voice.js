// The browser reads only Pico's prepared lines. No microphone or recording.
// Engines vary: some emit a boundary per word, some just start and end.
export function narrate(text, useVoice, events) {
  const words = [...text.matchAll(/\S+/gu)];
  const beats = words.map(({0: word}) =>
    155 + 42 * word.length + (/[.,?!]$/.test(word) && word !== 'Dr.' ? 180 : 0));
  let timer, watchdog, utterance, synth, speaking = false, done = false;

  function finish() {
    if (done) return;
    done = true;
    clearTimeout(timer);
    clearTimeout(watchdog);
    speaking = false;
    utterance = null;
    events.finish();
  }

  function advance(index) {
    if (done) return;
    clearTimeout(timer);
    if (index >= words.length) {
      if (!speaking) finish();
      return;
    }
    events.word(index, beats[index]);
    timer = setTimeout(() => advance(index + 1), beats[index]);
  }

  function stopSpeech() {
    if (!utterance) return;
    utterance.onstart = utterance.onboundary = utterance.onerror = utterance.onend = null;
    utterance = null;
    synth.cancel();
  }

  function failed(reason) {
    if (done) return;
    stopSpeech();
    clearTimeout(watchdog);
    speaking = false;
    events.unavailable(reason);
    advance(0);
  }

  if (!useVoice) {
    advance(0);
  } else if (!('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window)) {
    failed('unavailable');
  } else {
    try {
      synth = window.speechSynthesis;
      const en = synth.getVoices().filter(v => /^en\b/i.test(v.lang));
      const preferred = en.find(v => v.localService && /^en[-_]IN/i.test(v.lang))
        || en.find(v => v.localService && v.default) || en.find(v => v.localService)
        || en.find(v => v.default) || en[0];
      utterance = new SpeechSynthesisUtterance(text);
      if (preferred) utterance.voice = preferred;
      utterance.lang = preferred?.lang || 'en-IN';
      utterance.pitch = 1.1;
      utterance.rate = .99;
      utterance.onstart = () => {
        if (done) return;
        clearTimeout(watchdog);
        speaking = true;
        advance(0);
        watchdog = setTimeout(() => {
          stopSpeech();
          finish();
        }, 8000 + beats.reduce((a,b) => a + b, 0) * 2);
      };
      utterance.onboundary = e => {
        if (done || e.name === 'sentence') return;
        const i = words.findIndex(w => e.charIndex >= w.index && e.charIndex < w.index + w[0].length);
        if (i >= 0) advance(i);
      };
      utterance.onend = finish;
      utterance.onerror = e => failed(e.error);
      watchdog = setTimeout(() => failed('timeout'), 4200);
      synth.speak(utterance);
    } catch {
      failed('unavailable');
    }
  }

  return () => {
    done = true;
    clearTimeout(timer);
    clearTimeout(watchdog);
    if (utterance) stopSpeech();
  };
}
