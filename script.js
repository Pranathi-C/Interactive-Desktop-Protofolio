// Content data: customize these to match your interests and careers
const deskData = {
  photography: {
    title: "Photography",
    body: "I like to take photos to capture memories I can look back at and feel nostalgic. This is kind of the main reason why I like photography. I also like capturing things I see beutiful with my eye.",
  },
  coding: {
    title: "Coding",
    body: "To be honest, I havn't really learned anything about coding as this is my first project. In the future, I want to learna little more coding so I can learn to make webs and apps.",
  },
  music: {
    title: "Music",
    body: "For me music is my soul. It helps me escape from the outside world and sometimes lock in. I listen to music in school and at home while cleaing because it helps me concentrate when there is a noise in the background.",
  },
  reading: {
    title: "Reading",
    body: "I've been reading since a long time but I've recently started to read books from Ann Liang and books like the Shatter Me series or AGGGTM. I am open for some recs. ;)",
  },
  travel: {
    title: "Travel",
    body: "I loved to travel from when I was little just like my dad because I wanted to explore the wonders of the world and it's buetiful nature or buildings. ",
  },
  "hot chocolate": {
    title: "Hot Chocolate",
    body: "I love hot chocolate so much I can drink it no matter the weather. It gives me a warm feeling and helps me calm down and concentrated. It also gives me energy.",
  },
  career: {
    title: "Career",
    body: "I don't really have an idea on where I going to end up since I'm only in 8th grade but I believe that All Roads Lead To Rome, so I believe that I will end up at the right place at the right time. ",
  },
};

// Info panel behavior
const panel = document.getElementById("info-panel");
const titleEl = document.getElementById("info-title");
const bodyEl = document.getElementById("info-body");
const closeBtn = panel?.querySelector(".close");

function openPanel(key) {
  const k = String(key || '').toLowerCase().trim();
  const map = { 'hot chocolate': 'hot chocolate', hot_chocolate: 'hot chocolate', hotchocolate: 'hot chocolate', coffee: 'hot chocolate' };
  const finalKey = deskData[k] ? k : (map[k] || k);
  const item = deskData[finalKey];
  if (!item) return;
  titleEl.textContent = item.title;
  bodyEl.textContent = item.body;
  panel.hidden = false;
  panel.classList.add("open");
}

function closePanel() {
  panel.classList.remove("open");
  // delay hiding to allow transition to run
  setTimeout(() => (panel.hidden = true), 180);
}

closeBtn?.addEventListener("click", closePanel);
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePanel();
});

// Hook up desk item interactions
for (const btn of document.querySelectorAll(".desk-item")) {
  btn.addEventListener("click", () => openPanel(btn.dataset.key));
  btn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openPanel(btn.dataset.key);
    }
  });
}

// IntersectionObserver for scroll reveals
const io = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    }
  },
  { threshold: 0.12 }
);

for (const el of document.querySelectorAll(".reveal")) io.observe(el);

// Randomized non-overlapping layout for desk items (messy but tidy)
function intersects(a, b) {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}
function expand(r, pad) { return { x: r.x - pad, y: r.y - pad, w: r.w + pad * 2, h: r.h + pad * 2 }; }
function rand(min, max) { return Math.random() * (max - min) + min; }

// Normalize a key to our data keys
function normalizeKey(key) {
  const k = String(key || '').toLowerCase().trim();
  const map = { 'hot chocolate': 'hot chocolate', hot_chocolate: 'hot chocolate', hotchocolate: 'hot chocolate', coffee: 'hot chocolate' };
  return deskData[k] ? k : (map[k] || k);
}

