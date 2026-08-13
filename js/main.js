/* ===========================================================
   Birthday site — behaviour.
   All content comes from js/config.js. You shouldn't need to
   edit this file unless you want to change how things work.
   =========================================================== */

const $  = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));
const pick = (arr) => arr[(Math.random() * arr.length) | 0];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- age from birthdate ---------- */

/**
 * Today's calendar date in a given IANA timezone, as plain numbers.
 * Using the viewer's own clock would turn her a year older at their midnight,
 * which is hours off from hers.
 */
function calendarDateIn(tz, now = new Date()) {
  let parts;
  try {
    parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit',
    }).formatToParts(now);
  } catch {
    // Unknown zone name — fall back to the viewer's clock rather than break.
    return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
  }
  const val = (type) => Number(parts.find((p) => p.type === type).value);
  return { y: val('year'), m: val('month'), d: val('day') };
}

function ageFrom(dateStr, tz, now = new Date()) {
  const [by, bm, bd] = dateStr.split('-').map(Number);
  const { y, m, d } = calendarDateIn(tz || Intl.DateTimeFormat().resolvedOptions().timeZone, now);
  let age = y - by;
  if (m < bm || (m === bm && d < bd)) age--;
  return age;
}

const AGE = ageFrom(CONFIG.birthDate, CONFIG.timezone);

/* ===========================================================
   1. THE GATE
   =========================================================== */

const GATE_KEY = 'bday-unlocked';
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

function initGate() {
  const gate = $('#gate');

  // No passphrase set, or she already got in this session.
  if (!CONFIG.passphrase || sessionStorage.getItem(GATE_KEY) === '1') {
    gate.remove();
    startBoot();
    return;
  }

  $('#gate-riddle').textContent = CONFIG.gateRiddle;

  const form  = $('#gate-form');
  const input = $('#gate-input');
  const error = $('#gate-error');
  let attempts = 0;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (normalize(input.value) === normalize(CONFIG.passphrase)) {
      sessionStorage.setItem(GATE_KEY, '1');
      gate.classList.add('out');
      setTimeout(() => { gate.remove(); startBoot(); }, 600);
      return;
    }

    // Wrong. Escalate the sass.
    const msgs = CONFIG.gateWrong;
    error.textContent = msgs[Math.min(attempts, msgs.length - 1)];
    attempts++;
    input.value = '';
    input.focus();
    $('.gate__box').classList.remove('shake');
    void $('.gate__box').offsetWidth; // force reflow so the animation replays
    $('.gate__box').classList.add('shake');
  });

  input.focus();
}

/* ===========================================================
   2. FAKE BOOT SEQUENCE
   =========================================================== */

async function startBoot() {
  const boot = $('#boot');
  const log  = $('#boot-log');
  const fill = $('#boot-fill');
  const pct  = $('#boot-pct');

  boot.hidden = false;

  const lines = CONFIG.bootLines;
  for (let i = 0; i < lines.length; i++) {
    log.textContent += (i ? '\n' : '') + '> ' + lines[i];
    const p = Math.round(((i + 1) / lines.length) * 100);
    fill.style.width = p + '%';
    pct.textContent = p + '%';
    // A couple of lines get a longer beat so it reads like it's "thinking".
    await wait(reducedMotion ? 60 : (i === 4 || i === 8 ? 850 : 300 + Math.random() * 320));
  }

  await wait(reducedMotion ? 100 : 500);
  boot.classList.add('out');
  setTimeout(() => { boot.remove(); revealSite(); }, 500);
}

/* ===========================================================
   3. REVEAL + HERO
   =========================================================== */

function revealSite() {
  document.body.classList.remove('is-locked');
  $('#site').hidden = false;

  buildAll();
  typeName();
  countUp($('#hero-age'), AGE, 1200);

  if (!reducedMotion) {
    Confetti.cannons();
    setTimeout(() => Confetti.rain(2600), 400);
  }

  initReveals();
}

