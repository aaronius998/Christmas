
// Accessibility: allow keyboard activation
const present = document.getElementById('present');
const reveal = document.getElementById('reveal');

// ---- Christmas music (Web Audio) ----
let audioCtx = null;
let isMusicOn = false;
const toggleBtn = document.getElementById('music-toggle');

function playBell(frequency, startTime, duration = 0.45, gainPeak = 0.18) {
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  osc.type = 'triangle';
  const gain = audioCtx.createGain();
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = 1200;

  osc.frequency.value = frequency;
  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.05);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(filter).connect(gain).connect(audioCtx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function scheduleCarol() {
  if (!audioCtx) return;
  const now = audioCtx.currentTime + 0.05;
  // Short "Jingle Bells" motif (public domain) in C major
  const notes = [
    {f: 659, t: 0}, {f: 659, t: 0.5}, {f: 659, t: 1.0}, // E E E
    {f: 659, t: 1.7}, {f: 659, t: 2.2}, {f: 659, t: 2.7}, // E E E
    {f: 659, t: 3.4}, {f: 784, t: 4.0}, {f: 523, t: 4.6}, {f: 587, t: 5.2}, {f: 659, t: 5.8}
  ];
  notes.forEach(n => playBell(n.f, now + n.t));
}

function startMusic() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  scheduleCarol();
  isMusicOn = true;
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', 'true');
    toggleBtn.textContent = '🎵 Music: On';
  }
}

function stopMusic() {
  if (audioCtx) {
    audioCtx.close();
    audioCtx = null;
  }
  isMusicOn = false;
  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', 'false');
    toggleBtn.textContent = '🎵 Music: Off';
  }
}

if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    if (isMusicOn) stopMusic(); else startMusic();
  });
}

function createConfettiBurst() {
  const colors = ['#EAB308', '#FDE047', '#EF4444', '#22D3EE', '#34D399', '#F43F5E'];
  const count = 40;
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti';
    const color = colors[Math.floor(Math.random() * colors.length)];
    piece.style.background = `linear-gradient(180deg, ${color}, rgba(255,255,255,0.8))`;
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.animationDuration = (6 + Math.random() * 6) + 's';
    piece.style.animationDelay = (Math.random() * 0.8) + 's';
    piece.style.transform = `translateY(-100px) rotate(${Math.random() * 180}deg)`;
    document.body.appendChild(piece);
    // Remove after animation
    piece.addEventListener('animationend', () => piece.remove());
  }
}

function openPresent() {
  if (!present.classList.contains('open')) {
    present.classList.add('open');
    present.setAttribute('aria-expanded', 'true');
    // Reveal content
    reveal.hidden = false;
    // Confetti
    createConfettiBurst();
    // Music (user gesture allows starting audio)
    if (!isMusicOn) startMusic();
  }
}

present.addEventListener('click', openPresent);

present.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openPresent();
  }
});
