/* =========================================================
   EDIT YOUR WEDDING DETAILS HERE
   Everything on the page is filled in from this object.
   ========================================================= */
const CONFIG = {
  title: "Mr & Mrs Sam",
  brideName: "Olu-Daudu Ifuemi Victory",
  groomName: "Samuel Ojochogwu Sunday",
  brideShort: "Ifuemi",
  groomShort: "Samuel",
  brideFamily: "Mr. & Mrs. Olu-Daudu",
  groomFamily: "Mr. & Mrs. Sunday",

  // Wedding date & time (local time, 24h format)
  date: "2027-03-13T14:00:00",
  timeLabel: "2:00 PM",

  hashtag: "#MrAndMrsSam",

  brideStory:
    "From our very first conversation, it felt like I had known him all my life. He is kind, patient and the funniest person I know — the one who turns ordinary days into the best memories. Saying yes to him was the easiest decision I have ever made.",
  groomStory:
    "I knew she was the one the moment she laughed at one of my terrible jokes. She brings light, grace and so much love into every room she walks into. I can't wait to spend forever building a home and a life with her.",

  programme: [
    ["1:30 PM", "Guest arrival"],
    ["2:00 PM", "Opening prayer"],
    ["2:15 PM", "Wedding ceremony"],
    ["3:30 PM", "Closing prayer & blessings"],
    ["4:00 PM", "Photographs with the couple"],
  ],

  venues: [
    {
      label: "Wedding Ceremony",
      name: "Venue Name",
      address: "Venue address, City, State",
      when: "From 2:00 PM",
      mapQuery: "Venue Name, City",
    },
  ],

  bank: [
    ["Account Name", "Account Name Here"],
    ["Bank Name", "Bank Name Here"],
    ["Account Number", "0000000000"],
  ],

  // WhatsApp numbers in international format, digits only (e.g. 2348012345678)
  rsvp: [
    { name: "RSVP Contact 1", phone: "2340000000000" },
    { name: "RSVP Contact 2", phone: "2340000000000" },
  ],

  gallery: [
    "/images/hero.jpg",
    "/images/trad-burgundy.jpg",
    "/images/lace.jpg",
    "/images/satin-red.jpg",
    "/images/trad-plum.jpg",
    "/images/studio-white.jpg",
    "/images/trad-lilac.jpg",
    "/images/laugh.jpg",
  ],

  // Optional background music: put an mp3 in /music and set e.g. "/music/song.mp3"
  music: "",
};

/* ========================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const weddingDate = new Date(CONFIG.date);

const derived = {
  dateLong: weddingDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  dateShort: weddingDate.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }),
  time: CONFIG.timeLabel,
};
$$("[data-bind]").forEach((el) => {
  const key = el.dataset.bind;
  el.textContent = CONFIG[key] ?? derived[key] ?? "";
});

/* ---------- Opener: curtains part ---------- */
const opener = $("#opener");
const musicBtn = $("#musicBtn");
const audio = $("#bgMusic");
document.body.classList.add("locked");

function setPlaying(on) {
  musicBtn.classList.toggle("playing", on);
  $(".music-label", musicBtn).textContent = on ? "Pause" : "Tap to play";
}
if (CONFIG.music) {
  audio.src = CONFIG.music;
  musicBtn.hidden = false;
  musicBtn.addEventListener("click", () => {
    if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => {});
    else { audio.pause(); setPlaying(false); }
  });
}
$("#openInvite").addEventListener("click", () => {
  opener.classList.add("open");
  document.body.classList.remove("locked");
  document.body.classList.add("opened");
  burstPetals(40);
  if (CONFIG.music) audio.play().then(() => setPlaying(true)).catch(() => {});
  setTimeout(() => opener.classList.add("gone"), 1700);
});

/* ---------- Ribbons ---------- */
const ribbonBits = [CONFIG.brideShort, "♥", CONFIG.groomShort, "•", derived.dateShort, "•", CONFIG.hashtag, "•"];
$$("[data-ribbon]").forEach((el) => {
  el.innerHTML = Array(6).fill(ribbonBits).flat().map((t) => `<span>${escapeHtml(t)}</span>`).join("");
});

/* ---------- Calendar ---------- */
(function buildCalendar() {
  const y = weddingDate.getFullYear(), m = weddingDate.getMonth();
  $("#calTitle").textContent = weddingDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const grid = $("#calGrid");
  let html = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => `<div class="dow">${d}</div>`).join("");
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  html += "<div></div>".repeat(first);
  for (let d = 1; d <= days; d++) {
    const cls = d === weddingDate.getDate() ? "day wedding" : "day";
    html += `<div class="${cls}" style="--i:${d}">${d}</div>`;
  }
  grid.innerHTML = html;
})();

