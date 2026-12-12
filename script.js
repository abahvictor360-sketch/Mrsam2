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
    ["2:00 PM", "Traditional wedding ceremony"],
    ["3:30 PM", "Photographs with the couple"],
    ["4:00 PM", "Reception & grand entrance"],
    ["4:30 PM", "Opening prayer"],
    ["5:00 PM", "Toasts & speeches"],
    ["5:30 PM", "Cutting of the cake"],
    ["6:00 PM", "Dinner & dancing"],
  ],

  venues: [
    {
      label: "Ceremony & Reception",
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
const weddingDate = new Date(CONFIG.date);

const derived = {
  dateLong: weddingDate.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }),
  time: CONFIG.timeLabel,
};

document.querySelectorAll("[data-bind]").forEach((el) => {
  const key = el.dataset.bind;
  el.textContent = CONFIG[key] ?? derived[key] ?? "";
});

/* ---------- Opener & music ---------- */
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
  opener.classList.add("gone");
  document.body.classList.remove("locked");
  if (CONFIG.music) audio.play().then(() => setPlaying(true)).catch(() => {});
});

/* ---------- Ribbon ---------- */
const ribbonItems = [CONFIG.brideShort, "♥", CONFIG.groomShort, "•", derived.dateLong, "•", CONFIG.hashtag, "•"];
$("#ribbon").innerHTML = [...ribbonItems, ...ribbonItems, ...ribbonItems, ...ribbonItems]
  .map((t) => `<span>${escapeHtml(t)}</span>`).join("");

/* ---------- Calendar ---------- */
(function buildCalendar() {
  const y = weddingDate.getFullYear(), m = weddingDate.getMonth();
  $("#calTitle").textContent = weddingDate.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const grid = $("#calGrid");
  ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].forEach((d) => {
    grid.insertAdjacentHTML("beforeend", `<div class="dow">${d}</div>`);
  });
  const first = new Date(y, m, 1).getDay();
  const days = new Date(y, m + 1, 0).getDate();
  for (let i = 0; i < first; i++) grid.insertAdjacentHTML("beforeend", "<div></div>");
  for (let d = 1; d <= days; d++) {
    const cls = d === weddingDate.getDate() ? "day wedding" : "day";
    grid.insertAdjacentHTML("beforeend", `<div class="${cls}">${d}</div>`);
  }
})();

/* ---------- Countdown ---------- */
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  let diff = Math.max(0, weddingDate - Date.now());
  const d = Math.floor(diff / 864e5); diff -= d * 864e5;
  const h = Math.floor(diff / 36e5); diff -= h * 36e5;
  const mi = Math.floor(diff / 6e4); diff -= mi * 6e4;
  const s = Math.floor(diff / 1e3);
  $("#cdD").textContent = pad(d);
  $("#cdH").textContent = pad(h);
  $("#cdM").textContent = pad(mi);
  $("#cdS").textContent = pad(s);
  if (weddingDate - Date.now() <= 0) $("#cdNote").textContent = "We said I do! ♥";
}
tick();
setInterval(tick, 1000);

/* ---------- Stories ---------- */
document.querySelectorAll("[data-toggle]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const el = document.getElementById(btn.dataset.toggle);
    el.hidden = !el.hidden;
    btn.textContent = el.hidden ? "View Story" : "Hide Story";
  });
});

/* ---------- Puzzle ---------- */
const puzzleEl = $("#puzzle");
let order = [];
let selected = null;

function shuffle() {
  order = [...Array(9).keys()];
  do {
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
  } while (order.every((v, i) => v === i));
  selected = null;
  puzzleEl.classList.remove("solved");
  $("#pzDone").hidden = true;
  renderPuzzle();
}
function renderPuzzle() {
  puzzleEl.innerHTML = "";
  order.forEach((piece, pos) => {
    const b = document.createElement("button");
    b.className = "piece" + (selected === pos ? " selected" : "");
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
  }
}
function pick(pos) {
  if (puzzleEl.classList.contains("solved")) return;
  if (selected === null) selected = pos;
  else if (selected === pos) selected = null;
  else { [order[selected], order[pos]] = [order[pos], order[selected]]; selected = null; }
  renderPuzzle();
}
$("#pzShuffle").addEventListener("click", shuffle);
shuffle();

/* ---------- Gallery ---------- */
$("#gallery").innerHTML = CONFIG.gallery
  .map((src, i) => `<figure><img src="${src}" alt="Couple photo ${i + 1}" loading="lazy" /></figure>`).join("");
$("#gallery").addEventListener("click", (e) => {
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
  .map(([t, e]) => `<li><time>${escapeHtml(t)}</time><span>${escapeHtml(e)}</span></li>`).join("");

/* ---------- Venues ---------- */
$("#venues").innerHTML = CONFIG.venues.map((v) => `
  <div class="venue reveal">
    <p class="eyebrow">${escapeHtml(v.label)}</p>
    <h3>${escapeHtml(v.name)}</h3>
    <p>${escapeHtml(v.address)}</p>
    <p class="when">${escapeHtml(v.when)}</p>
    <a class="btn btn-ivory btn-small" target="_blank" rel="noopener"
       href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapQuery || v.address)}">Open in Maps</a>
  </div>`).join("");

/* ---------- Bank ---------- */
$("#bank").innerHTML = CONFIG.bank.map(([label, value]) => `
  <div class="bank-row">
    <div><small>${escapeHtml(label)}</small><strong>${escapeHtml(value)}</strong></div>
    <button class="copy" data-copy="${escapeHtml(value)}">Copy</button>
  </div>`).join("");
$("#bank").addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-copy]");
  if (!btn) return;
  try {
    await navigator.clipboard.writeText(btn.dataset.copy);
    toast("Copied to clipboard");
  } catch {
    toast(btn.dataset.copy);
  }
});

/* ---------- RSVP ---------- */
const rsvpMsg = (yes) =>
  encodeURIComponent(yes
    ? `Hello! I'm delighted to confirm I will attend the wedding of ${CONFIG.title}. ♥`
    : `Hello! Sadly I won't be able to attend the wedding of ${CONFIG.title}, but I send my love and best wishes. ♥`);
$("#rsvp").innerHTML = CONFIG.rsvp.map((c) => `
  <div class="rsvp-row">
    <p>${escapeHtml(c.name)}</p>
    <div class="btns">
      <a class="btn btn-small" target="_blank" rel="noopener" href="https://wa.me/${c.phone}?text=${rsvpMsg(true)}">Joyfully Accept</a>
      <a class="btn btn-small btn-outline" target="_blank" rel="noopener" href="https://wa.me/${c.phone}?text=${rsvpMsg(false)}">Regretfully Decline</a>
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
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
