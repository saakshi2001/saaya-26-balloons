// Day 4 — The SaaYa Compatibility Test (interactive)
// RO = Shriya, KO = Saako. KEY holds Ko's answers.
(() => {
  const STORE = "saaya-quiz-v1";
  const OPTS = [
    ["RO", "Ro"],
    ["KO", "Ko"],
    ["BOTH", "Both"],
    ["NEITHER", "Neither"],
  ];
  const Q = [
    ["Who would survive longer without watching something while eating?", "KO"],
    ["Who is more likely to embarrass herself in public and then laugh about it?", "NEITHER"],
    ["Who is responsible for the legendary 895+5=890 incident?", "RO"],
    ["Who is more likely to extend a visit by two or three days?", "KO"],
    ["Who is the bigger Bollywood drama queen?", "KO"],
    ["Who would get lost first in Sarojini Nagar?", "BOTH"],
    ["Who is more likely to send a completely unnecessary 5-minute voice note?", "KO"],
    ["Who is more likely to overthink a tiny interaction for the next 3 business days?", "BOTH"],
    ["Who is more likely to make a spontaneous travel plan and expect the other to agree immediately?", "NEITHER"],
    ["Who is more likely to fall asleep during a movie but insist she was watching?", "RO"],
    ["Who is more likely to spend 30 minutes deciding what to eat and then order the usual?", "BOTH"],
    ["Who is more likely to start laughing at the worst possible moment?", "BOTH"],
    ["Who is more likely to become the strict parent, while the other becomes the fun one?", "RO"],
    ["Who is more likely to cry during a heartfelt movie or friendship moment?", "BOTH"],
    ["Who is more likely to say 'I'm fine' when she is very clearly NOT fine?", "BOTH"],
  ];
  // order in which a mismatch counts as the "biggest betrayal" / a match as "most predictable"
  const BETRAYAL_ORDER = [3, 10, 5, 4, 1, 13, 7, 15, 2, 9, 6, 8, 11, 12, 14];
  const PREDICTABLE_ORDER = [3, 4, 1, 5, 10, 7, 13, 6, 11, 15, 8, 12, 14, 2, 9];

  const CATEGORIES = [
    [100, "🧠 Two Bodies, One Brain Cell 🧠", "Perfect score. Scientists are baffled. There is officially one brain cell between you and you pass it back and forth flawlessly. 🏆"],
    [80, "👯‍♀️ Telepathic Trouble Twins 🔮", "You barely need to talk. One look across the room and both of you already know exactly what's happening (and who's to blame). 👀"],
    [60, "💞 Emotionally Connected, Occasionally Confused 🤪", "Your hearts are perfectly in sync. Your memories of who did what… less so. Still extremely legally binding. 💍"],
    [40, "🤔 Eight Years and Still Guessing 🎲", "Eight years in and still full of surprises. Clearly more reunions are required for further research. 🧳"],
    [0, "🕵️‍♀️ Friendship Under Internal Investigation 🚨", "The committee has opened an inquiry. Pending results, you are both ordered to spend more time together immediately. 🚔"],
  ];

  const label = (v) => ({ RO: "Ro", KO: "Ko", BOTH: "Both", NEITHER: "Neither" })[v] || "—";
  const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const load = () => { try { return JSON.parse(localStorage.getItem(STORE)); } catch (e) { return null; } };
  const save = (v) => { try { localStorage.setItem(STORE, JSON.stringify(v)); } catch (e) {} };

  const intro = `
    <div class="quiz-intro">
      <p class="quiz-kicker">Ko Edition · Official Test</p>
      <p>8 years of friendship, questionable mathematics, Bollywood drama and unconditional love. Time to find out how well you <i>really</i> know us.</p>
      <p class="quiz-rule">Answer all 15. For each one pick <b>Ro</b> (you), <b>Ko</b> (me), <b>Both</b> or <b>Neither</b>. Ko has already locked in her answers. No pressure. 😌</p>
    </div>`;

  function questionsHTML() {
    return Q.map(([q], k) => `
      <fieldset class="qq" data-q="${k}">
        <legend><span class="qn">${k + 1}</span>${esc(q)}</legend>
        <div class="qopts">
          ${OPTS.map(([v, t]) => `<label><input type="radio" name="q${k}" value="${v}"><span>${t}</span></label>`).join("")}
        </div>
      </fieldset>`).join("");
  }

  function resultsHTML(ans) {
    const rows = Q.map(([q, key], k) => ({ n: k + 1, q, key, mine: ans[k], ok: ans[k] === key }));
    const matched = rows.filter((r) => r.ok), differed = rows.filter((r) => !r.ok);
    const pct = Math.round((matched.length / Q.length) * 100);
    const cat = CATEGORIES.find(([min]) => pct >= min);
    const betrayal = BETRAYAL_ORDER.map((n) => rows[n - 1]).find((r) => !r.ok);
    const predictable = PREDICTABLE_ORDER.map((n) => rows[n - 1]).find((r) => r.ok);
    const li = (r) => `<li><span class="qn">${r.n}</span><span>${esc(r.q)}<small>${r.ok ? "✅" : "❌"} You: <b>${label(r.mine)}</b> · Ko: <b>${label(r.key)}</b></small></span></li>`;

    return `
      <div class="results">
        <p class="res-confetti" aria-hidden="true">🎉 🥳 ✨ 🎊 💖</p>
        <p class="res-kicker">📢 The results are in! 📢</p>
        <p class="res-lead">🔬 SaaYa has been scientifically investigated.<br>⏳ Eight years of friendship have been put to the test.<br>🗂️ The evidence has been reviewed.</p>

        <div class="meter" style="--p:${pct}">
          <div class="meter-num">${pct}<small>%</small></div>
          <div class="meter-label">💘 compatibility</div>
        </div>
        <p class="res-cat">${cat[1]}</p>
        <p class="res-cat-text">${cat[2]}</p>

        <div class="res-stats">
          <div><b>✅ ${matched.length}</b><span>matching</span></div>
          <div><b>❌ ${differed.length}</b><span>mismatching</span></div>
        </div>

        <div class="res-cards">
          <div class="res-card bad">
            <p class="res-card-h">💔 Biggest SaaYa betrayal</p>
            ${betrayal
              ? `<p>Q${betrayal.n}. ${esc(betrayal.q)}</p><p class="res-card-s">You said <b>${label(betrayal.mine)}</b>. Ko said <b>${label(betrayal.key)}</b>. Unbelievable. 😤🍿</p>`
              : `<p>None. Not a single betrayal. Suspiciously perfect. 🤨</p>`}
          </div>
          <div class="res-card good">
            <p class="res-card-h">🎯 Most predictable answer</p>
            ${predictable
              ? `<p>Q${predictable.n}. ${esc(predictable.q)}</p><p class="res-card-s">Both of you: <b>${label(predictable.key)}</b>. Obviously. 😌💅</p>`
              : `<p>Nothing. Zero predictable answers. You are both a mystery. 🌀</p>`}
          </div>
        </div>

        ${matched.length ? `<details class="res-list" open><summary>💞 Where you matched (${matched.length})</summary><ul>${matched.map(li).join("")}</ul></details>` : ""}
        ${differed.length ? `<details class="res-list" ${matched.length ? "" : "open"}><summary>🙈 Where you differed (${differed.length})</summary><ul>${differed.map(li).join("")}</ul></details>` : ""}

        <div class="verdict">
          <p class="verdict-joint">⚖️ <b>Final joint diagnosis:</b> ${cat[1]}.</p>
          <p>📜 The friendship remains legally binding under <b>Contract No. 895+5</b>. 🔏</p>
          <p class="verdict-big">👭 RO × KO = SaaYa FOREVER 💖</p>
          <p class="verdict-small">🧪 Disclaimer: This experiment has absolutely no scientific validity. However, its emotional findings are legally binding.</p>
        </div>
      </div>`;
  }

  window.SAAYA_QUIZ = {
    html: `<div class="quiz" id="quizRoot"></div>`,
    init(body) {
      const root = body.querySelector("#quizRoot");
      const saved = load();
      if (saved && Array.isArray(saved.answers) && saved.answers.length === Q.length) {
        root.innerHTML = resultsHTML(saved.answers);
        return;
      }
      const draft = (saved && saved.draft) || [];
      root.innerHTML = `${intro}<form class="quiz-form">${questionsHTML()}
        <div class="quiz-submit"><span class="quiz-progress"></span><button type="submit" disabled>See the results</button></div></form>`;
      const form = root.querySelector("form"), btn = form.querySelector("button"), prog = form.querySelector(".quiz-progress");
      draft.forEach((v, k) => { const r = v && form.querySelector(`input[name="q${k}"][value="${v}"]`); if (r) r.checked = true; });
      const current = () => Q.map((_, k) => (form.querySelector(`input[name="q${k}"]:checked`) || {}).value || null);
      const update = () => {
        const a = current(), n = a.filter(Boolean).length;
        prog.textContent = `${n}/${Q.length} answered`;
        btn.disabled = n < Q.length;
        form.querySelectorAll(".qq").forEach((f, k) => f.classList.toggle("done", !!a[k]));
        save({ draft: a });
      };
      form.addEventListener("change", update);
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const a = current();
        if (a.some((v) => !v)) return;
        save({ answers: a, at: Date.now() });
        root.innerHTML = resultsHTML(a);
        const modal = document.getElementById("modal");
        modal.scrollTo({ top: 0, behavior: "smooth" });
      });
      update();
    },
  };
})();