// Named zones (percent-based inside the desk bounds)
// These are tightened to keep items in clear, non-overlapping bands
// roughly aligned to the desk mat area.
const zoneBoxes = {
  // row 1 (top)
  'top-left':         { x1: 0.20, y1: 0.24, x2: 0.34, y2: 0.40 },  // reading
  'top-center-right': { x1: 0.52, y1: 0.26, x2: 0.68, y2: 0.42 },  // travel
  'top-right':        { x1: 0.70, y1: 0.24, x2: 0.84, y2: 0.40 },  // career

  // row 2 (middle)
  'center-left':      { x1: 0.30, y1: 0.42, x2: 0.44, y2: 0.58 },  // music
  'center':           { x1: 0.42, y1: 0.52, x2: 0.56, y2: 0.68 },  // coding

  // row 3 (bottom)
  'bottom-left':      { x1: 0.20, y1: 0.62, x2: 0.34, y2: 0.80 },  // photography
  'right-bottom':     { x1: 0.66, y1: 0.62, x2: 0.82, y2: 0.80 },  // hot chocolate

  // keep some generic zones in case we add items later
  'left':             { x1: 0.08, y1: 0.50, x2: 0.22, y2: 0.78 },
  'center-right':     { x1: 0.58, y1: 0.48, x2: 0.72, y2: 0.74 },
  'right':            { x1: 0.76, y1: 0.50, x2: 0.92, y2: 0.78 },
};

// Map items to zones
const itemZones = {
  'photography': 'bottom-left',
  'coding': 'center',
  'music': 'center-left',
  'reading': 'top-left',
  'travel': 'top-center-right',
  'hot chocolate': 'right-bottom',
  'career': 'top-right',
};

function layoutDeskItems() {
  const desk = document.querySelector('.desk');
  if (!desk) return;

  const deskW = desk.clientWidth;
  const deskH = desk.clientHeight;
  if (!deskW || !deskH) return;

  // per-item scale to feel like a desk, but slightly smaller overall
  const itemScales = {
    'hot chocolate': 1.0,
    'reading': 0.98,
    'photography': 0.96,
    'career': 0.96,
    'coding': 0.94,
    'music': 0.94,
    'travel': 0.92,
  };

  const pad = 24; // inner padding from the desk edge
  const bounds = { x: pad, y: pad, w: deskW - pad * 2, h: deskH - pad * 2 };

  const items = Array.from(document.querySelectorAll('.desk-item'));

  for (const btn of items) {
    const key = normalizeKey(btn.dataset.key);
    const zoneName = itemZones[key] || 'center';
    const zb = zoneBoxes[zoneName] || zoneBoxes['center'];

    // keep key items straight so the layout feels tidy
    if (key === 'coding' || key === 'music' || key === 'reading') {
      btn.style.setProperty('--rot', '0deg');
    } else {
      btn.style.setProperty('--rot', `${rand(-1.5, 1.5).toFixed(1)}deg`);
    }

    const baseScale = itemScales[key] || 0.94;
    btn.style.setProperty('--base-scale', String(baseScale));

    // use scaled width/height for placement
    const baseW = btn.offsetWidth || 0;
    const baseH = btn.offsetHeight || 0;
    const w = baseW * baseScale;
    const h = baseH * baseScale;

    // place each item at the visual center of its zone
    const cx = bounds.x + ((zb.x1 + zb.x2) / 2) * bounds.w;
    const cy = bounds.y + ((zb.y1 + zb.y2) / 2) * bounds.h;

    let x = Math.round(cx - w / 2);
    let y = Math.round(cy - h / 2);

    // clamp to stay fully inside the desk bounds
    x = Math.max(bounds.x, Math.min(x, bounds.x + bounds.w - w));
    y = Math.max(bounds.y, Math.min(y, bounds.y + bounds.h - h));

    btn.style.left = `${(x / deskW) * 100}%`;
    btn.style.top = `${(y / deskH) * 100}%`;
  }
}

// We now rely on fixed positions in the HTML/CSS for desk items.
// Only decorative images are adjusted on load.
window.addEventListener('load', () => {
  applyDecorImageLayout();
});

