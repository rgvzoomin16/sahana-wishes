const $ = (selector) => document.querySelector(selector);
const layer = $('#floatingLayer');
const toast = $('#toast');

const reasons = [
  'May you wake up each day with a reason to smile.',
  'May your dreams become plans, and your plans become reality.',
  'May you discover strengths you never knew you had.',
  'May your hard work bring results that make you proud.',
  'May you always find time for the things you love.',
  'May laughter find its way into even your busiest days.',
  'May you be surrounded by people who genuinely care.',
  'May you have the courage to try something new.',
  'May every setback teach you something valuable.',
  'May your heart feel lighter and more peaceful.',
  'May good news find you when you least expect it.',
  'May you celebrate every little achievement.',
  'May your confidence grow with every step you take.',
  'May you never feel afraid to ask for what you deserve.',
  'May your kindness return to you in beautiful ways.',
  'May you create memories that make you smile for years.',
  'May you find beauty in ordinary moments.',
  'May your days be productive without becoming exhausting.',
  'May you learn something fascinating every week.',
  'May you always believe that better days are possible.',
  'May your health and energy stay strong.',
  'May you find balance between ambition and rest.',
  'May new opportunities open the right doors.',
  'May you travel to places that inspire you.',
  'May you meet people who expand your world.',
  'May your worries become smaller and your hope become bigger.',
  'May you become more confident in your own decisions.',
  'May your efforts be noticed and appreciated.',
  'May you have the patience to trust your journey.',
  'May you never compare your path with someone else’s.',
  'May you find a new favourite song, book, or place.',
  'May every month bring something worth celebrating.',
  'May you laugh until your cheeks hurt.',
  'May your friendships grow stronger and more meaningful.',
  'May you feel proud of the person you are becoming.',
  'May you have peaceful nights and refreshing mornings.',
  'May you discover hobbies that make time fly.',
  'May you have the courage to leave behind what no longer helps you.',
  'May your creativity surprise you.',
  'May you receive the same warmth you give to others.',
  'May you make decisions that your future self will thank you for.',
  'May your curiosity take you somewhere wonderful.',
  'May you find solutions where you once saw problems.',
  'May you have more moments of genuine excitement.',
  'May your home be filled with comfort and laughter.',
  'May you learn to celebrate progress, not just perfection.',
  'May you always have someone to talk to on difficult days.',
  'May you find opportunities that match your potential.',
  'May your courage be greater than your doubts.',
  'May you make time for spontaneous adventures.',
  'May you feel appreciated for who you truly are.',
  'May your goals feel challenging but achievable.',
  'May you grow without losing the things that make you special.',
  'May you forgive yourself for the things you are still learning.',
  'May you have many reasons to say, “I am glad I did that.”',
  'May your kindness never be mistaken for weakness.',
  'May you find calm even when life gets noisy.',
  'May you enjoy the journey instead of waiting only for the destination.',
  'May you have the wisdom to know what deserves your energy.',
  'May you welcome change with an open mind.',
  'May your favourite people stay close to your heart.',
  'May you have more sunsets worth pausing for.',
  'May you find motivation on days when inspiration is absent.',
  'May your talents get room to grow.',
  'May you experience the joy of achieving a long-held goal.',
  'May you be brave enough to speak your truth.',
  'May your days include more smiles than worries.',
  'May you build habits that support the life you want.',
  'May you find unexpected reasons to feel grateful.',
  'May you always make space for fun.',
  'May your patience bring you closer to what matters.',
  'May you feel safe being completely yourself.',
  'May you turn mistakes into lessons without being hard on yourself.',
  'May your future be full of exciting possibilities.',
  'May you find the right words when you need them.',
  'May you have the strength to protect your peace.',
  'May you create something you are truly proud of.',
  'May you have more meaningful conversations.',
  'May you notice how far you have already come.',
  'May you find happiness that does not depend on perfect circumstances.',
  'May you receive opportunities that challenge and inspire you.',
  'May you always have a reason to keep learning.',
  'May your generosity be met with genuine gratitude.',
  'May you feel hopeful about what lies ahead.',
  'May you make beautiful memories with the people you love.',
  'May you become comfortable with taking your own time.',
  'May you find strength in moments you once thought would break you.',
  'May you have more days that end with a peaceful smile.',
  'May your goals evolve as you discover more about yourself.',
  'May you never forget how capable you are.',
  'May you find joy in both big milestones and tiny wins.',
  'May you be surrounded by honesty, respect, and warmth.',
  'May you have the courage to begin again whenever needed.',
  'May you make 2027 a year of meaningful growth.',
  'May your heart stay curious and your spirit stay bright.',
  'May you be kinder to yourself every single day.',
  'May the right things find you at the right time.',
  'May you look back on this year with gratitude.',
  'May 2027 bring you more than you dared to hope for.',
  'May you always remember that you deserve happiness.',
  'May this year be a beautiful chapter in your story.',
  'May you keep shining in your own wonderful way, Sahana.'
];

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3800);
}

