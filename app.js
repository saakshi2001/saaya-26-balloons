(() => {
  const C = window.CONFIG;
  const DAYS = window.DAYS;
  const N = DAYS.length;
  const IST = 330 * 60000; // UTC+5:30
  const DAY = 86400000;
  const SVGNS = "http://www.w3.org/2000/svg";

  // ?dev  → no daily lock, separate save slot (local testing only; ignored on the live site)
  // ?reset → wipe saved progress
  const params = new URLSearchParams(location.search);
  const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const DEV = LOCAL && params.has("dev");
  const KEY = "bday-balloons-v1" + (DEV ? "-dev" : "");

  const ls = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  if (params.has("reset")) ls.del(KEY);

  let state;
  try { state = JSON.parse(ls.get(KEY)) || { pops: [] }; } catch (e) { state = { pops: [] }; }
  if (!Array.isArray(state.pops)) state = { pops: [] };
  const save = () => ls.set(KEY, JSON.stringify(state));

  // ── time (all in IST) ──────────────────────────────
  const istDay = (t) => new Date(t + IST).toISOString().slice(0, 10);
  // One balloon unlocks each midnight IST, from N-1 days before the birthday
  // (22 balloons → 7 Dec … 28 Dec). Missed days stay available, so on a new
  // device she can catch up on every balloon unlocked so far.
  const START = Date.parse(C.birthday + "T00:00:00+05:30") - (N - 1) * DAY;
  const allDone = () => state.pops.length >= N;
  const unlocked = (t = Date.now()) => Math.max(0, Math.min(N, Math.floor((t - START) / DAY) + 1));
  const available = () => (DEV ? N - state.pops.length : unlocked() - state.pops.length);
  const unlockAt = () => START + state.pops.length * DAY;
  const canPop = () => !allDone() && available() > 0;
  const fmtDate = (t) =>
    new Date(t).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" });

  // ── geometry: trace a "2" and a "6", place balloons along them ──
  const arc = (cx, cy, r, a0, a1, n) =>
    Array.from({ length: n + 1 }, (_, k) => {
      const a = a0 + ((a1 - a0) * k) / n;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    });
  const line = (a, b, n) =>
    Array.from({ length: n + 1 }, (_, k) => [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
  const quad = (p, c, q, n) =>
    Array.from({ length: n + 1 }, (_, k) => {
      const t = k / n, u = 1 - t;
      return [u * u * p[0] + 2 * u * t * c[0] + t * t * q[0], u * u * p[1] + 2 * u * t * c[1] + t * t * q[1]];
    });
  const length = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
  function resample(pts, n) {
    if (n <= 1) return [pts[Math.floor(pts.length / 2)]];
    const cum = [0];
    for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const total = cum[cum.length - 1], out = [];
    let j = 1;
    for (let k = 0; k < n; k++) {
      const target = (total * k) / (n - 1);
      while (j < pts.length - 1 && cum[j] < target) j++;
      const seg = cum[j] - cum[j - 1] || 1, f = Math.min(1, Math.max(0, (target - cum[j - 1]) / seg));
      out.push([pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * f, pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * f]);
    }
    return out;
  }

  const twoArc = arc(230, 190, 125, Math.PI * 0.9, Math.PI * 2.2, 90);
  const twoEnd = twoArc[twoArc.length - 1];
  const TWO = [...twoArc, ...line(twoEnd, [105, 545], 50).slice(1), ...line([105, 545], [385, 545], 40).slice(1)];
  const SIX = [...quad([745, 115], [555, 105], [515, 420], 70), ...arc(640, 420, 125, Math.PI, -Math.PI * 0.3, 90).slice(1)];

  const L2 = length(TWO), L6 = length(SIX);
  const n2 = Math.max(1, Math.min(N - 1, Math.round((N * L2) / (L2 + L6))));
  const n6 = N - n2;
  const spots = [...resample(TWO, n2), ...resample(SIX, n6)];
  const gap = Math.min(L2 / Math.max(1, n2 - 1), L6 / Math.max(1, n6 - 1));
  const R = Math.max(16, Math.min(60, gap * 0.6));
  const RY = R * 1.16;

  // ── colours ─────────────────────────────────────────
  const PALETTE = [
    ["#ff5d73", "#ffb0bb", "#c8304a"],
    ["#ffb33f", "#ffe0a3", "#d8811a"],
    ["#4fb6ff", "#b9e3ff", "#2a7fcc"],
    ["#ff7ac6", "#ffc4e6", "#d1449a"],
    ["#5ad2a0", "#bdf2da", "#2a9d70"],
    ["#9b7bff", "#d6c9ff", "#6a49d6"],
    ["#ffd93d", "#fff2b0", "#d9a90a"],
    ["#ff8a4c", "#ffcdb0", "#d85a1f"],
  ];
  const colorOf = (i) => PALETTE[(i * 5 + 3) % PALETTE.length];

  // ── build the SVG ───────────────────────────────────
  const svg = document.getElementById("art");
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(SVGNS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  };

  const xs = spots.map((p) => p[0]), ys = spots.map((p) => p[1]);
  const pad = R * 1.4;
  const minX = Math.min(...xs) - pad, maxX = Math.max(...xs) + pad;
  const minY = Math.min(...ys) - pad - 10, maxY = Math.max(...ys) + RY + R * 1.2;
  svg.setAttribute("viewBox", `${minX} ${minY} ${maxX - minX} ${maxY - minY}`);

  const defs = el("defs", {}, svg);
  PALETTE.forEach(([base, light, dark], k) => {
    const g = el("radialGradient", { id: "g" + k, cx: "35%", cy: "30%", r: "75%" }, defs);
    el("stop", { offset: "0%", "stop-color": light }, g);
    el("stop", { offset: "45%", "stop-color": base }, g);
    el("stop", { offset: "100%", "stop-color": dark }, g);
  });

  const balloons = spots.map(([x, y], i) => {
    const [base, , dark] = colorOf(i);
    const gid = "g" + PALETTE.indexOf(colorOf(i));
    const g = el("g", { class: "balloon", transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`, tabindex: 0, role: "button" }, svg);

    const bob = el("g", { class: "bob", style: `animation-delay:${(-Math.random() * 4).toFixed(2)}s;animation-duration:${(3.6 + Math.random() * 1.4).toFixed(2)}s` }, g);
    const s = R * 0.28;
    el("path", {
      class: "string",
      d: `M0 ${RY + 4} q ${s} ${s} 0 ${s * 2} t 0 ${s * 2}`,
      fill: "none", stroke: "#b49ac4", "stroke-width": 1.4, "stroke-linecap": "round",
    }, bob);
    const inflate = el("g", { class: "inflate" }, bob);
    el("path", { d: `M${-R * 0.13} ${RY + 6} L${R * 0.13} ${RY + 6} L0 ${RY - 2} Z`, fill: dark }, inflate);
    // slightly pear-shaped balloon body
    el("path", {
      class: "body",
      d: `M0 ${-RY} C ${R * 0.62} ${-RY} ${R * 1.02} ${-RY * 0.5} ${R} ${-RY * 0.05}
          C ${R * 0.98} ${RY * 0.5} ${R * 0.38} ${RY * 0.98} 0 ${RY}
          C ${-R * 0.38} ${RY * 0.98} ${-R * 0.98} ${RY * 0.5} ${-R} ${-RY * 0.05}
          C ${-R * 1.02} ${-RY * 0.5} ${-R * 0.62} ${-RY} 0 ${-RY} Z`,
      fill: `url(#${gid})`,
    }, inflate);
    el("ellipse", { cx: -R * 0.4, cy: -RY * 0.42, rx: R * 0.15, ry: R * 0.3, fill: "#fff", opacity: 0.6, transform: `rotate(28 ${-R * 0.4} ${-RY * 0.42})` }, inflate);
    el("circle", { cx: -R * 0.18, cy: -RY * 0.72, r: R * 0.06, fill: "#fff", opacity: 0.7 }, inflate);

    const spot = el("g", { class: "spot" }, g);
    const sg = el("g", {}, spot);
    el("circle", { class: "ring", r: R * 0.78, fill: base, "fill-opacity": 0.14, stroke: base }, sg);
    const label = el("text", { y: 1, fill: dark, "font-size": R * 0.85 }, sg);

    g.addEventListener("click", () => onBalloon(i));
    g.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onBalloon(i); }
    });
    return { g, label, color: base };
  });

  // ── header copy ─────────────────────────────────────
  const $ = (id) => document.getElementById(id);
  $("total").textContent = N;

  function updateHeader() {
    if (allDone()) {
      $("kicker").textContent = "today's the day";
      $("title").textContent = `Happy ${C.age}th, ${C.name}!`;
      $("sub").textContent = `Every balloon popped. ${C.age} looks good on you.`;
    } else {
      $("kicker").textContent = "birthday countdown for";
      $("title").textContent = C.name;
      $("sub").textContent = "one balloon a day, each with something special. choose wisely!";
    }
    document.title = `${C.name} turns ${C.age}`;
  }

  // ── render state ────────────────────────────────────
  function render() {
    const popped = new Map(state.pops.map((p, k) => [p.i, k]));
    balloons.forEach((b, i) => {
      const k = popped.get(i);
      b.g.classList.toggle("is-popped", k !== undefined);
      b.label.textContent = k !== undefined ? k + 1 : "";
      b.g.setAttribute("aria-label", k !== undefined ? `Episode ${k + 1}, already popped. Open again` : "Unpopped balloon");
    });
    $("popped").textContent = state.pops.length;
    const ready = canPop();
    svg.classList.toggle("ready", ready);
    svg.classList.toggle("locked", !ready);
    updateHeader();
    tick();
  }

  const pad2 = (n) => String(n).padStart(2, "0");
  function tick() {
    let main, sub;
    if (allDone()) {
      main = "All popped! 🎉";
      sub = "Tap any number to reread the notes.";
    } else if (canPop()) {
      const n = available();
      main = !DEV && n > 1 ? `${n} balloons are ready 🎈` : state.pops.length ? "A new balloon is ready 🎈" : "Your first balloon is ready 🎈";
      sub = !DEV && n > 1 ? "You have some catching up to do. Pop away!" : "Pick any one and pop it.";
    } else {
      const ms = unlockAt() - Date.now();
      const h = Math.floor(ms / 3600000), m = Math.floor((ms % 3600000) / 60000), s = Math.floor((ms % 60000) / 1000);
      main = state.pops.length ? `Next balloon in <b>${pad2(h)}:${pad2(m)}:${pad2(s)}</b>` : `First balloon in <b>${pad2(h)}:${pad2(m)}:${pad2(s)}</b>`;
      sub = "Unlocks at midnight IST.";
    }
    if (C.birthday && !allDone()) {
      const days = Math.round((Date.parse(C.birthday + "T00:00:00+05:30") - Date.parse(istDay(Date.now()) + "T00:00:00+05:30")) / DAY);
      if (days > 0) sub += ` ${days} day${days === 1 ? "" : "s"} till the big day.`;
      else if (days === 0) sub += " It's the big day!";
    }
    if (DEV) sub += " (dev mode)";
    $("stateMain").innerHTML = main;
    $("stateSub").textContent = sub;
  }
  setInterval(() => {
    const wasReady = svg.classList.contains("ready");
    if (wasReady !== canPop()) render();
    else tick();
  }, 1000);

  // ── interactions ────────────────────────────────────
  let busy = false;
  function onBalloon(i) {
    if (busy) return;
    const k = state.pops.findIndex((p) => p.i === i);
    if (k >= 0) return showNote(k);
    if (!canPop()) return nope(i);

    busy = true;
    state.pops.push({ i, t: Date.now() });
    save();
    const b = balloons[i];
    const r = b.g.getBoundingClientRect();
    b.g.classList.add("popping");
    sound.pop();
    confetti.burst(r.left + r.width / 2, r.top + r.height * 0.4, b.color);
    setTimeout(() => {
      b.g.classList.remove("popping");
      b.g.classList.add("just-popped");
      render();
      showNote(state.pops.length - 1);
      if (allDone()) setTimeout(() => confetti.rain(), 400);
      busy = false;
      setTimeout(() => b.g.classList.remove("just-popped"), 700);
    }, 330);
  }

  const NOPE = [
    "Patience, birthday star ✨",
    "Nice try 😏",
    "One a day, those are the rules!",
    "That one's not going anywhere 🎈",
    "Sleep on it 🌙",
  ];
  let toastTimer;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }
  function nope(i) {
    const g = balloons[i].g;
    g.classList.remove("nope");
    void g.getBoundingClientRect();
    g.classList.add("nope");
    setTimeout(() => g.classList.remove("nope"), 520);
    sound.boop();
    const ms = unlockAt() - Date.now();
    const mins = Math.ceil(ms / 60000), h = Math.floor(mins / 60), m = mins % 60;
    const when = h ? `${h}h ${m}m` : `${m} min`;
    toast(`${NOPE[Math.floor(Math.random() * NOPE.length)]} Next one in ${when}.`);
  }

  // ── note card ───────────────────────────────────────
  const modal = $("modal");
  let lastFocus;
  function showNote(k) {
    const p = state.pops[k];
    const day = DAYS[k] || {};
    $("cardMeta").textContent = `Episode ${k + 1} of ${N} · popped ${fmtDate(p.t)}`;
    $("cardTitle").textContent = day.title || "";
    $("cardBody").innerHTML = day.html || "";
    if (typeof day.init === "function") {
      try { day.init($("cardBody")); } catch (e) { console.error(e); }
    }
    lastFocus = document.activeElement;
    modal.hidden = false;
    modal.scrollTop = 0;
    $("cardClose").focus({ preventScroll: true });
    sound.chime();
  }
  function closeNote() {
    modal.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  $("cardClose").addEventListener("click", closeNote);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeNote(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeNote(); });

  // ── sound (synthesised, no files) ───────────────────
  const sound = (() => {
    let ctx, muted = ls.get("bday-muted") === "1";
    const btn = $("mute");
    const paint = () => (btn.textContent = muted ? "🔇" : "🔊");
    paint();
    btn.addEventListener("click", () => { muted = !muted; ls.set("bday-muted", muted ? "1" : "0"); paint(); });
    const ac = () => {
      if (muted) return null;
      try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    };
    const tone = (a, freq, start, dur, type = "sine", vol = 0.15) => {
      const o = a.createOscillator(), g = a.createGain();
      o.type = type; o.frequency.value = freq;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(vol, start + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      o.connect(g).connect(a.destination);
      o.start(start); o.stop(start + dur + 0.05);
    };
    return {
      pop() {
        const a = ac(); if (!a) return;
        const len = a.sampleRate * 0.18, buf = a.createBuffer(1, len, a.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 5);
        const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
        src.buffer = buf; f.type = "lowpass"; f.frequency.value = 2400; g.gain.value = 0.9;
        src.connect(f).connect(g).connect(a.destination); src.start();
      },
      chime() {
        const a = ac(); if (!a) return;
        const t = a.currentTime + 0.05;
        [784, 988, 1319].forEach((fq, k) => tone(a, fq, t + k * 0.09, 0.5, "triangle", 0.08));
      },
      boop() {
        const a = ac(); if (!a) return;
        const t = a.currentTime;
        tone(a, 330, t, 0.12, "sine", 0.1); tone(a, 247, t + 0.1, 0.18, "sine", 0.1);
      },
    };
  })();

  // ── confetti ────────────────────────────────────────
  const confetti = (() => {
    const cv = $("confetti"), cx = cv.getContext("2d");
    const colors = PALETTE.map((p) => p[0]);
    let parts = [], running = false, dpr = 1;
    const size = () => {
      dpr = window.devicePixelRatio || 1;
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    };
    size(); addEventListener("resize", size);
    const add = (x, y, vx, vy, color, shard) =>
      parts.push({ x, y, vx, vy, color, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4, w: shard ? 10 : 6 + Math.random() * 5, h: shard ? 14 : 4 + Math.random() * 4, shard, life: 1 });
    const loop = () => {
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += 0.22; p.vx *= 0.985; p.vy *= 0.985;
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y > innerHeight + 30) p.life = 0;
        if (p.shard) p.life -= 0.02;
        cx.save(); cx.translate(p.x, p.y); cx.rotate(p.rot);
        cx.globalAlpha = Math.max(0, Math.min(1, p.life));
        cx.fillStyle = p.color;
        if (p.shard) {
          cx.beginPath(); cx.moveTo(0, -p.h / 2); cx.lineTo(p.w / 2, p.h / 2); cx.lineTo(-p.w / 2, p.h / 3); cx.closePath(); cx.fill();
        } else cx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.rot * 2)) + 1);
        cx.restore();
      });
      parts = parts.filter((p) => p.life > 0);
      if (parts.length) requestAnimationFrame(loop);
      else { running = false; cx.clearRect(0, 0, innerWidth, innerHeight); }
    };
    const start = () => { if (!running) { running = true; requestAnimationFrame(loop); } };
    return {
      burst(x, y, color) {
        for (let k = 0; k < 9; k++) {
          const a = (k / 9) * Math.PI * 2, v = 5 + Math.random() * 4;
          add(x, y, Math.cos(a) * v, Math.sin(a) * v - 2, color, true);
        }
        for (let k = 0; k < 70; k++) {
          const a = Math.random() * Math.PI * 2, v = 3 + Math.random() * 9;
          add(x, y, Math.cos(a) * v, Math.sin(a) * v - 5, Math.random() < 0.4 ? color : colors[k % colors.length]);
        }
        start();
      },
      rain() {
        for (let k = 0; k < 220; k++)
          add(Math.random() * innerWidth, -20 - Math.random() * innerHeight, (Math.random() - 0.5) * 3, Math.random() * 2, colors[k % colors.length]);
        start();
      },
    };
  })();

  window.SAAYA_CONFETTI = confetti;
  render();
  if (allDone()) setTimeout(() => confetti.rain(), 500);
})();
