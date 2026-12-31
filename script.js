const $ = (selector) => document.querySelector(selector);
const layer = $('#floatingLayer');
const toast = $('#toast');

const reasons = [
  'You don\'t have i phone, bike, car, house 😂',
  'Gn raaaaaaaaaaaaaaaa Husharu ❤️🫂 Take Care buddy🧿',
  'Where you went my jaan',
  'Ok dr 🫂 gn',
  'Be my Killer, I will be your Faltus',
  'One Loyal Friend is Enough🫂🧿',
  'Even if I don\'t have anyone I still have you',
  'You are my Paradise🎇',
  'We two hearts indulged one into one 💕',
  'Ne amma, nuvvantey chala picchi prema, endhuko teylidhu',
  'Someone who will never avoid me for someone else..!!',
  'I bless you with lot of love and happiness 😇',
  'Happy you got loyal ones',
  'She is the only person who is inside very very private🥰💓',
  'you fatty pig came into my like a magic, became so love of my life',
  'we are in deep love, we think about eachother',
  'Honestly, you still miss me everyday🫳',
  'ey punyam cheysavo, nuv na sneham pondhyavu',
  'Trend marina, friend maradu',
  'You matter a lot to me',
  'Take care lovely, ofcourse i take care of you until my last breadth',
  'you just have one, one awesome cool,meet loving best friend, it\'s only me',
  'if i can cry for you, you can die for me ha',
  'My favourite Love story is our friendship!',
  'You are my Chinnari',
  'Friendship is really beautiful when you find the right person',
  'Raasi petti unte Daachi petti Mari esthadu anta Shivaya',
  'naa snehithudu, naa thoda puttinavadu, naa dhalapathi',
  'Enni janmaletthina netho undalani chinna korika, untanani aasha',
  'Most beautiful thing you have ever done for me is choosing me',
  'In the Era of changing priorites, you have constant bestfriend',
  'In this generation where cheawting is a flex, i will show you what loyalty looks like',
  'That one friend who holds your hand like everything',
  'Natho friendship chesina roje ni janma dhanyam aipoyindhi',
  'you is the best person i met in banglore',
  'That one friend never fake to me',
  'Ramuduki lakshmanudu elago, dhoni ki sureshraina elago, naku ee pilla alaga',
  'No one can replace, that one person',
  'how can you Ever forget me, who gave you such beautiful memories.?',
  'iam the most wonderful person you met in your life',
  'people come and go but real one stay forever',
  'bestestesttest friend',
  'you are really lucky bcz you have a diamond like best friend in your life',
  'love you my beloved one ❤️💋, you are my everything',
  'i be with you all times, make you more happy'
  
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

const music = document.getElementById('backgroundMusic');
const musicButton = document.getElementById('musicToggle');

music.volume = 0.35;

window.addEventListener('load', async () => {
    try {
        await music.play();
        musicButton.innerHTML = '<span></span> Music On';
    } catch (error) {
        musicButton.innerHTML = '♫ Play Music';
    }
});

musicButton.addEventListener('click', async () => {
    if (music.paused) {
        try {
            await music.play();
            musicButton.innerHTML = '<span></span> Music On';
        } catch (error) {
            showToast('Unable to play music. Please try again.');
        }
    } else {
        music.pause();
        musicButton.innerHTML = '♫ Play Music';
    }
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

reasons.forEach((words, index) => {
  const card = document.createElement('button');
  card.className = 'reason-card';

  card.innerHTML = `<strong>Wish ${index + 1}</strong><p>Tap to reveal</p>`;

  card.addEventListener('click', () => {
    card.classList.add('open');

    card.innerHTML = `
      <strong>Wish number ${index + 1}</strong>
      <p>${words}</p>
    `;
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