/* ---------- Countdown with flip ---------- */
const pad = (n) => String(n).padStart(2, "0");
const cdEls = { d: $("#cdD"), h: $("#cdH"), m: $("#cdM"), s: $("#cdS") };
function setDigit(el, v) {
  if (el.textContent === v) return;
  el.textContent = v;
  el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip");
}
function tick() {
  let diff = Math.max(0, weddingDate - Date.now());
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5); diff -= h * 36e5;
  const mi = Math.floor(diff / 6e4); diff -= mi * 6e4;
  setDigit(cdEls.d, pad(d)); setDigit(cdEls.h, pad(h)); setDigit(cdEls.m, pad(mi)); setDigit(cdEls.s, pad(Math.floor(diff / 1e3)));
  if (weddingDate - Date.now() <= 0) $("#cdNote").textContent = "We said I do! ♥";
}
tick();
setInterval(tick, 1000);

/* ---------- Stories ---------- */
$$("[data-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.toggle);
    const open = el.classList.toggle("open");
    btn.textContent = open ? "Hide Story" : "View Story";
    btn.setAttribute("aria-expanded", open);
  });
});

/* ---------- Puzzle ---------- */
const puzzleEl = $("#puzzle");
let order = [], selected = null, solvedOnce = false;
function shuffle() {
  order = [...Array(9).keys()];
  do {
    for (let i = 8; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  } while (order.every((v, i) => v === i));
  selected = null;
  puzzleEl.classList.remove("solved");
  $("#pzDone").hidden = true;
  $("#pzHint").hidden = false;
  renderPuzzle();
}
function renderPuzzle(swapped = []) {
  puzzleEl.innerHTML = "";
  order.forEach((piece, pos) => {
    const b = document.createElement("button");
    b.className = "piece" + (selected === pos ? " selected" : "") + (swapped.includes(pos) ? " swapped" : "");
    b.setAttribute("aria-label", `Puzzle piece ${pos + 1}`);
    b.style.backgroundPosition = `${(piece % 3) * 50}% ${Math.floor(piece / 3) * 50}%`;
    b.addEventListener("click", () => pick(pos));
    puzzleEl.appendChild(b);
  });
  const correct = order.filter((v, i) => v === i).length;
  $("#pzCount").textContent = `${correct} of 9 pieces correct`;
  $("#pzBar").style.width = `${(correct / 9) * 100}%`;
  if (correct === 9) {
    puzzleEl.classList.add("solved");
    $("#pzDone").hidden = false;
    $("#pzHint").hidden = true;
    burstPetals(60, puzzleEl.getBoundingClientRect());
  }
}
function pick(pos) {
  if (puzzleEl.classList.contains("solved")) return;
  if (selected === null) { selected = pos; renderPuzzle(); }
  else if (selected === pos) { selected = null; renderPuzzle(); }
  else {
    const a = selected;
    [order[a], order[pos]] = [order[pos], order[a]];
    selected = null;
    renderPuzzle([a, pos]);
  }
}
$("#pzShuffle").addEventListener("click", shuffle);
shuffle();

/* ---------- Gallery (auto-scrolling, duplicated for a seamless loop) ---------- */
const galleryHTML = CONFIG.gallery.map((src, i) =>
  `<figure><img src="${src}" alt="Photo of Ifuemi and Samuel ${i + 1}" loading="lazy" /></figure>`).join("");
$("#galleryTrack").innerHTML = galleryHTML + galleryHTML;
const gallery = $(".gallery");
gallery.addEventListener("touchstart", () => gallery.classList.add("paused"), { passive: true });
gallery.addEventListener("touchend", () => setTimeout(() => gallery.classList.remove("paused"), 1500));
gallery.addEventListener("click", (e) => {
  const img = e.target.closest("img");
  if (!img) return;
  const lb = document.createElement("div");
  lb.className = "lightbox";
  lb.innerHTML = `<img src="${img.src}" alt="${img.alt}" />`;
  lb.addEventListener("click", () => lb.remove());
  document.body.appendChild(lb);
});

/* ---------- Programme ---------- */
$("#timeline").innerHTML = CONFIG.programme
  .map(([t, e], i) => `<li style="--i:${i}"><time>${escapeHtml(t)}</time><span>${escapeHtml(e)}</span></li>`).join("");
$("#progToggle").addEventListener("click", (e) => {
  const open = $("#progWrap").classList.toggle("open");
  e.currentTarget.textContent = open ? "Hide Programme" : "View Programme";
  e.currentTarget.setAttribute("aria-expanded", open);
});
$("#progPrint").addEventListener("click", () => {
  $("#progWrap").classList.add("open");
  $("#progToggle").textContent = "Hide Programme";
  setTimeout(() => window.print(), 300);
});

/* ---------- Venues ---------- */
$("#venues").innerHTML = CONFIG.venues.map((v) => `
  <div class="venue reveal" data-anim="rise">
    <p class="kicker">${escapeHtml(v.label)}</p>
    <h3>${escapeHtml(v.name)}</h3>
    <p>${escapeHtml(v.address)}</p>
    <p class="when">${escapeHtml(v.when)}</p>
    <a class="btn btn-small" target="_blank" rel="noopener"
       href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery || v.address)}">Open Ceremony in Maps</a>
  </div>`).join("");

/* ---------- Bank ---------- */
$("#bank").innerHTML = CONFIG.bank.map(([label, value]) => `
  <div class="bank-row">
    <small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong>
    <button class="copy" data-copy="${escapeHtml(value)}" data-label="${escapeHtml(label)}">Copy</button>
  </div>`).join("");
$("#bank").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  try { await navigator.clipboard.writeText(btn.dataset.copy); } catch { /* clipboard blocked */ }
  btn.textContent = "Copied ✓";
  btn.classList.add("done");
  toast(`${btn.dataset.label} copied`);
  setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 2200);
});

