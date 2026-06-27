// Synthesis of Speech
export const speak = (text) => {
  if (!('speechSynthesis' in window)) return;
  // Cancel any ongoing speech
  window.speechSynthesis.cancel();
  
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  utterance.rate = 0.9; // Slightly slower for kids
  utterance.pitch = 1.2; // Slightly higher pitch
  window.speechSynthesis.speak(utterance);
};

// Web Audio API for simple synthesized SFX
const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

const initAudio = () => {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

// Play a magical "Pop" sound
export const playPopSound = () => {
  const ctx = initAudio();
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();
  
  osc.type = 'sine';
  osc.frequency.setValueAtTime(400, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);
  
  gainNode.gain.setValueAtTime(0.5, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
  
  osc.connect(gainNode);
  gainNode.connect(ctx.destination);
  
  osc.start();
  osc.stop(ctx.currentTime + 0.1);
};

// Play a magical Sparkle/Chime sound
export const playSparkleSound = () => {
  const ctx = initAudio();
  
  const playTone = (freq, startTime, duration) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.value = freq;
    
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(0.2, startTime + duration * 0.1);
    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  };

  const now = ctx.currentTime;
  playTone(880, now, 0.5); // A5
  playTone(1108.73, now + 0.1, 0.5); // C#6
  playTone(1318.51, now + 0.2, 0.5); // E6
};

// Play a Success Fanfare
export const playSuccessFanfare = () => {
  const ctx = initAudio();
  
  const playTone = (freq, startTime, duration) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.value = freq;
    
    gainNode.gain.setValueAtTime(0, startTime);
    gainNode.gain.linearRampToValueAtTime(0.15, startTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
    
    // Simple lowpass filter to make square wave softer
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2000;
    
    osc.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.start(startTime);
    osc.stop(startTime + duration);
  };

  const now = ctx.currentTime;
  playTone(523.25, now, 0.2); // C5
  playTone(659.25, now + 0.2, 0.2); // E5
  playTone(783.99, now + 0.4, 0.4); // G5
  playTone(1046.50, now + 0.8, 0.8); // C6
};
