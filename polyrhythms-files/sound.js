const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Browsers block audio until the visitor interacts with the page,
// so sound starts off and a click or tap switches it on.
let soundOn = false;

function toggleSound() {
  soundOn = !soundOn;
  if (soundOn) {
    audioCtx.resume();
  } else {
    audioCtx.suspend(); // also silences notes that are still ringing
  }
  return soundOn;
}

function playSound(frequency = 440, duration = 2) {
  // While sound is off, skip the note instead of queuing it up
  if (!soundOn) return;

  const osc = audioCtx.createOscillator();
  const envelope = audioCtx.createGain();
  // connect it to the speaker
  osc.connect(envelope);
  envelope.connect(audioCtx.destination);

  envelope.gain.setValueAtTime(0, audioCtx.currentTime);
  envelope.gain.linearRampToValueAtTime(1, audioCtx.currentTime + 0.05);
  envelope.gain.linearRampToValueAtTime(0, audioCtx.currentTime + duration);

  osc.frequency.setValueAtTime(frequency, audioCtx.currentTime);

  osc.start();
  osc.stop(audioCtx.currentTime + duration);
}