/* ---------- RSVP ---------- */
const rsvpMsg = encodeURIComponent(`Hello! I'm delighted to confirm my attendance at the wedding of ${CONFIG.brideShort} & ${CONFIG.groomShort} on ${derived.dateShort}. ♥`);
$("#rsvp").innerHTML = CONFIG.rsvp.map((c) => `
  <div>
    <p class="rsvp-contact">${escapeHtml(c.name)}</p>
    <div class="rsvp-btns">
      <a class="btn btn-small" target="_blank" rel="noopener" href="https://wa.me/${c.phone}?text=${rsvpMsg}">WhatsApp RSVP</a>
    </div>
  </div>`).join("");

/* ---------- Helpers ---------- */
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2000);
}

/* ---------- Reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  });
}, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
$$(".reveal, .swoosh").forEach((el) => io.observe(el));

/* ---------- Parallax + scroll progress ---------- */
const parallaxEls = $$("[data-parallax]");
const progress = $("#scrollProgress");
let ticking = false;
function onScroll() {
  const vh = innerHeight;
  if (!reduceMotion) {
    parallaxEls.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    });
  }
  const max = document.documentElement.scrollHeight - vh;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  ticking = false;
}
addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- Falling petals ---------- */
const canvas = $("#petals");
const ctx = canvas.getContext("2d");
const petalColors = ["#f8f3ea", "#e8d6bc", "#d9c2a0", "#6b0f1f", "#8e1d30", "#4a2c22"];
let petals = [];
function resize() {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
function makePetal(x, y, burst) {
  return {
    x: x ?? Math.random() * innerWidth,
    y: y ?? -20 - Math.random() * innerHeight,
    r: 5 + Math.random() * 6,
    vy: burst ? -2 - Math.random() * 3 : 0.4 + Math.random() * 0.8,
    vx: burst ? (Math.random() - 0.5) * 5 : (Math.random() - 0.5) * 0.4,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.04,
    sway: Math.random() * Math.PI * 2,
    color: petalColors[Math.floor(Math.random() * petalColors.length)],
    burst,
  };
}
function burstPetals(n, rect) {
  if (reduceMotion) return;
  const cx = rect ? rect.left + rect.width / 2 : innerWidth / 2;
  const cy = rect ? rect.top + rect.height / 2 : innerHeight / 2;
  for (let i = 0; i < n; i++) petals.push(makePetal(cx, cy, true));
}
function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.rotate(p.rot);
  ctx.scale(1, Math.abs(Math.cos(p.rot * 1.5)) * 0.6 + 0.4);
  ctx.beginPath();
  ctx.moveTo(0, -p.r);
  ctx.bezierCurveTo(p.r, -p.r * 0.6, p.r * 0.8, p.r * 0.6, 0, p.r);
  ctx.bezierCurveTo(-p.r * 0.8, p.r * 0.6, -p.r, -p.r * 0.6, 0, -p.r);
  ctx.fillStyle = p.color;
  ctx.globalAlpha = 0.85;
  ctx.fill();
  ctx.restore();
}
function animatePetals() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  petals.forEach((p) => {
    p.sway += 0.02;
    if (p.burst) { p.vy += 0.06; p.vx *= 0.985; if (p.vy > 1.2) p.burst = false; }
    p.x += p.vx + Math.sin(p.sway) * 0.5;
    p.y += p.vy;
    p.rot += p.vr;
    drawPetal(p);
  });
  petals = petals.filter((p) => p.y < innerHeight + 30);
  while (petals.filter((p) => !p.burst).length < ambientCount) petals.push(makePetal(undefined, -20));
  requestAnimationFrame(animatePetals);
}
const ambientCount = innerWidth < 600 ? 14 : 24;
if (!reduceMotion) {
  resize();
  addEventListener("resize", resize);
  for (let i = 0; i < ambientCount; i++) petals.push(makePetal());
  animatePetals();
}