function makeFloat(symbol, className = '') {
  const item = document.createElement('span');
  item.textContent = symbol;
  item.className = className;
  item.style.left = `${Math.random() * 100}vw`;
  item.style.fontSize = `${16 + Math.random() * 24}px`;
  item.style.animationDuration = `${5 + Math.random() * 7}s`;
  item.style.color = ['#ffd166', '#f9a8d4', '#c4b5fd', '#ffffff'][Math.floor(Math.random() * 4)];
  layer.appendChild(item);
  setTimeout(() => item.remove(), 14000);
}

setInterval(() => makeFloat(['✦', '✧', '✨', '★'][Math.floor(Math.random() * 4)]), 1150);
setInterval(() => makeFloat('♥', 'butterfly'), 7200);
setInterval(() => makeFloat('✨', 'rose'), 6200);
setInterval(() => makeFloat('✦', 'shooting'), 6500);

const textTarget = $('.typewriter');
const text = textTarget.dataset.text;
let i = 0;
(function type() {
  textTarget.textContent = text.slice(0, i++);
  if (i <= text.length) setTimeout(type, 48);
})();

$('#themeToggle').addEventListener('click', () => {
  document.body.classList.toggle('dark');
  $('#themeToggle').textContent = document.body.classList.contains('dark') ? '☀' : '☾';
});

let audioContext;
$('#musicToggle').addEventListener('click', async () => {
  const AudioEngine = window.AudioContext || window.webkitAudioContext;
  if (!AudioEngine) {
    showToast('Your browser does not support the celebration melody.');
    return;
  }
  audioContext = audioContext || new AudioEngine();
  if (audioContext.state === 'suspended') await audioContext.resume();
  // A short, original sequence of gentle celebratory notes.
  [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
    const osc = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const start = audioContext.currentTime + index * 0.22;
    osc.type = 'sine';
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(0.055, start + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.42);
    osc.connect(gain).connect(audioContext.destination);
    osc.start(start);
    osc.stop(start + 0.45);
  });
  showToast('A little New Year melody for Sahana 🎵');
});

$('#firstSurprise').addEventListener('click', () => {
  $('#surpriseBox').classList.toggle('show');
  burst(innerWidth / 2, innerHeight / 2, 40);
});

document.querySelectorAll('.reveal-card').forEach((card) => {
  card.dataset.title = card.textContent.trim();
  card.addEventListener('click', () => {
    card.classList.toggle('open');
    card.innerHTML = card.classList.contains('open')
      ? `<p>${card.dataset.message}</p>`
      : `<span>${card.dataset.title}</span>`;
  });
});

document.querySelectorAll('.envelope').forEach((button) => {
  button.addEventListener('click', () => {
    $('#noteReveal').textContent = button.dataset.note;
  });
});
$('.voice-note').addEventListener('click', () => {
  showToast('A little reminder: I hope 2027 treats you beautifully, Sahana. ❤️');
});