function applyDecorImageLayout() {
  const decor = document.querySelector('.desk .decor');
  if (!decor) return;
  const imgs = Array.from(decor.querySelectorAll('img'));
  if (!imgs.length) return;

  // Assign base class and clear inline size if any
  for (const img of imgs) {
    img.classList.add('photo-decor');
    img.style.width = '';
    img.style.height = '';
    img.style.transform = '';
    img.style.opacity = '';
    img.style.left = '';
    img.style.right = '';
    img.style.top = '';
    img.style.bottom = '';
  }

  // Explicit mapping by class or data attribute takes precedence
  const leftPlant = decor.querySelector('img.plant-left, img[data-decor="plant-left"]');
  const rightPlant = decor.querySelector('img.plant-right, img[data-decor="plant-right"]');
  const pencilImg = decor.querySelector('img.pencil-img, img[data-decor="pencil"]');

  if (leftPlant) {
    const el = leftPlant;
    el.classList.add('photo-decor');
    el.style.left = '2.5%';
    el.style.top = '4%';
    // slightly smaller so it doesn\'t crowd the desk items
    el.style.width = 'clamp(90px, 10vw, 170px)';
    el.style.transform = 'rotate(-2deg)';
    el.style.opacity = '0.98';
  }
  if (rightPlant) {
    const el = rightPlant;
    el.classList.add('photo-decor');
    el.style.right = '3%';
    el.style.bottom = '6%';
    el.style.width = 'clamp(110px, 12vw, 190px)';
    el.style.transform = 'rotate(2deg)';
    el.style.opacity = '0.98';
  }
  if (pencilImg) {
    const el = pencilImg;
    el.classList.add('photo-decor');
    el.style.left = '12%';
    el.style.top = '16%';
    // reduce size so it feels like a desk accent instead of dominating
    el.style.width = 'clamp(160px, 14vw, 260px)';
    el.style.transform = 'rotate(-12deg)';
    el.style.opacity = '0.96';
  }

  // Heuristic grouping by filename for any remaining images
  const remaining = imgs.filter(i => i !== leftPlant && i !== rightPlant && i !== pencilImg);
  const plants = remaining.filter(i => /plant/i.test(i.src));
  const pencils = remaining.filter(i => /pencil/i.test(i.src));

  // Place up to two plants: top-left and bottom-right
  if (!leftPlant && plants[0]) {
    const el = plants.shift();
    el.style.left = '3%';
    el.style.top = '4%';
    el.style.width = 'clamp(110px, 13vw, 210px)';
    el.style.transform = 'rotate(-2deg)';
    el.style.opacity = '0.96';
  }
  if (!rightPlant && plants[0]) {
    const el = plants.shift();
    el.style.right = '4%';
    el.style.bottom = '6%';
    el.style.width = 'clamp(130px, 15vw, 240px)';
    el.style.transform = 'rotate(2deg)';
    el.style.opacity = '0.96';
  }

  // Additional plants (if any): place along edges to fill gaps
  for (let i = 0; i < plants.length; i++) {
    const el = plants[i];
    const pos = i % 3;
    if (pos === 0) { el.style.left = '8%'; el.style.bottom = '8%'; }
    else if (pos === 1) { el.style.right = '8%'; el.style.top = '8%'; }
    else { el.style.left = '48%'; el.style.top = '10%'; }
    el.style.width = 'clamp(90px, 12vw, 180px)';
    el.style.transform = `rotate(${(Math.random()*4-2).toFixed(1)}deg)`;
    el.style.opacity = '0.94';
  }

  // Pencil placement near top-left-ish
  if (!pencilImg && pencils[0]) {
    const el = pencils[0];
    el.style.left = '10%';
    el.style.top = '16%';
    el.style.width = 'clamp(180px, 18vw, 320px)';
    el.style.transform = 'rotate(-12deg)';
    el.style.opacity = '0.95';
  }
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());
