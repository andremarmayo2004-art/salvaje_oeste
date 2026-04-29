// ============================================================
//  EL SALVAJE OESTE — script.js
// ============================================================

/* ---------- LOADER ---------- */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
    setTimeout(() => loader.style.display = 'none', 800);
    initHeroAnime();
  }, 2800);
});

/* ---------- HERO ANIME.JS ---------- */
function initHeroAnime() {
  anime.timeline({ easing: 'easeOutExpo' })
    .add({ targets: '.hero-eyebrow', opacity: [0,1], translateY: [20,0], duration: 800 })
    .add({ targets: '.hero-title',   opacity: [0,1], translateY: [30,0], duration: 1000 }, '-=400')
    .add({ targets: '.hero-subtitle',opacity: [0,1], translateY: [20,0], duration: 800 }, '-=500')
    .add({ targets: '.hero-scroll',  opacity: [0,1], duration: 600 }, '-=200');
}

/* ---------- PARTICLES ---------- */
(function initParticles() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resize() {
    canvas.width  = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  for (let i = 0; i < 80; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: -Math.random() * 0.5 - 0.1,
      opacity: Math.random() * 0.6 + 0.1
    });
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(201,168,76,${p.opacity})`;
      ctx.fill();
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
    });
    requestAnimationFrame(draw);
  }
  draw();
})();

/* ---------- SCROLL REVEAL ---------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      // Stagger children if has data-stagger
      if (e.target.dataset.stagger) {
        const kids = e.target.querySelectorAll(e.target.dataset.stagger);
        kids.forEach((k, i) => {
          k.style.transitionDelay = `${i * 0.12}s`;
          k.classList.add('reveal');
          setTimeout(() => k.classList.add('visible'), i * 120);
        });
      }
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));

/* ---------- MAPA INTERACTIVO ---------- */
const regionData = {
  texas:      { name: 'TEXAS', desc: 'La Estrella Solitaria. Tierra de rancheros y vaqueros legendarios. El Álamo, símbolo de libertad, se alzó aquí. Sus vastas praderas albergaron los más grandes ranchos de ganado de América.' },
  newmexico:  { name: 'NUEVO MÉXICO', desc: 'Territorio de adobe y desierto. Los bandoleros como Billy the Kid cabalgaron por sus polvorientos caminos. Las tribus Navajo y Apache defendieron estas tierras con fiereza.' },
  arizona:    { name: 'ARIZONA', desc: 'El Gran Cañón y Monument Valley, paisajes eternos. En Tombstone resonaron los disparos del OK Corral. Tierra de apache Gerónimo y leyendas inmortales.' },
  colorado:   { name: 'COLORADO', desc: 'Las Montañas Rocosas ocultaban minas de plata y oro. Ciudades como Leadville y Denver nacieron de la fiebre del oro, atrayendo a buscadores de fortuna de todo el mundo.' },
  wyoming:    { name: 'WYOMING', desc: 'Pradera sin fin y géiseres humeantes. El Parque Yellowstone, primer parque nacional, nació aquí en 1872. Los cowboys del Pony Express cruzaban estas llanuras a galope.' },
  montana:    { name: 'MONTANA', desc: 'Big Sky Country. Las Grandes Llanuras del Norte donde Toro Sentado y los sioux defendieron su hogar en Little Bighorn. Tierra de búfalos y cielos infinitos.' },
  kansas:     { name: 'KANSAS', desc: 'El corazón de la ruta del ganado. Dodge City, Abilene y Wichita fueron los centros del comercio ganadero. Wyatt Earp mantuvo el orden en sus bravías calles.' },
  indianterr: { name: 'TERRITORIO INDIO', desc: 'Reservas forzadas donde las Cinco Tribus Civilizadas fueron reasentadas. Una tierra de resistencia y supervivencia cultural ante la expansión implacable del hombre blanco.' },
  california: { name: 'CALIFORNIA', desc: 'El dorado sueño americano. La fiebre del oro de 1848 trajo miles de aventureros. San Francisco creció de pueblo a metrópolis en años. El fin del Camino del Oeste.' },
  nevada:     { name: 'NEVADA', desc: 'El Comstock Lode, la mayor mina de plata de la historia. Virginia City se convirtió en la ciudad más rica del Oeste. Mark Twain vivió y escribió aquí sus primeras historias.' },
};

function selectRegion(id) {
  document.querySelectorAll('.region').forEach(r => r.classList.remove('active'));
  const el = document.getElementById('r-' + id);
  if (el) el.classList.add('active');
  const data = regionData[id];
  if (data) {
    const info = document.getElementById('mapa-info');
    info.innerHTML = `<h3>${data.name}</h3><p>${data.desc}</p>`;
    anime({ targets: '#mapa-info', opacity: [0, 1], translateY: [10, 0], duration: 400, easing: 'easeOutQuad' });
  }
}

/* ---------- NAV SCROLL ---------- */
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  if (window.scrollY > 80) {
    nav.style.background = 'rgba(10,7,4,0.97)';
    nav.style.borderBottom = '1px solid rgba(201,168,76,0.3)';
  } else {
    nav.style.background = 'linear-gradient(to bottom, rgba(10,7,4,0.95), transparent)';
    nav.style.borderBottom = '1px solid rgba(201,168,76,0.1)';
  }
});

/* ---------- PARALLAX SUAVE ---------- */
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) heroBg.style.transform = `scale(1.15) translateY(${y * 0.3}px)`;
});

/* ---------- ANIME FAUNA CARDS ---------- */
const faunaObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      anime({
        targets: '.fauna-card',
        opacity: [0, 1],
        translateY: [40, 0],
        delay: anime.stagger(100),
        duration: 700,
        easing: 'easeOutBack'
      });
      faunaObs.disconnect();
    }
  });
}, { threshold: 0.2 });
const faunaSection = document.getElementById('fauna');
if (faunaSection) faunaObs.observe(faunaSection);

/* ---------- STAT COUNTER ---------- */
const statObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const target = parseInt(el.dataset.target);
        anime({ targets: el, innerHTML: [0, target], round: 1, duration: 2000, easing: 'easeOutExpo',
          update: function(anim) { el.innerHTML = Math.round(anim.animations[0].currentValue).toLocaleString() + (el.dataset.suffix||''); }
        });
      });
      statObs.disconnect();
    }
  });
}, { threshold: 0.5 });
const histSection = document.getElementById('historia');
if (histSection) statObs.observe(histSection);