const grid = $('#reasonsGrid');
reasons.forEach((wish, index) => {
  const card = document.createElement('button');
  card.className = 'reason-card';
  card.innerHTML = `<strong>Wish ${index + 1}</strong><p>Tap to reveal</p>`;
  card.addEventListener('click', () => {
    card.classList.add('open');
    card.innerHTML = `<strong>Wish number ${index + 1}</strong><p>${wish}</p>`;
  });
  grid.appendChild(card);
});

document.querySelectorAll('.leaf').forEach((leaf) => {
  leaf.addEventListener('click', () => {
    $('#wishReveal').textContent = leaf.dataset.wish;
    const rect = leaf.getBoundingClientRect();
    burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16);
  });
});

$('#secretButton').addEventListener('click', () => {
  $('#secretText').classList.add('show');
  rainHearts();
});
$('#confettiButton').addEventListener('click', () => {
  burst(innerWidth / 2, innerHeight * 0.35, 120);
  showToast('Welcome, 2027! Make it a beautiful one, Sahana! 🎆');
});

document.addEventListener('dblclick', () => {
  showToast('A little secret: this entire universe was made to wish Sahana a beautiful 2027. ✨');
});

let pageHidden = document.hidden;
document.addEventListener('visibilitychange', () => { pageHidden = document.hidden; });

const canvas = $('#fireworks');
const ctx = canvas.getContext('2d');
let particles = [];

function resize() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = innerWidth * ratio;
  canvas.height = innerHeight * ratio;
  canvas.style.width = `${innerWidth}px`;
  canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}
resize();
addEventListener('resize', resize);

function burst(x, y, count) {
  for (let n = 0; n < count; n++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 1.5 + Math.random() * 5.5;
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 65 + Math.random() * 25,
      color: ['#ffd166', '#f9a8d4', '#c4b5fd', '#ffffff'][Math.floor(Math.random() * 4)]
    });
  }
}

function draw() {
  if (pageHidden) { requestAnimationFrame(draw); return; }
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter((p) => p.life-- > 0);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.vx *= 0.99;
    ctx.globalAlpha = Math.max(0, p.life / 90);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(draw);
}
draw();

function rainHearts() {
  for (let n = 0; n < 36; n++) {
    setTimeout(() => makeFloat(['❤️', '✨', '🎉'][n % 3]), n * 90);
  }
}

// Small celebratory bursts keep the sky lively without overwhelming the page.
setInterval(() => {
  if (Math.random() > 0.45) {
    burst(Math.random() * innerWidth, 80 + Math.random() * innerHeight * 0.45, 18);
  }
}, 4200);

// Cinematic entrance and scroll reveals. The page remains fully functional if GSAP cannot load.
window.addEventListener('load', () => {
  if (!window.gsap) return;
  if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  gsap.from('.topbar', { y: -28, opacity: 0, duration: 1, ease: 'power3.out' });
  gsap.from('.hero-copy > *', { y: 24, opacity: 0, duration: 1, stagger: 0.11, ease: 'power3.out', delay: 0.15 });
  gsap.from('.hero-orbit', { scale: 0.75, opacity: 0, duration: 1.8, ease: 'power2.out', delay: 0.2 });
  if (window.ScrollTrigger) {
    gsap.utils.toArray('main .page, .finale').forEach((section) => {
      gsap.from(section.querySelectorAll('.eyebrow, h2, .section-intro, .reveal-card, .polaroid, .timeline div, .letter, .tree, .secret-star'), {
        y: 35, opacity: 0, duration: 0.85, stagger: 0.08, ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 78%', once: true }
      });
    });
  }
});

// Launch a few elegant sky bursts at varied heights, while keeping the canvas lightweight.
setTimeout(() => {
  burst(innerWidth * 0.18, innerHeight * 0.24, 46);
  burst(innerWidth * 0.82, innerHeight * 0.2, 46);
}, 900);