function typeName() {
  const el = $('#hero-name');
  const text = CONFIG.name;
  $('#hero-sub').textContent = CONFIG.heroSub;

  if (reducedMotion) { el.textContent = text; return; }

  let i = 0;
  el.innerHTML = '<span class="caret">|</span>';
  const timer = setInterval(() => {
    i++;
    el.innerHTML = text.slice(0, i) + (i < text.length ? '<span class="caret">|</span>' : '');
    if (i >= text.length) clearInterval(timer);
  }, 110);
}

/** Animates a number from 0 to `target`, easing out. */
function countUp(el, target, duration = 1400, suffix = '') {
  const start = performance.now();
  // Read the clock inside the frame rather than trusting rAF's timestamp
  // argument, which can predate `start` and produce negative progress.
  (function frame() {
    const t = Math.min((performance.now() - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (t < 1) requestAnimationFrame(frame);
  })();
}

/* ===========================================================
   4. BUILD THE SECTIONS FROM CONFIG
   =========================================================== */

function buildAll() {
  buildPoster();
  buildCertificate();
  buildStats();
  buildReasons();
  buildQuiz();
  buildRunaway();
  buildMachine();
  buildScratch();
  buildGallery();
  buildLetter();
  $('#footer-text').textContent = CONFIG.footer;
}

/* ---- poster ---- */
function buildPoster() {
  const p = CONFIG.poster;

  // Section is optional — drop `poster` from the config and it disappears.
  if (!p) { $('#sec-poster').remove(); return; }

  if (p.theme === 'dark') $('#poster').classList.add('poster--dark');

  $('#poster-kicker').textContent = p.kicker;
  $('#poster-big').innerHTML = p.bigLines.map((l) => `<div>${l}</div>`).join('');
  $('#poster-name').textContent = (p.posterName || CONFIG.name).toUpperCase();
  $('#poster-role-small').textContent = p.roleSmall;
  $('#poster-role-big').textContent = p.roleBig;
  $('#poster-quote-title').textContent = p.quoteTitle;
  $('#poster-quote-lines').innerHTML = p.quoteLines.map((l) => `<p class="qline">${l}</p>`).join('');
  $('#poster-url').textContent = p.url;

  const img = $('#poster-photo');
  img.alt = CONFIG.name;
  img.addEventListener('error', () => {
    // No cutout yet — say exactly what's needed instead of showing a broken icon.
    const slot = $('#poster-photo-slot');
    slot.innerHTML =
      '<div class="poster__photo-missing"><div style="font-size:6cqw">✂️</div>' +
      `<div>add a background-removed<br>PNG at<br><b>${p.photo}</b></div></div>`;
  });
  img.src = p.photo;
}

/* ---- certificate ---- */
function buildCertificate() {
  const c = CONFIG.certificate;
  $('#cert-title').textContent = c.title;
  $('#cert-body').textContent = c.body
    .replace(/\{name\}/g, CONFIG.name)
    .replace(/\{age\}/g, AGE);
  $('#cert-signer').textContent = c.signer;
  $('#cert-seal').textContent = c.seal;
}

/* ---- stats (count up when scrolled into view) ---- */
function buildStats() {
  const wrap = $('#stats');
  wrap.innerHTML = CONFIG.stats.map((s) => `
    <div class="stat">
      <div class="stat__num" data-value="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
      <div class="stat__lbl">${s.label}</div>
    </div>`).join('');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      countUp(el, Number(el.dataset.value), 1500, el.dataset.suffix);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  $$('.stat__num').forEach((el) => io.observe(el));
}

/* ---- roast list ---- */
function buildReasons() {
  $('#reasons').innerHTML = CONFIG.reasons.map((r) => `<li>${r}</li>`).join('');
}

/* ---- quiz ---- */
function buildQuiz() {
  const wrap = $('#quiz');
  let answered = 0;
  let score = 0;

  wrap.innerHTML = CONFIG.quiz.map((item, qi) => `
    <div class="qcard" data-q="${qi}">
      <p class="qcard__q">${item.q}</p>
      <div class="qcard__opts">
        ${item.options.map((o, oi) => `<button class="opt" data-o="${oi}">${o}</button>`).join('')}
      </div>
      <p class="qcard__roast" hidden></p>
    </div>`).join('');

  wrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.opt');
    if (!btn || btn.disabled) return;

    const card = btn.closest('.qcard');
    const item = CONFIG.quiz[Number(card.dataset.q)];
    const chosen = Number(btn.dataset.o);

    // Lock the card and mark right/wrong.
    card.querySelectorAll('.opt').forEach((o, i) => {
      o.disabled = true;
      if (i === item.correct) o.classList.add('correct');
      else if (i === chosen) o.classList.add('wrong');
    });

    // A question can answer back differently depending on how she did.
    // `roast` alone still works as a single line for both.
    const right = chosen === item.correct;
    const roast = card.querySelector('.qcard__roast');
    roast.textContent = (right ? '✓ ' : '✗ ') +
      ((right ? item.roastRight : item.roastWrong) || item.roast);
    roast.hidden = false;

    if (right) { score++; Confetti.burst({ n: 30, power: 8 }); }

    if (++answered === CONFIG.quiz.length) showQuizResult(score);
  });

  $('#quiz-retry').addEventListener('click', () => {
    $('#quiz-result').hidden = true;
    buildQuiz();
    wrap.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function showQuizResult(score) {
  const box = $('#quiz-result');
  $('#quiz-score').textContent = `${score} / ${CONFIG.quiz.length}`;
  $('#quiz-verdict').textContent = CONFIG.quizResults[score] ?? '';
  box.hidden = false;
  if (score === CONFIG.quiz.length) Confetti.rain(1800);
}

/* ---- the No button that refuses to be clicked ---- */
function buildRunaway() {
  const r = CONFIG.runaway;
  $('#runaway-q').textContent = r.question;
  $('#btn-yes').textContent = r.yes;

  const no  = $('#btn-no');
  const pad = $('#runaway-pad');
  const msg = $('#runaway-msg');
  no.textContent = r.no;

  const taunts = [
    'Nope.', 'Try harder.', 'Not happening.', 'Missed.',
    'It saw you coming.', 'Getting embarrassing.', 'Just click the other one.',
  ];
  let dodges = 0;

  function dodge() {
    dodges++;

    // After enough attempts, put it out of its misery.
    if (dodges >= 8) {
      no.classList.add('gone');
      msg.textContent = r.surrender;
      return;
    }

    // Jump somewhere else inside the pad, staying in bounds.
    const padRect = pad.getBoundingClientRect();
    const btnRect = no.getBoundingClientRect();
    const maxX = Math.max(0, (padRect.width  - btnRect.width)  / 2 - 8);
    const maxY = Math.max(0, (padRect.height - btnRect.height) / 2 - 8);

    no.style.transform =
      `translate(${(Math.random() * 2 - 1) * maxX}px, ${(Math.random() * 2 - 1) * maxY}px)`;
    msg.textContent = pick(taunts);
  }

  // Desktop: dodges on hover. Touch: dodges on tap, since hover doesn't exist.
  no.addEventListener('mouseenter', dodge);
  no.addEventListener('touchstart', (e) => { e.preventDefault(); dodge(); }, { passive: false });
  no.addEventListener('click', (e) => { e.preventDefault(); dodge(); });

  $('#btn-yes').addEventListener('click', (e) => {
    const rect = e.target.getBoundingClientRect();
    Confetti.burst({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, n: 90 });
    msg.textContent = 'Correct. This was never a question.';
  });
}

/* ---- compliment machine ---- */
function buildMachine() {
  const out = $('#machine-out');
  const counter = $('#machine-count');
  const lines = CONFIG.compliments;
  const total = lines.length;

  let queue = [];
  let last = null;
  let seen = 0;

  // Deal them out shuffled so she gets through all of them before any repeat.
  function refill() {
    queue = lines.slice();
    for (let i = queue.length - 1; i > 0; i--) {
      const j = (Math.random() * (i + 1)) | 0;
      [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    // Don't let a reshuffle hand back the line she just read.
    if (total > 1 && queue[queue.length - 1] === last) {
      [queue[0], queue[queue.length - 1]] = [queue[queue.length - 1], queue[0]];
    }
  }
  refill();

  const remaining = () => `${total} of them. Press for another.`;
  counter.textContent = remaining();

  $('#btn-compliment').addEventListener('click', () => {
    if (!queue.length) refill();
    last = queue.pop();

    out.textContent = last;
    out.classList.remove('pop');
    void out.offsetWidth;
    out.classList.add('pop');

    seen++;
    counter.textContent = seen >= total
      ? `That's all ${total}. Press it again anyway.`
      : remaining();
  });
}

/* ---- scratch card ---- */
function buildScratch() {
  $('#scratch-prompt').textContent = CONFIG.scratch.prompt;
  $('#scratch-prize').textContent  = CONFIG.scratch.prize;
  $('#scratch-sub').textContent    = CONFIG.scratch.subPrize;

  const canvas = $('#scratch-canvas');
  const ctx = canvas.getContext('2d');
  let painting = false;
  let revealed = false;

  function paintCover() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width  = rect.width  * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const g = ctx.createLinearGradient(0, 0, rect.width, rect.height);
    g.addColorStop(0, '#8f7ab5');
    g.addColorStop(0.5, '#b9a3d8');
    g.addColorStop(1, '#7d6aa3');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, rect.width, rect.height);

    ctx.fillStyle = 'rgba(0,0,0,.45)';
    ctx.font = '600 15px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SCRATCH  ME', rect.width / 2, rect.height / 2);

    ctx.globalCompositeOperation = 'destination-out';
  }
  paintCover();
  window.addEventListener('resize', () => { if (!revealed) paintCover(); });

  function scratchAt(e) {
    const rect = canvas.getBoundingClientRect();
    const p = e.touches ? e.touches[0] : e;
    ctx.beginPath();
    ctx.arc(p.clientX - rect.left, p.clientY - rect.top, 26, 0, Math.PI * 2);
    ctx.fill();
  }

  /** Percentage of the cover that's been scratched off. */
  function clearedPct() {
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let clear = 0;
    // Sample every 40th pixel — plenty accurate, much faster.
    for (let i = 3; i < img.length; i += 160) if (img[i] === 0) clear++;
    return clear / (img.length / 160);
  }

  function check() {
    if (revealed) return;
    if (clearedPct() > 0.45) {
      revealed = true;
      canvas.classList.add('done');
      Confetti.burst({ n: 100 });
    }
  }

  const down = (e) => { painting = true; scratchAt(e); };
  const move = (e) => { if (painting) { e.preventDefault(); scratchAt(e); } };
  const up   = () => { if (painting) { painting = false; check(); } };

  canvas.addEventListener('mousedown', down);
  canvas.addEventListener('mousemove', move);
  window.addEventListener('mouseup', up);
  canvas.addEventListener('touchstart', down, { passive: true });
  canvas.addEventListener('touchmove', move, { passive: false });
  canvas.addEventListener('touchend', up);
}

/* ---- gallery + lightbox ---- */
function buildGallery() {
  const wrap = $('#gallery');

  wrap.innerHTML = CONFIG.gallery.map((g, i) => `
    <figure class="shot" tabindex="0" data-i="${i}">
      <img src="${g.src}" alt="${g.caption}" loading="lazy">
      <figcaption class="shot__cap">${g.caption}</figcaption>
    </figure>`).join('');

  // If a photo hasn't been added yet, show a friendly placeholder instead
  // of a broken-image icon.
  $$('.shot img').forEach((img) => {
    img.addEventListener('error', () => {
      // Grab the parent before removing the image — afterwards there is no parent.
      const shot = img.closest('.shot');
      if (!shot) return;
      img.remove();
      const ph = document.createElement('div');
      ph.className = 'shot__missing';
      ph.innerHTML = '<div style="font-size:1.6rem">🖼️</div><div>drop a photo at<br>' +
                     CONFIG.gallery[Number(shot.dataset.i)].src + '</div>';
      shot.prepend(ph);
    });
  });

  const box = $('#lightbox');
  const open = (i) => {
    const g = CONFIG.gallery[i];
    $('#lightbox-img').src = g.src;
    $('#lightbox-cap').textContent = g.caption;
    box.hidden = false;
  };
  const close = () => { box.hidden = true; };

  wrap.addEventListener('click', (e) => {
    const shot = e.target.closest('.shot');
    if (shot && !shot.querySelector('.shot__missing')) open(Number(shot.dataset.i));
  });
  wrap.addEventListener('keydown', (e) => {
    const shot = e.target.closest('.shot');
    if (shot && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(Number(shot.dataset.i)); }
  });

  $('#lightbox-close').addEventListener('click', close);
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}

/* ---- the sincere bit ---- */
function buildLetter() {
  $('#letter-tag').textContent = CONFIG.letterTag || '';
  // textContent, not innerHTML: his message is plain text and must not be
  // parsed as markup.
  $('#letter-body').replaceChildren(...CONFIG.letter.map((line) => {
    const el = document.createElement('p');
    el.className = 'para';
    el.textContent = line;
    return el;
  }));
  $('#letter-signoff').textContent = CONFIG.letterSignoff;
}

/* ===========================================================
   5. SCROLL REVEALS
   =========================================================== */

function initReveals() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  $$('.reveal').forEach((el) => io.observe(el));
}

/* ===========================================================
   6. HAPPY BIRTHDAY, SYNTHESIZED BADLY ON PURPOSE
   =========================================================== */

function playSong() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  const ac = new AC();

  // Happy Birthday in semitones from C4, with note lengths in beats.
  const N = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, Bb: 10, B: 11, C5: 12, D5: 14, E5: 16, F5: 17 };
  const melody = [
    [N.C, .75], [N.C, .25], [N.D, 1], [N.C, 1], [N.F, 1], [N.E, 2],
    [N.C, .75], [N.C, .25], [N.D, 1], [N.C, 1], [N.G, 1], [N.F, 2],
    [N.C, .75], [N.C, .25], [N.C5, 1], [N.A, 1], [N.F, 1], [N.E, 1], [N.D, 2],
    [N.Bb, .75], [N.Bb, .25], [N.A, 1], [N.F, 1], [N.G, 1], [N.F, 2],
  ];

  const beat = 0.34;
  let t = ac.currentTime + 0.08;

  melody.forEach(([semi, beats]) => {
    const dur = beats * beat;
    const osc = ac.createOscillator();
    const gain = ac.createGain();

    osc.type = 'triangle';
    osc.frequency.value = 261.63 * Math.pow(2, semi / 12); // C4 = 261.63 Hz

    // Quick attack, gentle decay — keeps it from clicking.
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.22, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.95);

    osc.connect(gain).connect(ac.destination);
    osc.start(t);
    osc.stop(t + dur);
    t += dur;
  });

  setTimeout(() => ac.close(), (t - ac.currentTime + 0.5) * 1000);
}

/* ===========================================================
   7. WIRE UP THE GLOBAL BUTTONS
   =========================================================== */

$('#btn-confetti').addEventListener('click', () => { Confetti.burst({ n: 140 }); Confetti.rain(1200); });
$('#btn-confetti-2').addEventListener('click', () => Confetti.cannons());

let songPlaying = false;
$('#btn-song').addEventListener('click', (e) => {
  if (songPlaying) return;
  songPlaying = true;
  e.target.textContent = 'You asked for this';
  playSong();
  Confetti.rain(2000);
  setTimeout(() => { songPlaying = false; e.target.textContent = 'Play it again'; }, 9000);
});

/* Any click anywhere gets a tiny spark. Subtle, not annoying. */
document.addEventListener('click', (e) => {
  if (e.target.closest('button')) return; // buttons do their own thing
  if (Math.random() > 0.35) return;       // only sometimes
  Confetti.burst({ x: e.clientX, y: e.clientY, n: 8, power: 5 });
});

/* Go. */
initGate();
