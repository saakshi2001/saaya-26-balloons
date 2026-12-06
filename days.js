// ─────────────────────────────────────────────────────────────
//  SaaYa — Season 8 · 22 episodes (7 Dec → 28 Dec)
//  One entry per balloon. Episodes open in the order she pops them:
//  her 1st pop shows Day 1, her 2nd pop shows Day 2, and so on.
//  Pictures and audio live in the media/ folder.
// ─────────────────────────────────────────────────────────────

const soon = `<p class="soon">This episode is still being filmed. 🎬</p>`;

window.DAYS = [
  // DAY 1 — 7 Dec
  {
    title: "The Best Accident of 2019",
    html: `
      <div class="letter">
        <p>Hi baby,</p>
        <p>Let me tell you a story you already know, but I'll never get tired of telling.</p>
        <p>First day. Hostel. 2019. I see this girl who, let's be honest, looks a little grumpy. So I make a very mature decision: I am never going to talk to her. Simple. Safe. Done.</p>
        <p>Then you walked towards your hostel room 411. And I SPUN around 180 degrees and RAN AWAY. Actually ran.</p>
        <p>It took me a while (and a lot more courage than I'd like to admit) to try again. But I did. And look where that got me.</p>
        <p class="pull">Imagine if I had actually succeeded in avoiding you. Easily the worst decision I almost made. You are, without a doubt, the best risk I took in 2019.</p>
        <p class="sign">— your Saako 💛</p>
      </div>
      <figure class="photo tilt">
        <a href="media/day01-poster.jpg" target="_blank" rel="noopener"><img src="media/day01-poster.jpg" alt="Movie poster: Do Dost, Ek Dimaag" loading="lazy" /></a>
      </figure>`,
  },

  // DAY 2 — 8 Dec
  {
    title: "The 895+5=890 Incident",
    html: `
      <div class="notice">
        <p class="notice-org">The Imaginary University of Arithmetic</p>
        <p class="notice-dept">Office of Academic Discipline</p>
        <h3 class="notice-head">Notice of Disciplinary Action</h3>
        <p class="notice-ref">Ref. No. 895/5/890 &nbsp;·&nbsp; Strictly Confidential (lol)</p>
        <dl class="notice-rows">
          <dt>To</dt><dd>Ms. Shriya Kumar</dd>
          <dt>Offence</dt><dd>Mathematical misconduct.</dd>
          <dt>Evidence</dt><dd><span class="sum">895 + 5 = 890</span></dd>
          <dt>Witness</dt><dd>Saako, who has never recovered.</dd>
          <dt>Sentence</dt><dd>Lifetime teasing, with no possibility of appeal.</dd>
        </dl>
        <span class="stamp">Guilty</span>
      </div>
      <p class="aside">The committee has also decided to formally recognise her contribution to the field:</p>
      <figure class="photo">
        <a href="media/day02-certificate.jpg" target="_blank" rel="noopener"><img src="media/day02-certificate.jpg" alt="Certificate of Distinction: World's most consistent contributor to mathematical misinformation" loading="lazy" /></a>
      </figure>`,
  },
  // DAY 3 — 9 Dec
  {
    title: "The Nescafe Chronicles",
    html: `
      <div class="collage">
        <figure class="polaroid wide" style="--tilt:-1.5deg">
          <svg viewBox="0 0 400 260" role="img" aria-label="Two girls walking hand in hand across VIT Vellore campus">
            <defs>
              <linearGradient id="d3sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe4ff"/><stop offset="1" stop-color="#fff1dc"/></linearGradient>
            </defs>
            <rect width="400" height="260" fill="url(#d3sky)"/>
            <circle cx="200" cy="40" r="20" fill="#ffd25e"/>
            <path d="M0 170 Q 80 130 170 160 T 400 150 V 260 H 0 Z" fill="#cfe9b8"/>
            <!-- campus building -->
            <rect x="40" y="88" width="150" height="88" rx="3" fill="#f4e3cf" stroke="#d8c0a4"/>
            <rect x="40" y="80" width="150" height="12" fill="#c9785a"/>
            <g fill="#9cc6e6">${Array.from({ length: 12 }, (_, k) => `<rect x="${52 + (k % 6) * 23}" y="${100 + Math.floor(k / 6) * 30}" width="13" height="18" rx="2"/>`).join("")}</g>
            <rect x="95" y="150" width="40" height="26" fill="#a86b4f"/>
            <rect x="72" y="58" width="86" height="20" rx="4" fill="#3a1f52"/>
            <text x="115" y="72" text-anchor="middle" font-family="Fredoka, sans-serif" font-size="11" font-weight="600" fill="#fff">VIT VELLORE</text>
            <!-- trees -->
            <g><rect x="222" y="120" width="7" height="50" fill="#8a5a3c"/><circle cx="225" cy="112" r="24" fill="#7cc48f"/><circle cx="238" cy="124" r="16" fill="#6ab57e"/></g>
            <g><rect x="350" y="118" width="7" height="44" fill="#8a5a3c"/><circle cx="353" cy="110" r="22" fill="#7cc48f"/></g>
            <g><rect x="16" y="140" width="6" height="34" fill="#8a5a3c"/><circle cx="19" cy="132" r="17" fill="#6ab57e"/></g>
            <!-- path -->
            <path d="M150 260 L 205 168 L 235 168 L 330 260 Z" fill="#f1dcc0"/>
            <g transform="translate(231 252) scale(1.35) translate(-231 -252)">
            <!-- Saako: glasses, red top -->
            <g transform="translate(212 150)">
              <rect x="-9" y="62" width="7" height="34" rx="3" fill="#2f2a3a"/><rect x="3" y="62" width="7" height="34" rx="3" fill="#2f2a3a"/>
              <path d="M-18 28 Q 0 20 18 28 L 20 66 L -20 66 Z" fill="#e8364f"/>
              <path d="M18 32 L 30 58" stroke="#d9a07a" stroke-width="6" stroke-linecap="round"/>
              <path d="M-16 14 Q -20 -12 0 -14 Q 20 -12 16 14 Q 12 20 8 18 L -8 18 Q -14 20 -16 14 Z" fill="#3b2420"/>
              <circle cx="0" cy="4" r="12" fill="#d9a07a"/>
              <path d="M-12 -2 Q 0 -14 12 -2 Q 6 -8 0 -8 Q -6 -8 -12 -2 Z" fill="#3b2420"/>
              <g fill="none" stroke="#3a1f52" stroke-width="1.4"><circle cx="-5" cy="4" r="3.6"/><circle cx="5" cy="4" r="3.6"/><path d="M-1.4 4 H 1.4"/></g>
              <path d="M-3 11 Q 0 13.5 3 11" stroke="#8a3a3a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
            </g>
            <!-- Shriya: long hair, maroon top -->
            <g transform="translate(250 146)">
              <rect x="-9" y="66" width="7" height="34" rx="3" fill="#efe6d6"/><rect x="3" y="66" width="7" height="34" rx="3" fill="#efe6d6"/>
              <path d="M-17 30 Q 0 22 17 30 L 18 70 L -18 70 Z" fill="#7a1f3d"/>
              <path d="M-17 34 L -30 62" stroke="#c98b62" stroke-width="6" stroke-linecap="round"/>
              <path d="M-15 0 Q -18 -16 0 -16 Q 18 -16 15 0 L 17 40 Q 0 46 -17 40 Z" fill="#2a1a17"/>
              <circle cx="0" cy="2" r="12" fill="#c98b62"/>
              <path d="M-12 -2 Q -4 -14 12 -4 Q 4 -9 -2 -8 Z" fill="#2a1a17"/>
              <circle cx="-4" cy="2" r="1.4" fill="#2a1a17"/><circle cx="4" cy="2" r="1.4" fill="#2a1a17"/>
              <path d="M-3 8 Q 0 10.5 3 8" stroke="#7a2a2a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
            </g>
            </g>
            <!-- speech bubble -->
            <g>
              <path d="M262 28 H 388 Q 396 28 396 36 V 86 Q 396 94 388 94 H 296 L 280 106 L 278 94 H 262 Q 254 94 254 86 V 36 Q 254 28 262 28 Z" fill="#fff" stroke="#3a1f52" stroke-width="1.5"/>
              <text font-family="Caveat, cursive" font-size="15" font-weight="700" fill="#3a1f52" text-anchor="middle">
                <tspan x="325" y="50">friendship as consistent</tspan>
                <tspan x="325" y="67">as our Nescafe</tspan>
                <tspan x="325" y="84">orders ☕</tspan>
              </text>
            </g>
          </svg>
          <figcaption>first sem · walking to class, eating every meal together</figcaption>
        </figure>

        <figure class="polaroid" style="--tilt:3deg">
          <svg viewBox="0 0 200 220" role="img" aria-label="Iced coffee">
            <rect width="200" height="220" fill="#e7f4ff"/>
            <path d="M118 22 L 104 70" stroke="#5ad2a0" stroke-width="7" stroke-linecap="round"/>
            <path d="M56 62 H 144 L 132 200 H 68 Z" fill="#fff" fill-opacity=".55" stroke="#bcd3e6" stroke-width="2"/>
            <path d="M60 92 H 140 L 132 196 H 68 Z" fill="#c8915f"/>
            <path d="M60 92 H 140 L 138 112 H 62 Z" fill="#e8c39b"/>
            <g fill="#fff" fill-opacity=".65" stroke="#fff"><rect x="72" y="100" width="22" height="20" rx="4" transform="rotate(-12 83 110)"/><rect x="100" y="112" width="22" height="20" rx="4" transform="rotate(14 111 122)"/><rect x="82" y="134" width="20" height="18" rx="4" transform="rotate(6 92 143)"/></g>
            <ellipse cx="100" cy="62" rx="46" ry="6" fill="#fff" stroke="#bcd3e6" stroke-width="2"/>
            <text x="100" y="178" text-anchor="middle" font-family="Caveat, cursive" font-size="22" font-weight="700" fill="#fff">Shriya ♡</text>
          </svg>
          <figcaption>her: iced coffee</figcaption>
        </figure>

        <figure class="polaroid" style="--tilt:-3deg">
          <svg viewBox="0 0 200 220" role="img" aria-label="Cold chocolate">
            <rect width="200" height="220" fill="#fff0e6"/>
            <path d="M84 18 L 96 66" stroke="#ff7ac6" stroke-width="7" stroke-linecap="round"/>
            <path d="M58 70 Q 64 44 84 50 Q 92 32 110 44 Q 132 40 140 66 Z" fill="#fffaf2" stroke="#ead9c6" stroke-width="2"/>
            <path d="M74 56 Q 90 64 104 52 Q 118 62 132 56" stroke="#6b3a22" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M56 66 H 144 L 132 200 H 68 Z" fill="#fff" fill-opacity=".55" stroke="#e3cdb8" stroke-width="2"/>
            <path d="M58 76 H 142 L 132 196 H 68 Z" fill="#6b3a22"/>
            <path d="M58 76 H 142 L 140 94 H 60 Z" fill="#8f5532"/>
            <path d="M70 104 Q 74 124 70 150 M 128 108 Q 124 130 128 160" stroke="#4a2414" stroke-width="3" fill="none" stroke-linecap="round"/>
            <text x="100" y="178" text-anchor="middle" font-family="Caveat, cursive" font-size="22" font-weight="700" fill="#fff">Saako ♡</text>
          </svg>
          <figcaption>me: cold chocolate</figcaption>
        </figure>
      </div>
      <p class="big-line">I'll always be the cold chocolate to your iced coffee. ☕🍫</p>

      <div class="songs">
        <p class="songs-head">🎧 The songs you made me listen to</p>
        <a class="song" href="https://www.youtube.com/watch?v=aDgb893TNWw" target="_blank" rel="noopener"><span class="play">▶</span><span><b>Dila De Ghar Chandigarh Mein</b><small>Good Newwz</small></span></a>
        <a class="song" href="https://www.youtube.com/watch?v=GVhmynWOPoM" target="_blank" rel="noopener"><span class="play">▶</span><span><b>Proper Patola</b><small>Diljit Dosanjh, Badshah</small></span></a>
        <a class="song" href="https://www.youtube.com/watch?v=QOUvmBggw_Y&t=1s" target="_blank" rel="noopener"><span class="play">▶</span><span><b>The Wakhra Song</b><small>Judgementall Hai Kya</small></span></a>
        <p class="songs-cap">I hated these songs. I tolerated them for you. This is what unconditional love looks like.</p>
      </div>`,
  },
  // DAY 4 — 10 Dec (interactive quiz, see quiz.js)
  { title: "The SaaYa Compatibility Test", html: window.SAAYA_QUIZ.html, init: window.SAAYA_QUIZ.init },
  // DAY 5 — 11 Dec
  {
    title: "The 8 AM Club",
    html: `
      <p class="ep-sub">December 11 · A little reminder that distance never stood a chance against SaaYa.</p>
      <div class="letter">
        <p>My baby,</p>
        <p>Remember the COVID years? When our entire college life happened through a screen, and somehow, we still managed to make some of the best memories?</p>
        <p>I don't know how you did it, but you were always there for those 8 a.m. classes. Awake, attentive, taking notes like the most sincere student in the entire university. Meanwhile, I was just happy to have you on the other side of the screen.</p>
      </div>
      <figure class="photo tilt">
        <a href="media/day05-class.jpg" target="_blank" rel="noopener"><img src="media/day05-class.jpg" alt="Shriya in an online class, taking notes" loading="lazy" /></a>
        <figcaption>exhibit A: the most sincere student in the entire university 📝</figcaption>
      </figure>
      <div class="letter">
        <p>And the funny thing is, our classes were only the beginning of our day together. The moment they ended, we'd get on a phone call and start talking. About assignments, professors, classmates, random college drama, and absolutely nothing important. Somehow, a conversation that was supposed to last a few minutes would stretch into two or three hours.</p>
        <p>We had so much to say, and even when we didn't, just having each other there was enough.</p>
        <p>Two years. No campus lunches, no walking to class together, no Nescafe iced coffees, no cold chocolates, no bathroom concerts. And yet, I never really felt like I was missing out on having you around. You made even the most ordinary days feel shared.</p>
        <p>I think about March 2022 quite often. You had reached campus before me, and I remember asking you if everything was in place.</p>
        <p>You said no.</p>
        <p>So I asked, "What's missing?"</p>
        <p class="pull">And you said, "YOU! Come here ASAP!!!"</p>
      </div>
      <figure class="photo chat">
        <a href="media/day05-chat.jpg" target="_blank" rel="noopener"><img src="media/day05-chat.jpg" alt="WhatsApp chat from March 2022: 'U r not here!! aajao fast'" loading="lazy" /></a>
        <figcaption>March 2022, the receipts 📱</figcaption>
      </figure>
      <div class="letter">
        <p>Babyy, I don't think you realise how much that little conversation means to me. Because that was exactly how I felt too. It didn't matter how much we had managed to do over calls or how many hours we'd spent talking. There was still one thing missing. Being in the same place, doing life together, in person.</p>
        <p class="pull">And when we finally got that back, it felt like coming home.</p>
      </div>
      <figure class="photo video">
        <video src="media/day05-reunion.mp4" controls playsinline preload="metadata"></video>
        <figcaption>reunited, and watching MI like it's a family event 🏏💙</figcaption>
      </figure>
      <div class="letter">
        <p>Looking back, I think those two years taught me something about us. We didn't need the same room, the same city, or even the same time zone to be part of each other's everyday lives. You were in my day before it properly began and somehow still there when it ended.</p>
        <p>Now we're doing the long-distance thing all over again, with an ocean between us. But if there's one thing I'm absolutely certain of, it's that we've already mastered this.</p>
        <p>Thank you for being my constant through different cities, different phases, questionable life decisions, and approximately eight million conversations.</p>
        <p>I hope we never stop being those two girls who can turn a quick call into a three-hour discussion and still have more to say the next day.</p>
        <p>And if anyone ever asks how we managed to stay so close through all those years apart, I'll just tell them:</p>
        <p class="pull">Turns out, distance is never really a problem when I have you on speed dial.</p>
        <p class="sign">Saako ♡</p>
      </div>`,
  },
  // DAY 6 — 12 Dec
  {
    title: "The SaaYa Food Awards",
    html: (() => {
      const base = `<rect x="38" y="140" width="44" height="12" fill="url(#d6gold)"/><rect x="30" y="152" width="60" height="22" fill="#3a2418"/>`;
      const awards = [
        ["Gold star statuette",
          `<polygon points="60,18 68.2,40.7 92.3,41.5 73.3,56.3 80,79.5 60,66 40,79.5 46.7,56.3 27.7,41.5 51.8,40.7" fill="url(#d6gold)"/><rect x="56" y="78" width="8" height="62" fill="url(#d6gold)"/>`,
          "Best Weekend Wake-Up Motivation", "Winner", "French toast"],
        ["Gold loving cup with a heart",
          `<path d="M30 50 Q12 52 18 70 Q22 82 38 84" fill="none" stroke="url(#d6gold)" stroke-width="6"/><path d="M90 50 Q108 52 102 70 Q98 82 82 84" fill="none" stroke="url(#d6gold)" stroke-width="6"/><path d="M30 38 H90 Q88 96 60 102 Q32 96 30 38 Z" fill="url(#d6gold)"/><path d="M60 80 C42 67 48 52 60 61 C72 52 78 67 60 80 Z" fill="#8a1c2b"/><rect x="55" y="100" width="10" height="30" fill="url(#d6gold)"/><rect x="44" y="128" width="32" height="12" fill="url(#d6gold)"/>`,
          "Best Canteen Romance", "Winner", "Pav bhaji"],
        ["Crystal obelisk with a watermelon slice",
          `<polygon points="60,10 79,38 74,140 46,140 41,38" fill="url(#d6glass)" stroke="#d6f1ee" stroke-width="1.5"/><line x1="60" y1="10" x2="60" y2="140" stroke="#fff" stroke-opacity=".5"/><path d="M47 88 A13 13 0 0 0 73 88 Z" fill="#e2475b" stroke="#3f8f4f" stroke-width="3"/><circle cx="55" cy="93" r="1.4" fill="#2a1d14"/><circle cx="61" cy="96" r="1.4" fill="#2a1d14"/><circle cx="66" cy="92" r="1.4" fill="#2a1d14"/>`,
          "Best Hydration Era", "Winner", "Watermelon juice"],
        ["Gold film reel trophy",
          `<circle cx="60" cy="56" r="40" fill="url(#d6gold)"/><circle cx="60" cy="33" r="8" fill="#2a1620"/><circle cx="83" cy="56" r="8" fill="#2a1620"/><circle cx="60" cy="79" r="8" fill="#2a1620"/><circle cx="37" cy="56" r="8" fill="#2a1620"/><circle cx="60" cy="56" r="5" fill="#2a1620"/><rect x="54" y="96" width="12" height="44" fill="url(#d6gold)"/>`,
          "Best DC Canteen Order", "Winner", "1 Sweet Jaljeera +<br>1 Salty Jaljeera"],
        ["Gold glass with a straw and bubbles",
          `<line x1="72" y1="14" x2="62" y2="96" stroke="#b8323f" stroke-width="5" stroke-linecap="round"/><path d="M36 38 H84 L77 130 H43 Z" fill="url(#d6gold)"/><circle cx="52" cy="70" r="4" fill="#fbeaa0"/><circle cx="64" cy="92" r="3" fill="#fbeaa0"/><circle cx="56" cy="110" r="3.5" fill="#fbeaa0"/><circle cx="70" cy="60" r="2.5" fill="#fbeaa0"/><rect x="52" y="130" width="16" height="10" fill="url(#d6gold)"/>`,
          "Best Supporting Beverage", "Winner", "Coca-Cola"],
      ];
      const card = ([label, art, title, kicker, winner], special) => `
        <div class="award${special ? " special" : ""}" tabindex="0">
          <svg viewBox="0 0 120 180" role="img" aria-label="${label}">${art}${base}</svg>
          <div class="award-plaque">${title}</div>
          <div class="award-kicker">${kicker}</div>
          <div class="award-winner">${winner}</div>
        </div>`;
      const special = ["Gold television trophy with a fork and spoon",
        `<line x1="50" y1="30" x2="40" y2="12" stroke="url(#d6gold)" stroke-width="3"/><line x1="70" y1="30" x2="80" y2="12" stroke="url(#d6gold)" stroke-width="3"/><rect x="18" y="30" width="84" height="62" rx="8" fill="url(#d6gold)"/><rect x="27" y="39" width="66" height="44" rx="4" fill="#1c0f16"/><polygon points="54,50 54,72 72,61" fill="#f7e08a"/><line x1="34" y1="138" x2="50" y2="94" stroke="url(#d6gold)" stroke-width="4"/><path d="M45 94 V86 M50 94 V84 M55 94 V86" stroke="url(#d6gold)" stroke-width="3"/><line x1="86" y1="138" x2="70" y2="98" stroke="url(#d6gold)" stroke-width="4"/><ellipse cx="67" cy="92" rx="6" ry="8" fill="url(#d6gold)"/>`,
        "For the girl who cannot eat without watching something", "Special Jury Award", "<i>Lifetime achievement in multitasking</i>"];
      return `
        <div class="awards">
          <svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
            <linearGradient id="d6gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbeaa0"/><stop offset=".45" stop-color="#d9a838"/><stop offset="1" stop-color="#8a6414"/></linearGradient>
            <linearGradient id="d6glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1fbfa"/><stop offset="1" stop-color="#8fcac4"/></linearGradient>
          </defs></svg>
          <div class="awards-head">
            <div class="awards-kick">★ Annual Ceremony &amp; Tasting Menu ★</div>
            <div class="awards-title">The SaaYa Food Awards</div>
            <div class="awards-sub">Honouring the food memories that carried us through</div>
            <div class="awards-rule"></div>
          </div>
          <div class="awards-grid">${awards.map((a) => card(a)).join("")}${card(special, true)}</div>
          <div class="awards-foot"><span>Dress code: stretchy pants</span><span>Second helpings encouraged</span><span>No speeches, only snacks</span></div>
        </div>`;
    })(),
  },
  // DAY 7 — 13 Dec
  {
    title: "Voucher Day: The Saako Emergency Hotline",
    html: (() => {
      const icon = {
        phone: `<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.8 2z"/>`,
        mic: `<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v4"/><path d="M8 22h8"/>`,
        clock: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/><path d="M19 3l2 2"/>`,
        heart: `<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>`,
        infinity: `<path d="M12 12c-2-2.7-3.6-4-5.5-4a4 4 0 0 0 0 8c1.9 0 3.5-1.3 5.5-4zm0 0c2 2.7 3.6 4 5.5 4a4 4 0 0 0 0-8c-1.9 0-3.5 1.3-5.5 4z"/>`,
      };
      // [no, icon, title, body, note, terms, main bg, main ink, note ink, dots, stub bg, stub ink, dash, stamp colour, [label, value], [label, value], stamp]
      const V = [
        ["001", "phone", "The Saako Emotional Support Hotline",
          "Unlimited rants, gossip, reassurance and unsolicited opinions. Good for unlimited ranting, gossiping, overthinking, complaining and emotional support.",
          "", ["No judgement.", "No yelling.", "No minimum or maximum call duration.", "Can be redeemed at unreasonable hours.", "Valid forever."],
          "#b8325f", "#fff", "#fbd3df", "light", "#fbd3df", "#6b1236", "#b8325f", "#1a7a6c", ["Value", "Priceless"], ["Expires", "Never"], "Call<br>anytime<br>24 / 7"],
        ["002", "mic", "Bollywood Request Line",
          "Request a song, dialogue, dance performance or dramatic recreation.", "Saako reserves the right to embarrass herself.", null,
          "#137366", "#fff", "#d6f3ee", "light", "#c9efe8", "#0b3f37", "#137366", "#b8325f", ["Admits", "One Superfan"], ["Encores", "Unlimited"], "Full<br>filmy<br>mode"],
        ["003", "clock", "The Extended Stay Pass",
          "When we finally meet, you are allowed to make me stay longer.", "I will figure out the logistics.", null,
          "#f7c4d4", "#5a0f2e", "#7a2a4a", "dark", "#137366", "#fff", "#5a0f2e", "#f7c4d4", ["Check-out", "Negotiable"], ["Valid", "Next time we meet"], "Just<br>five more<br>minutes"],
        ["004", "heart", "Emergency Virtual Hug",
          "Redeemable whenever the world feels a little too much.", "No expiry date.", null,
          "#b9ebe1", "#0b3f37", "#1f5a51", "dark", "#b8325f", "#fff", "#0b3f37", "#fbd3df", ["Hug size", "Extra tight"], ["Expires", "Never"], "Priority<br>delivery"],
        ["005", "infinity", "Lifetime SaaYa Subscription",
          "Unlimited friendship, teasing, support, calls, hugs, memories and love.", "Automatically renews forever.", null,
          "#0f5a50", "#fff", "#fbd3df", "light", "#fbd3df", "#6b1236", "#0f5a50", "#0f5a50", ["Plan", "Forever"], ["Cancellation", "Not an option"], "Auto<br>renews<br>∞"],
      ];
      const voucher = ([no, ic, title, body, note, terms, bg, ink, noteInk, dots, sbg, sink, dash, stampC, f1, f2, stamp], k) => `
        <div class="voucher${k === 0 ? " hero" : ""}" style="--bg:${bg};--ink:${ink};--note:${noteInk};--sbg:${sbg};--sink:${sink};--dash:${dash};--stamp:${stampC}">
          <div class="v-main dots-${dots}">
            <div class="v-top"><span>SaaYa Voucher</span><span>No. ${no}</span></div>
            <div class="v-title"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icon[ic]}</svg><h3>${title}</h3></div>
            <p class="v-body">${body}</p>
            ${note ? `<p class="v-note">${note}</p>` : ""}
            ${terms ? `<div class="v-terms"><div class="v-terms-h">Terms &amp; Conditions</div><ul>${terms.map((t) => `<li>${t}</li>`).join("")}</ul></div>` : ""}
            <div class="v-sign">With love, Saako</div>
          </div>
          <div class="v-stub">
            <div><div class="v-label">${f1[0]}</div><div class="v-val big">${f1[1]}</div></div>
            <div><div class="v-label">${f2[0]}</div><div class="v-val">${f2[1]}</div></div>
            <div class="v-stamp">${stamp}</div>
          </div>
        </div>`;
      return `
        <p class="ep-sub">🎟️ Five vouchers. Zero expiry dates. Screenshot one and send it to me to redeem.</p>
        <div class="vouchers">${V.map(voucher).join("")}</div>`;
    })(),
  },
  // DAY 8 — 14 Dec
  {
    title: "The Career Glow-Up Episode",
    html: `
      <p class="ep-sub">A scrapbook of the girl who never stops. 📈💼</p>
      <figure class="photo tilt">
        <a href="media/day08-forever-date.jpg" target="_blank" rel="noopener"><img src="media/day08-forever-date.jpg" alt="Instagram story: My forever date, 2019 to 2022" loading="lazy" /></a>
        <figcaption>2019 → Present: same forever date, serious glow-up ✨</figcaption>
      </figure>

      <ol class="timeline">
        <li style="--c:#9b7bff">
          <span class="tl-dot">🔍</span>
          <p class="tl-ch">Chapter 1</p>
          <h4>The Hunt</h4>
          <p>Third year. Applications, online tests, interviews, and inbox refreshes every five minutes for emails that took forever to arrive. You prepared like your life depended on it, and somehow still had time to ask how my prep was going.</p>
        </li>
        <li style="--c:#ff9a3c">
          <span class="tl-dot">🎉</span>
          <p class="tl-ch">Chapter 2</p>
          <h4>Amazon. The Dream.</h4>
          <p>And then it happened. The company you had dreamed about said yes. I don't think I have ever been happier about someone else's news. I couldn't keep it in, so I told all of Instagram.</p>
          <figure class="photo tl-photo">
            <a href="media/day08-amazon.jpg" target="_blank" rel="noopener"><img src="media/day08-amazon.jpg" alt="Instagram story: My bestie got her dream company Amazon" loading="lazy" /></a>
          </figure>
        </li>
        <li style="--c:#8aa0b8">
          <span class="tl-dot">🌧️</span>
          <p class="tl-ch">Chapter 3</p>
          <h4>The Plot Twist</h4>
          <p>The internship didn't convert. I know how much that hurt, and how unfair it felt after everything you had put in. You were allowed to be sad, and you were. And then you did the most <i>you</i> thing ever: YOU GOT BACK UP.</p>
        </li>
        <li style="--c:#2f8fd8">
          <span class="tl-dot">💪</span>
          <p class="tl-ch">Chapter 4</p>
          <h4>HP: Keep Going</h4>
          <p>You didn't sit around waiting for the universe to apologise. You kept applying, kept preparing, and got into HP. Not a consolation prize. Proof that you don't stop.</p>
        </li>
        <li style="--c:#e7b416">
          <span class="tl-dot">🏆</span>
          <p class="tl-ch">Chapter 5</p>
          <h4>Full Circle</h4>
          <p>And then Amazon came back. Full-time, this time. The same door that closed on you opened again, because you never stopped knocking. Main character energy, honestly.</p>
          <figure class="photo tl-photo">
            <a href="media/day08-bangalore.jpg" target="_blank" rel="noopener"><img src="media/day08-bangalore.jpg" alt="Celebrating Shriya's full-time Amazon offer" loading="lazy" /></a>
          </figure>
        </li>
        <li style="--c:#ff5d8f" class="tl-final">
          <span class="tl-dot">🚀</span>
          <p class="tl-ch">Chapter 6 · Nov 2026</p>
          <h4>SDE II Unlocked</h4>
          <p>The much awaited promotion from SDE I to SDE II. And that too, on a weekend. xD</p>
          <p>Even your promotions refuse to follow normal working hours.</p>
        </li>
      </ol>

      <div class="letter">
        <p>Baby,</p>
        <p>I have watched you go through every single chapter of this, and I need you to know something: no offer letter has ever made me as proud as you have.</p>
        <p>Anyone can shine when things go their way. What I admire about you is what you do when they don't. When the internship didn't convert, you could have decided you weren't good enough. Instead, you picked yourself up, quietly, without any fuss, and kept going. And then you went and got the dream back anyway.</p>
        <p>The day you got into Amazon, I was so happy I couldn't sit still. I think I was more excited than you were. Not because of the name, but because I knew how badly you wanted it and how hard you had worked for it. Watching someone you love get exactly what they deserve is one of the best feelings in the world.</p>
        <p>So whatever comes next, a promotion, a new city, a new dream, or just a bad day at work, I'll be right here. Cheering the loudest, hyping you up, and reminding you of everything you have already pushed through.</p>
        <p class="pull">You keep going. It's one of my favourite things about you.</p>
        <p class="sign">Saako ♡</p>
      </div>`,
  },
  // DAY 9 — 15 Dec
  {
    title: "The HP + YB Prediction Department",
    html: `
      <div class="casefile">
        <span class="cf-tab">Case No. 895+5</span>
        <span class="cf-clip" aria-hidden="true"></span>
        <span class="cf-confidential">Confidential</span>
        <p class="cf-dept">SaaYa Bureau of Investigation · Prediction Department</p>
        <h3 class="cf-title">The Mysterious Mumbai IPL Trip</h3>
        <dl class="cf-rows">
          <dt>Suspect</dt><dd>Shriya</dd>
          <dt>Person of interest</dt><dd>YB</dd>
          <dt>Suspicious activity</dt><dd>A Mumbai trip for an IPL match. 🏏</dd>
          <dt>Initial statement</dt><dd class="cf-quote">"We're just friends."</dd>
          <dt>Investigator</dt><dd>Saako 🕵️‍♀️</dd>
          <dt>Times "just friends" was said</dt><dd><span class="redact">██████</span> (classified)</dd>
          <dt>Investigator's confidence</dt><dd>100% from day one</dd>
        </dl>
        <div class="cf-verdict">
          <p class="cf-verdict-h">Final verdict</p>
          <span class="cf-stamp">Saako was RIGHT</span>
        </div>
        <p class="cf-status">Case status: <b>CLOSED ✔</b></p>
      </div>
      <p class="big-line">I would like a formal apology for ever being doubted. 💅</p>
      <figure class="photo evil-eye-wrap">
        <div class="evil-eye">
          <a href="media/day09-yb.jpg" target="_blank" rel="noopener"><img src="media/day09-yb.jpg" alt="Shriya and YB, dressed up in black" loading="lazy" /></a>
        </div>
        <figcaption>Exhibit A. Nazar na lage. 🧿</figcaption>
      </figure>`,
  },
  // DAY 10 — 16 Dec (tap each card to reveal the winner)
  {
    title: "The Modern Family Award Ceremony",
    html: (() => {
      const A = [
        ["💃", "#ff5d8f", "The Gloria Pritchett Award", "for looking breathtaking without even trying", "Shriya",
          "Rolls out of bed camera-ready. The rest of us would like to file a formal complaint.", "media/day10-gloria.jpg", "50% 18%"],
        ["📋", "#2f8fd8", "The Claire Dunphy Award", "for managing approximately 47 responsibilities simultaneously", "Shriya",
          "Work, family, friends, life admin, and somehow still replying to my memes on time. Colour-coded, probably.", "media/day10-claire.jpg", "50% 68%"],
        ["🎢", "#ff9a3c", "The Phil Dunphy Award", "for chaotic adventures", "Shriya",
          "Says yes to the plan first and figures out the details later. Every adventure is better (and more chaotic) with her.", "media/day10-phil.jpg", "60% 20%"],
        ["🎭", "#9b7bff", "The Cam Tucker Award", "for dramatic flair", "Shriya",
          "Never just walks into a room. Makes an entrance. Every single time.", "media/day10-cam.jpg", "60% 25%"],
      ];
      const me = ["🌹", "#137366", "The Manny Delgado Award", "for being an old soul who feels everything a little too deeply", "Saako",
        "Also for producing 22 days of letters, certificates and case files. No regrets."];
      const card = ([emo, c, name, why, winner, cite, photo, pos]) => `
        <button type="button" class="mf-card" style="--c:${c}" aria-label="${name}: tap to reveal the winner">
          <span class="mf-face mf-front">
            <span class="mf-emo">✉️</span>
            <span class="mf-name">${name}</span>
            <span class="mf-why">${why}</span>
            <span class="mf-tap">And the award goes to… <b>tap to open</b></span>
          </span>
          <span class="mf-face mf-back" aria-hidden="true">
            ${photo ? `<img class="mf-photo" src="${photo}" alt="" loading="lazy" style="object-position:${pos}">` : `<span class="mf-emo">${emo}</span>`}
            <span class="mf-small">${photo ? emo + " " : ""}${name}</span>
            <span class="mf-winner">${winner}!</span>
            <span class="mf-cite">${cite}</span>
          </span>
        </button>`;
      return `
        <div class="mf">
          <p class="mf-kick">🏆 Live from the SaaYa living room 🏆</p>
          <p class="mf-intro">Five categories. Five sealed envelopes. Tap each one to find out who won.</p>
          <div class="mf-grid">${A.map(card).join("")}</div>
          <p class="mf-aside">And finally, because she cannot be allowed to win <i>every</i> category…</p>
          <div class="mf-grid one">${card(me)}</div>
          <p class="mf-foot">Thank you, thank you. I'd like to thank my best friend, without whom none of this chaos would be possible. 🎤</p>
        </div>`;
    })(),
    init(body) {
      body.querySelectorAll(".mf-card").forEach((b) =>
        b.addEventListener("click", () => {
          const open = b.classList.toggle("open");
          b.querySelector(".mf-back").setAttribute("aria-hidden", String(!open));
          b.querySelector(".mf-front").setAttribute("aria-hidden", String(open));
        })
      );
    },
  },
  // DAY 11 — 17 Dec
  {
    title: "The Second Home Agreement",
    html: (() => {
      const can = (x, y, r = 0) => `
        <g transform="translate(${x} ${y}) rotate(${r})">
          <rect x="-11" y="-22" width="22" height="44" rx="4" fill="#e41e2b"/>
          <rect x="-11" y="-22" width="22" height="5" rx="2" fill="#c9ccd1"/>
          <rect x="-11" y="17" width="22" height="5" rx="2" fill="#c9ccd1"/>
          <path d="M-11 4 Q -3 -6 4 2 T 11 -2" stroke="#fff" stroke-width="2.4" fill="none"/>
          <rect x="-8" y="-15" width="3" height="26" rx="1.5" fill="#fff" opacity=".35"/>
        </g>`;
      return `
      <div class="agreement">
        <p class="ag-kick">Official · Binding · Approved by Narayan household</p>
        <h3 class="ag-title">The Second Home Agreement</h3>
        <p class="ag-intro">This agreement is made between <b>the Bangalore household of Saako</b> and <b>Shriya</b>, effective since 2022 till forever.</p>
        <ol class="ag-clauses">
          <li><b>Address.</b> Saako's home in Bangalore is hereby declared Shriya's home too.</li>
          <li><b>Arrival.</b> Whenever Shriya wants. No prior notice required.</li>
          <li><b>Departure.</b> Whenever Shriya wants. Extensions strongly encouraged.</li>
          <li><b>Refreshments.</b> Aunty shall keep Coca-Cola cans in the fridge at all times, reserved exclusively for Shriya. 🥤</li>
          <li><b>Guest status.</b> Permanently revoked. She is family.</li>
          <li><b>Rankings.</b> Shriya is the <b>First Daughter</b> of the house. Saakshi has been demoted to <b>Second Daughter</b> in her own home. Appeals have been denied by Momo and Popo.</li>
        </ol>
        <div class="ag-signs">
          <div><span class="ag-sig">Shalini Aunty</span><span class="ag-role">Head of the Household ✓</span></div>
          <div><span class="ag-sig">Saako</span><span class="ag-role">Second Daughter (reluctantly) ✓</span></div>
          <div><button type="button" class="ag-sign-btn">✍️ Tap to sign</button><span class="ag-role">First Daughter</span></div>
        </div>
      </div>

      <div class="fridge-row">
        <figure class="fridge">
          <svg viewBox="0 0 220 300" role="img" aria-label="An open fridge stocked with red cola cans and a note saying it is reserved for Shriya">
            <rect x="20" y="10" width="140" height="280" rx="14" fill="#eef3f8" stroke="#c9d3de" stroke-width="3"/>
            <rect x="30" y="22" width="120" height="256" rx="8" fill="#fbfdff"/>
            <rect x="30" y="112" width="120" height="5" fill="#d7e2ec"/>
            <rect x="30" y="200" width="120" height="5" fill="#d7e2ec"/>
            ${can(50, 89)}${can(76, 89)}${can(102, 89)}${can(128, 89)}
            ${can(50, 177)}${can(76, 177)}${can(102, 177, 8)}
            <rect x="40" y="222" width="46" height="44" rx="6" fill="#ffd25e"/><rect x="94" y="230" width="46" height="36" rx="6" fill="#9be3c3"/>
            <path d="M160 18 L 210 40 L 210 282 L 160 290 Z" fill="#e3ebf3" stroke="#c9d3de" stroke-width="3"/>
            <rect x="196" y="120" width="5" height="60" rx="2.5" fill="#b3c0cc"/>
            <g transform="translate(64 30) rotate(-6)">
              <rect width="74" height="44" fill="#fff59a" stroke="#e8d76a"/>
              <text x="37" y="18" text-anchor="middle" font-family="Caveat, cursive" font-size="14" font-weight="700" fill="#3a1f52">Shriya's.</text>
              <text x="37" y="34" text-anchor="middle" font-family="Caveat, cursive" font-size="14" font-weight="700" fill="#3a1f52">Don't touch!</text>
            </g>
          </svg>
          <figcaption>Narayan's fridge, as it should be</figcaption>
        </figure>
        <figure class="polaroid" style="--tilt:3deg">
          <a href="media/day11-coke.jpg" target="_blank" rel="noopener"><img src="media/day11-coke.jpg" alt="Shriya drinking a can of Coke on the sofa" loading="lazy" /></a>
          <figcaption>First Daughter, enjoying her benefits 🥤</figcaption>
        </figure>
      </div>

      <div class="letter">
        <p>Baby,</p>
        <p>I don't think I've ever said this properly, but my home in Bangalore stopped being just mine a long time ago.</p>
        <p>It's yours too. You can arrive whenever you want, stay for as long as you want, and you never, ever have to feel like a guest. You don't need to ask, and you don't need a plan. Just come.</p>
        <p>Mumma keeps Coca-Cola cans in the fridge for you. Not for guests, not for me. For you. If that isn't proof of how loved you are in that house, I don't know what is.</p>
        <p>And let's be honest: at this point, you are the first daughter of the house. I have been quietly demoted to second daughter in my own home, and I'm surprisingly okay with it. (Mostly.)</p>
        <p class="pull">Some people have a second home. I have a second person who makes my home feel fuller.</p>
        <p>Come home soon. The Coke is waiting.</p>
        <p class="sign">Saako ♡</p>
      </div>`;
    })(),
    init(body) {
      const KEY = "saaya-agreement-signed";
      const btn = body.querySelector(".ag-sign-btn");
      const sign = (animate) => {
        const s = document.createElement("span");
        s.className = "ag-sig" + (animate ? " fresh" : "");
        s.textContent = "Shriya";
        btn.replaceWith(s);
        s.nextElementSibling.textContent = "First Daughter ✓";
      };
      let signed = false;
      try { signed = localStorage.getItem(KEY) === "1"; } catch (e) {}
      if (signed) return sign(false);
      btn.addEventListener("click", () => {
        try { localStorage.setItem(KEY, "1"); } catch (e) {}
        sign(true);
      });
    },
  },
  // DAY 12 — 18 Dec
  {
    title: "The Naina Hostel Heist",
    html: (() => {
      const bulbs = [40, 80, 120, 160, 200].map((y) => `<circle cx="52" cy="${y}" r="9" fill="#fff6c9" stroke="#111" stroke-width="3"/><circle cx="208" cy="${y}" r="9" fill="#fff6c9" stroke="#111" stroke-width="3"/>`).join("");
      const makeup = `
        <svg viewBox="0 0 260 325" role="img" aria-label="Drawing of a vanity mirror with makeup brushes and lipstick">
          <defs>
            <pattern id="c12dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2.2" fill="#ff8fc2"/></pattern>
          </defs>
          <rect width="260" height="325" fill="#ffd1e6"/>
          <rect width="260" height="325" fill="url(#c12dots)" opacity=".55"/>
          <g stroke="#ff4fa0" stroke-width="3" opacity=".5">
            <path d="M130 120 L10 0 M130 120 L250 0 M130 120 L0 140 M130 120 L260 150"/>
          </g>
          <rect x="62" y="28" width="136" height="186" rx="62" fill="#bfe9ff" stroke="#111" stroke-width="5"/>
          <path d="M84 70 Q110 40 140 46" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".8"/>
          ${bulbs}
          <rect x="20" y="226" width="220" height="16" rx="4" fill="#c58b5a" stroke="#111" stroke-width="4"/>
          <rect x="30" y="242" width="200" height="83" fill="#e2a979" stroke="#111" stroke-width="4"/>
          <g transform="translate(62 228) rotate(-18)">
            <rect x="-6" y="-58" width="12" height="44" rx="3" fill="#111"/>
            <rect x="-7" y="-16" width="14" height="10" fill="#d9b44a" stroke="#111" stroke-width="2"/>
            <path d="M-9 -58 Q0 -92 9 -58 Z" fill="#f3b07c" stroke="#111" stroke-width="3"/>
          </g>
          <g transform="translate(92 228) rotate(10)">
            <rect x="-4" y="-50" width="8" height="40" rx="3" fill="#ff4fa0" stroke="#111" stroke-width="2"/>
            <path d="M-6 -50 Q0 -74 6 -50 Z" fill="#7a4a2a" stroke="#111" stroke-width="3"/>
          </g>
          <g transform="translate(196 226)">
            <rect x="-12" y="-26" width="24" height="26" rx="3" fill="#d9b44a" stroke="#111" stroke-width="3"/>
            <rect x="-9" y="-50" width="18" height="24" fill="#e0115f" stroke="#111" stroke-width="3"/>
            <path d="M-9 -50 L9 -62 L9 -50 Z" fill="#e0115f" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
          </g>
          <g transform="translate(150 222)">
            <ellipse cx="0" cy="0" rx="26" ry="8" fill="#f6c8a8" stroke="#111" stroke-width="3"/>
            <ellipse cx="0" cy="-3" rx="15" ry="4" fill="#e9a07c"/>
          </g>
          <g fill="#fff" stroke="#111" stroke-width="2.5">
            <path d="M28 70 l5 12 12 5 -12 5 -5 12 -5 -12 -12 -5 12 -5z"/>
            <path d="M226 252 l4 9 9 4 -9 4 -4 9 -4 -9 -9 -4 9 -4z"/>
            <path d="M118 270 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3z"/>
          </g>
        </svg>`;
      const panel = (cls, inner) => `<figure class="cx-panel ${cls}">${inner}</figure>`;
      return `
      <div class="comic">
        <div class="cx-cover">
          <span class="cx-issue">Issue #12 · Farewell Special</span>
          <h3 class="cx-title">THE NAINA<br>HOSTEL HEIST</h3>
          <span class="cx-price">Rated: Extremely Illegal 🚨</span>
        </div>

        <div class="cx-grid">
          ${panel("wide p1", `
            <img src="media/day12-arrives.jpg" alt="Shriya with Naina at night" loading="lazy">
            <span class="cx-nar tl">The night before farewell…</span>
            <span class="cx-bubble br">The artist has arrived. 💄</span>`)}
          ${panel("p2", `
            <img src="media/day12-hostel.jpg" alt="Four girls inside the hostel room" loading="lazy">
            <span class="cx-nar tl">Inside the hostel…</span>
            <span class="cx-bubble bl">Act normal. ACT. NORMAL. 🤫</span>`)}
          ${panel("p3 drawn", `
            ${makeup}
            <span class="cx-nar tl">The makeup session</span>
            <span class="cx-sfx s1">DAB!</span>
            <span class="cx-sfx s2">BLEND!</span>
            <span class="cx-bubble bl">Don't. Move. 🖌️</span>`)}
          ${panel("p4", `
            <img src="media/day12-saree.jpg" alt="Shriya in the gold and white saree with Saako and a friend" loading="lazy">
            <span class="cx-nar tl">Farewell day.</span>
            <span class="cx-sfx s3">GASP!</span>
            <span class="cx-bubble bl">Is that… gold AND white?! 😱</span>`)}
          ${panel("p5 reveal", `
            <img src="media/day12-apsara.jpg" alt="Shriya posing in the gold and white saree" loading="lazy">
            <span class="cx-nar tl gold">The final reveal</span>
            <span class="cx-banner">✨ APSARA MODE: ACTIVATED ✨</span>`)}
        </div>

        <figure class="cx-credits">
          <img src="media/day12-cast.jpg" alt="The whole farewell group together" loading="lazy">
        </figure>

        <p class="cx-end">A criminal operation that resulted in one extremely beautiful apsara.</p>
      </div>`;
    })(),
  },
  // DAY 13 — 19 Dec
  {
    title: "Delhi: The Extended Universe",
    html: (() => {
      const page = (cls, emo, stamp, title, text) => `
        <article class="sb-page ${cls}">
          <span class="sb-tape"></span>
          <span class="sb-sticker" aria-hidden="true">${emo}</span>
          <span class="sb-stamp">${stamp}</span>
          <h4>${title}</h4>
          <p>${text}</p>
        </article>`;
      return `
      <div class="scrapbook">
        <div class="sb-ticket">
          <div class="sb-t-main">
            <p class="sb-t-kick">SaaYa Airways · Boarding pass</p>
            <div class="sb-route"><b>BLR</b><span>✈︎ - - - - - -</span><b>DEL</b></div>
            <div class="sb-t-rows">
              <span><small>Passengers</small>Ro &amp; Ko</span>
              <span><small>Class</small>Chaos</span>
              <span><small>Gate</small>Aerocity</span>
            </div>
          </div>
          <div class="sb-t-stub"><small>Seat</small><b>Always together</b></div>
        </div>

        <p class="sb-head">✂️ the Delhi files: a scrapbook</p>

        <div class="sb-grid">
          ${page("r1", "🤸‍♀️", "BOING!", "The Trampoline Park", "Two grown women. One trampoline park. Zero dignity left by the end. Recommended by both of us, 10/10.")}
          ${page("r2", "🍽️", "SPOTTED", "32 Avenue", "Fairy lights, good food, even better gossip. We'd have stayed there all night if we could.")}
          ${page("r3", "✈️", "LANDED", "Aerocity", "Where planes take off and our plans fall apart in the best way.")}
          ${page("r4", "🚙", "VROOM", "The Thar", "Windows down, music up. Main character energy, fully activated.")}
          ${page("r5 scary", "🛺", "SURVIVED", "The Scary Auto-Rickshaw Incident", "We don't talk about it. We just hold hands and say a quiet thank you to the universe.")}
          ${page("r6", "🗺️", "MISC.", "All the Random Delhi Adventures", "The detours, the snacks, the plans made and cancelled in five minutes. Every bit of it went straight into the SaaYa archives.")}
        </div>

        <div class="sb-case">
          <span class="sb-pin p1"></span><span class="sb-pin p2"></span>
          <p class="sb-case-kick">⚠️ Unfinished Business ⚠️</p>
          <h4 class="sb-case-title">SAROJINI NAGAR</h4>
          <dl class="sb-case-rows">
            <div><dt>Case status</dt><dd class="open">🔴 OPEN · UNRESOLVED</dd></div>
            <div><dt>Location</dt><dd>Sarojini Nagar Market, New Delhi</dd></div>
            <div><dt>Times visited together</dt><dd>0</dd></div>
            <div><dt>Bargains missed</dt><dd>Incalculable</dd></div>
            <div><dt>Equipment required</dt><dd>Comfy shoes, cash, a tote bag, zero shame while bargaining</dd></div>
            <div><dt>Risk of getting lost</dt><dd>Extremely high (for both)</dd></div>
          </dl>
          <div class="sb-case-check"><span class="sb-box" aria-hidden="true"></span> Case closed <small>(can only be ticked in person)</small></div>
          <span class="sb-case-stamp">To be closed on<br>the next visit</span>
        </div>

        <p class="big-line">Delhi, you were fun. But we're not done with you yet. 🛍️</p>
      </div>`;
    })(),
  },
  // DAY 14 — 20 Dec
  {
    title: "Dadi's Sona Munda Certification",
    html: `
      <div class="cert">
        <div class="cert-inner">
          <span class="cert-corner tl"></span><span class="cert-corner tr"></span><span class="cert-corner bl"></span><span class="cert-corner br"></span>
          <p class="cert-org">The Dadi &amp; Saako Board of Sona Munda Affairs</p>
          <h3 class="cert-title">Certificate</h3>
          <p class="cert-of">of Official Sona Munda Status</p>
          <figure class="cert-photo"><img src="media/day14-sid.jpg" alt="Sidharth Malhotra in red aviator sunglasses" loading="lazy"></figure>
          <p class="cert-small">This is to certify that</p>
          <p class="cert-name">Sidharth Malhotra</p>
          <p class="cert-small">is hereby awarded the official title of</p>
          <p class="cert-award">"Sona Munda"</p>
          <p class="cert-small">as unanimously approved by Dadi and Saako.</p>
          <p class="cert-note">Vote count: 2 – 0. Shriya was not consulted, as two strong votes favoured him already.</p>
          <div class="cert-foot">
            <div class="cert-sig"><span class="cert-sign">Dadi</span><span>Chief Sona Munda Inspector</span></div>
            <div class="cert-seal" aria-hidden="true"><span>DADI<br>APPROVED<br>✓</span></div>
            <div class="cert-sig"><span class="cert-sign">Saako</span><span>Co-signatory &amp; Witness</span></div>
          </div>
          <p class="cert-id">Certificate No. SM-2025-DEL · Valid forever · Non-transferable</p>
        </div>
      </div>

      <div class="letter">
        <p>Baby,</p>
        <p>If someone asked me about the best day of my 2025 Delhi trip, I wouldn't even need to think. It was the day we went to visit Dadi.</p>
        <p>Dadi with her hidden closet, pulling out Too Yumm papdi chaat like it was a state secret she had been saving just for us. Sitting there, munching away, while she told us story after story.</p>
        <p>And the anecdotes! All the mischief you and Naina got up to, which Dadi narrated with the most expressive face, voice modulation. I laughed so much. I learnt more about you in that one afternoon than in some whole years. And now I have material. Lots of it. 😌</p>
        <p>Somewhere between the snacks and the stories, the most important ruling of the trip was also passed: Sidharth Malhotra is a "Sona Munda". Unanimously. No appeals allowed.</p>
        <p class="pull">Some afternoons are just afternoons. That one felt like being let into the warmest corner of your world.</p>
        <p>Dadi has sent you the biggest hug through me today 🤗😇</p>
        <p class="sign">Saako ♡</p>
      </div>`,
  },
  // DAY 15 — 21 Dec
  {
    title: "The Brooklyn Bridge Episode",
    html: `
      <figure class="ny-hero">
        <img src="media/day15-skyline.jpg" alt="Shriya and Saako hugging on the Brooklyn Bridge at sunset, with the Manhattan skyline behind" loading="lazy">
        <figcaption>
          <span class="ny-coords">40.7061° N · 73.9969° W</span>
          <span class="ny-place">Brooklyn Bridge, New York</span>
          <span class="ny-sub">two days · one bridge · zero chill</span>
        </figcaption>
      </figure>

      <div class="letter">
        <p>Baby,</p>
        <p>For two days in New York, I felt more alive than I had in a really long time.</p>
        <p>I had gotten so used to being far from home that I'd stopped noticing how much I missed it. Then you came. The moment I saw you, the moment I finally got to hug you, something in me just settled. Suddenly this huge, loud, busy city didn't feel big anymore. It felt like home.</p>
        <p>We walked, we ate, we laughed at nothing, and I kept looking over at you just to make sure you were really there beside me.</p>
      </div>

      <div class="ny-ecg" role="img" aria-label="A heart rate monitor showing a racing heartbeat at the Brooklyn Bridge">
        <div class="ny-ecg-top">
          <span>♥ Heart rate monitor</span>
          <span class="ny-live">● LIVE · Brooklyn Bridge</span>
        </div>
        <svg viewBox="0 0 600 90" preserveAspectRatio="none" aria-hidden="true">
          <path class="ny-ecg-line" d="M0 50 H60 L72 50 L80 20 L90 80 L100 8 L112 70 L120 50 H190 L202 50 L210 22 L220 80 L230 4 L242 72 L250 50 H320 L332 50 L340 18 L350 84 L360 2 L372 74 L380 50 H450 L462 50 L470 20 L480 82 L490 6 L502 70 L510 50 H600"/>
        </svg>
        <div class="ny-ecg-bottom">
          <span class="ny-bpm">███ <small>bpm</small></span>
          <span class="ny-ecg-note">Classified. Only one person on earth knows this number: <b>Shriya</b>.</span>
        </div>
      </div>

      <div class="letter">
        <p>You're the only one who knows what my heart rate looks like when I'm standing on the Brooklyn Bridge. Not because I told you, but because you were standing right there next to me, holding on, while it happened.</p>
        <p>And then you had to leave.</p>
        <p>I had been away from home for so long and I had never really felt homesick. Not properly. But the moment it hit me that you were leaving, I cried. ON A NEW YORK STREET. In front of the whole of New York. 😭 Not my most dignified moment, but probably my most honest one.</p>
      </div>

      <figure class="polaroid ny-pol">
        <img src="media/day15-bridge.jpg" alt="Shriya and Saako hugging on the Brooklyn Bridge walkway" loading="lazy">
        <figcaption>refusing to let go, as usual 🌉</figcaption>
      </figure>

      <div class="letter">
        <p>That's when I understood: the city didn't feel like home because of the skyline, or the bridge, or the lights. It felt like home because you were in it.</p>
        <p>That's just what you do. A hostel room in Vellore, my house in Bangalore, a bridge in New York. Wherever you are, it feels like home. And wherever you are, that's where I want to be.</p>
        <p class="pull">I don't know how many cities we'll live in, how many flights we'll take or how many years will pass. But I hope I never have to imagine a life where you aren't part of it.</p>
        <p class="sign">Saako ♡</p>
      </div>`,
  },
  // DAY 16 — 22 Dec
  {
    title: "The SaaYa Bollywood Club",
    html: (() => {
      const perks = [
        ["🚂", "Chennai Express Travel Privilege", `All trains, flights, road trips and spontaneous adventures are automatically approved. Gokarna is already on the schedule.<span class="bc-slogan">Official slogan: "READY STEADY PO!"</span>`],
        ["💃", "Welcome-Level Drama Privilege", "Unlimited dramatic entrances, exaggerated facial expressions, unnecessary commentary and the right to turn every minor inconvenience into a blockbuster."],
        ["🧮", "Hera Pheri Financial Department", "All calculations must be approved by the mathematics department. Unfortunately, the department is currently headed by the person responsible for 895+5=890."],
        ["🕵️‍♀️", "Bhool Bhulaiyaa Investigation Unit", "Unlimited access to the SaaYa detective agency. Suspicious behaviour, mysterious outings, unexplained silences and questionable relationship developments will be investigated thoroughly."],
        ["🍿", "Housefull Entertainment Privilege", "No meal shall be consumed without background entertainment. Brainrot Bollywood, terrible movies and repeated rewatches are compulsory."],
        ["📞", "Emotional Support Express", "Unlimited access to Ko for rants, gossip, celebrations, breakdowns, overthinking and absolutely nothing in particular."],
        ["🏡", "The Bangalore Second-Home Privilege", "Permanent access to the Bangalore residence, including the Coca-Cola supply maintained by management. No booking required. No checkout time."],
        ["🌍", "The International Blockbuster Clause", "Membership remains valid across Bangalore, Delhi, New York, and every other location life decides to send us."],
        ["🎭", "The Forever Co-Star Clause", "No member may replace, abandon or recast the other. All future life events must include the original co-star."],
      ];
      const terms = [
        `"Ew, David!" may be replaced by any Bollywood dialogue appropriate to the situation.`,
        "Members must respond to important gossip with appropriate levels of shock.",
        "All important life updates must be shared with the other member.",
        `The phrase "I'm fine" is not legally binding.`,
        "All disagreements must be resolved through food, gossip or a three-hour phone call.",
        "Sarojini Nagar shopping remains pending.",
        "This membership cannot be cancelled, refunded, transferred or terminated.",
      ];
      const bulbs = `<span class="bc-bulbs" aria-hidden="true">${"<i></i>".repeat(14)}</span>`;
      return `
      <p class="ep-sub">🎬 Tap the card to flip it.</p>
      <div class="bc-wrap">
        <button class="bc" type="button" aria-label="SaaYa Bollywood Club membership card. Tap to flip">
          <span class="bc-inner">
            <span class="bc-face bc-front">
              ${bulbs}
              <span class="bc-club">🎬 The SaaYa Bollywood Club</span>
              <span class="bc-kind">Official Lifetime Membership Card</span>
              <span class="bc-rows">
                <span><small>Member name</small>RO (SHRIYA)</span>
                <span><small>Stage name</small>RO BABY</span>
                <span><small>Membership ID</small>895+5=890</span>
                <span><small>Member since</small>2019</span>
                <span class="full"><small>Validity</small>JANAM JANAM TAK</span>
              </span>
              <span class="bc-flip">tap to flip ↻</span>
            </span>
            <span class="bc-face bc-back">
              ${bulbs}
              <span class="bc-desig-h">Designation</span>
              <span class="bc-desig">Co-Founder, Chief Drama Officer &amp; Permanent Partner in Crime</span>
              <span class="bc-issued"><small>Issued by</small>SAAYA PRODUCTIONS™</span>
              <span class="bc-sign"><span class="bc-sig">Ko</span><small>Founder, CEO &amp; Permanent Co-Star</small></span>
            </span>
          </span>
        </button>
      </div>

      <div class="bc-congrats">
        <p class="bc-congrats-h">🎉 Congratulations, Ro! 🎉</p>
        <p>After reviewing eight years of friendship, countless hours of gossip, questionable mathematical calculations, dramatic life updates and several blockbuster-level adventures, you have officially been selected for lifetime membership in the SaaYa Bollywood Club.</p>
        <p>Your membership comes with absolutely no responsibilities, unlimited privileges and one very clingy co-founder.</p>
      </div>

      <div class="bc-perks">
        <p class="bc-sec-h">⭐ Your Exclusive Privileges ⭐</p>
        <ol>
          ${perks.map(([e, t, d], k) => `<li><span class="bc-num">${k + 1}</span><span class="bc-emo" aria-hidden="true">${e}</span><div><b>${t}</b><p>${d}</p></div></li>`).join("")}
        </ol>
      </div>

      <div class="bc-terms">
        <p class="bc-terms-h">Terms &amp; Conditions</p>
        <ul>${terms.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>

      <div class="bc-final">
        <p class="bc-sec-h">Final Declaration</p>
        <p>Some friendships are made in heaven.</p>
        <p>Ours began in a hostel, survived online classes, crossed cities and oceans, and somehow still hasn't run out of things to talk about.</p>
        <p>Eight years later, you're still my favourite co-star.</p>
        <div class="bc-marquee">${bulbs}<span>PICTURE ABHI BAAKI HAI, RO!</span>${bulbs}</div>
        <p class="bc-love">With love, drama and a lifetime contract,</p>
        <p class="bc-final-sign"><span class="bc-sig">Ko</span><b>KO (SAAKO)</b><small>Founder, CEO &amp; Permanent Co-Star<br>SAAYA PRODUCTIONS™</small></p>
        <p class="bc-end">RO + KO = SAAYA FOREVER ❤️</p>
      </div>`;
    })(),
    init(body) {
      const card = body.querySelector(".bc");
      card.addEventListener("click", () => card.classList.toggle("flipped"));
    },
  },
  // DAY 17 — 23 Dec
  {
    title: "Aise Na Jao Piya",
    html: `
      <p class="ep-sub">🎧 Sound on for this one.</p>

      <div class="mx-card">
        <div class="mx-top">
          <div class="mx-vinyl" aria-hidden="true"><span></span></div>
          <div class="mx-info">
            <p class="mx-now">Now playing · on loop</p>
            <p class="mx-song">Aise Na Jao Piya</p>
            <p class="mx-range">Raanjhan · Do Patti · 1:23 → 1:46, forever</p>
            <button class="mx-btn" type="button">▶ Play our song</button>
          </div>
        </div>
        <div class="mx-video"><div class="mx-player"></div></div>
      </div>

      <figure class="polaroid mx-pol">
        <img src="media/day17-oia.jpg" alt="Shriya and Saako smiling together at a restaurant at night" loading="lazy">
        <figcaption>the last photo before the emotional damage 🥲</figcaption>
      </figure>

      <div class="letter">
        <p>Baby,</p>
        <p>I knew that goodbye was going to be hard. I just didn't know how hard.</p>
        <p>So I did the only thing I could think of: I planned a little surprise. A bunch of flowers and a letter.</p>
        <p>But not real flowers. Real flowers are beautiful, but they wilt in a few days, and then they're gone. I didn't want to give you something that would disappear the moment I left. So I gave you flowers made of tiny blocks, built piece by piece. Flowers that will never wilt, never fade and never need watering. Just like us.</p>
      </div>

      <figure class="polaroid mx-pol tilt">
        <img src="media/day17-flowers.jpg" alt="A bouquet of building-block flowers: pink tulips, a blue hydrangea and white daisies" loading="lazy">
        <figcaption>flowers that will never wilt 💐</figcaption>
      </figure>

      <div class="letter">
        <p>And of course, you would not let me give you the flowers and the letter without playing this exact part of the song first. So there we were: the song playing, me standing there with the flowers and the letter, both of us already on the edge of tears. (Which is exactly why it's playing for you right now. 🥲)</p>
        <p>The letter had everything I knew I wouldn't be able to say out loud without crying. (I cried anyway.)</p>
        <p>I still remember that moment. Our faces said everything. I could see, right there, how much you were going to miss me. And honestly, that moment meant more to me than I can put into words. Because the only thing harder than leaving is leaving someone you know will feel the empty space you left behind.</p>
        <p class="pull">Every time you look at those flowers, I hope you remember: some things are built to last. We are one of them.</p>
        <p>Distance can change our addresses. It will never change us.</p>
        <p class="sign">Saako ♡</p>
      </div>`,
    init(body) {
      const VID = "lBvbNxiVmZA", START = 83, END = 106;
      const card = body.querySelector(".mx-card"), btn = body.querySelector(".mx-btn"), mount = body.querySelector(".mx-player");
      let player = null, ready = false, playing = false, timer = null;
      let muted = false;
      try { muted = localStorage.getItem("bday-muted") === "1"; } catch (e) {}

      const setUI = (p) => { playing = p; card.classList.toggle("playing", p); btn.textContent = p ? "❚❚ Pause" : "▶ Play our song"; };
      const guard = () => {
        clearInterval(timer);
        timer = setInterval(() => {
          if (!document.body.contains(card)) return cleanup();
          try { const t = player.getCurrentTime(); if (t >= END - 0.3 || t < START - 1) player.seekTo(START, true); } catch (e) {}
        }, 250);
      };
      const cleanup = () => {
        clearInterval(timer); obs.disconnect();
        try { player && player.destroy(); } catch (e) {}
      };
      const make = () => {
        player = new YT.Player(mount, {
          videoId: VID, width: "100%", height: "100%",
          playerVars: { start: START, end: END, autoplay: muted ? 0 : 1, playsinline: 1, rel: 0, controls: 1 },
          events: {
            onReady: (e) => { ready = true; if (!muted) e.target.playVideo(); },
            onStateChange: (e) => {
              if (e.data === YT.PlayerState.ENDED) { e.target.seekTo(START, true); e.target.playVideo(); return; }
              setUI(e.data === YT.PlayerState.PLAYING);
              if (e.data === YT.PlayerState.PLAYING) guard();
            },
          },
        });
      };

      if (window.YT && window.YT.Player) make();
      else {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { if (prev) prev(); if (document.body.contains(card)) make(); };
        if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
          const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s);
        }
      }

      btn.addEventListener("click", () => {
        if (!ready) return;
        if (playing) player.pauseVideo();
        else { try { const t = player.getCurrentTime(); if (t < START || t >= END - 0.3) player.seekTo(START, true); } catch (e) {} player.playVideo(); }
      });

      // stop the music when the episode is closed or replaced
      const modal = document.getElementById("modal");
      const obs = new MutationObserver(() => {
        if (!document.body.contains(card)) return cleanup();
        if (modal.hidden && ready) { try { player.pauseVideo(); } catch (e) {} }
      });
      obs.observe(modal, { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
    },
  },
  // DAY 18 — 24 Dec
  {
    title: "The SaaYa Friendship Wrapped",
    html: (() => {
      // [theme, kicker, big, label, sub]
      const S = [
        ["w-intro", "Your 2026 Wrapped", "SaaYa<br>Wrapped", "is finally here 🎁", "Let's look back at what the last 7+ years of Shriya&nbsp;×&nbsp;Saako sounded like. Tap to start →"],
        ["w-pink", "Friendship duration", "7+", "years of friendship", "That's 2,500+ days of being stuck with each other. Zero complaints filed. (Okay, a few. All dismissed.)"],
        ["w-green", "Total talk time", "∞", "countless hours of yapping", "We tried counting the minutes. The calculator gave up and asked to be left alone."],
        ["w-purple", "Your top movie", "#1", "Tu Jhoothi Main Makkaar", "A mandatory watch whenever we meet, because we need each other to handle THAT amount of cringe. 🎬"],
        ["w-orange", "Your top genre", "🎬", "Bollywood drama", "With Punjabi songs Saako “tolerated” coming in at a strong #2."],
        ["w-blue", "Inside jokes created", "1,000+", "inside jokes", "Not a single one of them can be explained to anyone else. 🤫"],
        ["w-red", "Distance report", "0", "successful attempts at staying away from each other", "Distance tried. Distance lost. 💅"],
        ["w-orange", "Nani-certified title", "👵", "“Pakki waali dost”", "Saako's nani calls Shriya “pakki waali dost”. Nani has spoken. The matter is closed. 💛"],
        ["w-yellow", "Most repeated order", "☕ + 🍫", "1 iced coffee, 1 cold chocolate", "Same order, every single time. Consistency is our love language."],
        ["w-teal", "Voice notes", "5 min", "average voice note length", "Average useful content: 10 seconds. The rest: pure, premium yapping. 🎙️"],
        ["w-pink", "Most rewatched show", "📺", "Modern Family", "Mandatory background entertainment during every meal. No exceptions."],
        ["w-dark", "Open cases", "1", "Sarojini Nagar", "Status: unresolved. To be closed on the next visit. 🛍️"],
        ["w-green", "Coming soon", "1", "future group trip", "Gokarna, loading… 🏖️"],
        ["w-gold", "Final count", "∞", "reasons to be grateful", "And every single one of them is you. 💛"],
      ];
      // [youtube id, start second, song · film (year)] — one per slide, last one is the summary
      const M = [
        ["jCEdTq3j-0U", 30, "Gallan Goodiyaan · Dil Dhadakne Do (2015)"],
        ["AsguumsKgBI", 25, "Tera Yaar Hoon Main · Sonu Ke Titu Ki Sweety (2018)"],
        ["9coA7bcpJII", 10, "Dil Chahta Hai · Dil Chahta Hai (2001)"],
        ["7TITTxxtA88", 35, "Show Me The Thumka · Tu Jhoothi Main Makkaar (2023)"],
        ["2wn3RHVpfxE", 20, "Kabhi Khushi Kabhie Gham · K3G (2001)"],
        ["II2EO3Nw4m0", 25, "Badtameez Dil · Yeh Jawaani Hai Deewani (2013)"],
        ["g0eO74UmRBs", 40, "Kal Ho Naa Ho · Kal Ho Naa Ho (2003)"],
        ["udra3Mfw2oo", 20, "London Thumakda · Queen (2014)"],
        ["6vKucgAeF_Q", 30, "Matargashti · Tamasha (2015)"],
        ["-sWXx1mbgtU", 25, "Kar Gayi Chull · Kapoor & Sons (2016)"],
        ["WRSeV_27z6k", 60, "Say Shava Shava · K3G (2001)"],
        ["ph4i-C8UC1w", 30, "Kala Chashma · Baar Baar Dekho (2016)"],
        ["fdubeMFwuGs", 25, "Ilahi · Yeh Jawaani Hai Deewani (2013)"],
        ["n0PoVxBMUyE", 25, "Jaane Kyun · Dostana (2008)"],
        ["yDv0WSgXJVg", 30, "Señorita · Zindagi Na Milegi Dobara (2011)"],
      ];
      const mus = (i) => `data-vid="${M[i][0]}" data-start="${M[i][1]}" data-song="${M[i][2]}"`;
      const summary = [
        ["7+", "years"], ["∞", "hours of yapping"], ["1,000+", "inside jokes"], ["0", "days truly apart"],
        ["1", "future group trip"], ["∞", "reasons to be grateful"],
      ];
      const slide = ([t, k, b, l, s], i) => `
        <section class="w-slide ${t}${i === 0 ? " on" : ""}" aria-hidden="${i === 0 ? "false" : "true"}" ${mus(i)}>
          <span class="w-blob a"></span><span class="w-blob b"></span>
          <p class="w-kick">${k}</p>
          <p class="w-big">${b}</p>
          <p class="w-label">${l}</p>
          <p class="w-sub">${s}</p>
        </section>`;
      const last = `
        <section class="w-slide w-summary" aria-hidden="true" ${mus(M.length - 1)}>
          <p class="w-kick">Shriya × Saako · 2019 → forever</p>
          <p class="w-sum-title">SaaYa Wrapped</p>
          <div class="w-sum-grid">${summary.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("")}</div>
          <div class="w-sum-rows">
            <div><small>Top movie</small>Tu Jhoothi Main Makkaar</div>
            <div><small>Top genre</small>Bollywood drama</div>
            <div><small>Nani-certified title</small>Pakki waali dost 👵</div>
            <div><small>Friendship aura</small>Main character energy ✨</div>
            <div><small>Listening personality</small>The Professional Yapper 🗣️</div>
          </div>
          <button class="w-replay" type="button">↺ Replay</button>
        </section>`;
      const total = S.length + 1;
      return `
      <p class="ep-sub">🎧 Sound on! Every slide has its own song. Tap the right side to go forward, the left side to go back.</p>
      <div class="wrapped" data-total="${total}">
        <div class="w-bars">${Array.from({ length: total }, (_, i) => `<span class="${i === 0 ? "on" : ""}"><i></i></span>`).join("")}</div>
        <div class="w-stage">
          ${S.map(slide).join("")}
          ${last}
          <button class="w-sound" type="button" aria-label="Turn sound off">🔊</button>
          <p class="w-now" aria-live="polite"><span class="w-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="w-now-t"></span></p>
          <div class="w-audio" aria-hidden="true"><div class="w-player"></div></div>
          <button class="w-nav prev" type="button" aria-label="Previous"></button>
          <button class="w-nav next" type="button" aria-label="Next"></button>
        </div>
      </div>`;
    })(),
    init(body) {
      const root = body.querySelector(".wrapped");
      const slides = [...root.querySelectorAll(".w-slide")];
      const bars = [...root.querySelectorAll(".w-bars span")];
      let i = 0;
      const nowT = root.querySelector(".w-now-t"), soundBtn = root.querySelector(".w-sound");
      let player = null, ready = false, soundOn = true;
      try { soundOn = localStorage.getItem("bday-muted") !== "1"; } catch (e) {}
      const paintSound = () => { soundBtn.textContent = soundOn ? "🔊" : "🔇"; soundBtn.setAttribute("aria-label", soundOn ? "Turn sound off" : "Turn sound on"); root.classList.toggle("muted", !soundOn); };
      const play = () => {
        const s = slides[i];
        nowT.textContent = s.dataset.song;
        if (!ready || !soundOn) return;
        try { player.loadVideoById({ videoId: s.dataset.vid, startSeconds: +s.dataset.start }); } catch (e) {}
      };
      const make = () => {
        const s = slides[i];
        player = new YT.Player(root.querySelector(".w-player"), {
          videoId: s.dataset.vid, width: "100%", height: "100%",
          playerVars: { start: +s.dataset.start, autoplay: soundOn ? 1 : 0, playsinline: 1, rel: 0, controls: 0 },
          events: {
            onReady: () => { ready = true; play(); },
            onStateChange: (e) => { root.classList.toggle("playing", e.data === YT.PlayerState.PLAYING); },
          },
        });
      };
      if (window.YT && window.YT.Player) make();
      else {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { if (prev) prev(); if (document.body.contains(root)) make(); };
        if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
          const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(sc);
        }
      }
      soundBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        soundOn = !soundOn; paintSound();
        if (!ready) return;
        if (soundOn) play(); else { try { player.pauseVideo(); } catch (err) {} }
      });
      paintSound();
      const modal = document.getElementById("modal");
      const obs = new MutationObserver(() => {
        if (!document.body.contains(root)) { obs.disconnect(); try { player && player.destroy(); } catch (e) {} return; }
        if (modal.hidden && ready) { try { player.pauseVideo(); } catch (e) {} }
      });
      obs.observe(modal, { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
      const show = (n) => {
        i = Math.max(0, Math.min(slides.length - 1, n));
        slides.forEach((s, k) => { s.classList.toggle("on", k === i); s.setAttribute("aria-hidden", k === i ? "false" : "true"); });
        bars.forEach((b, k) => { b.classList.toggle("done", k < i); b.classList.toggle("on", k === i); });
        root.classList.toggle("at-end", i === slides.length - 1);
        play();
      };
      root.querySelector(".w-nav.next").addEventListener("click", () => show(i + 1));
      root.querySelector(".w-nav.prev").addEventListener("click", () => show(i - 1));
      root.querySelector(".w-replay").addEventListener("click", (e) => { e.stopPropagation(); show(0); });
      root.tabIndex = 0;
      root.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); show(i + 1); }
        if (e.key === "ArrowLeft") { e.preventDefault(); show(i - 1); }
      });
      show(0);
    },
  },
  // DAY 19 — 25 Dec
  {
    title: "The Future Godmother Application",
    html: (() => {
      const req = (items) => `<ul class="gm-checks">${items.map((t) => `<li><span class="gm-box" aria-hidden="true">✓</span>${t}</li>`).join("")}</ul>`;
      const field = (label, value) => `<div class="gm-field"><span class="gm-label">${label}</span><span class="gm-value">${value}</span></div>`;
      return `
      <p class="ep-sub">📋 Two forms today. One for you to accept, one for you to approve.</p>

      <div class="gm-form">
        <div class="gm-head">
          <span class="gm-seal" aria-hidden="true">👶</span>
          <div>
            <p class="gm-dept">SaaYa Department of Future Family Affairs</p>
            <p class="gm-formno">Form No. GM-001 · Strictly Confidential</p>
          </div>
        </div>
        <h3 class="gm-title">Application for the Position of Future Child's Godmother</h3>
        ${field("Candidate", "Shriya")}
        ${field("Position", "Godmother to Saako's future child")}
        ${field("Relationship to family", "First Daughter of the Narayan household")}
        ${field("Experience", "7+ years of handling the mother")}
        <p class="gm-sec">Job requirements</p>
        ${req([
          "Must love the child unconditionally.",
          "Must spoil the child.",
          "Must not tell embarrassing stories about the mother.",
          "Must teach the child that 895+5=890 is mathematically unacceptable.",
          "Must remain in the family's life forever.",
        ])}
        <div class="gm-verdict">
          <span class="gm-stamp ok">Approved</span>
          <p><b>Verdict: APPROVED.</b><br>No interview required.</p>
        </div>
        <div class="gm-accept" data-key="saaya-godmother-accepted">
          <p class="gm-sec">Candidate's acceptance</p>
          <p class="gm-decl">I, <b>Shriya</b>, hereby accept the role of Godmother, with all its spoiling, loving and forever-ing responsibilities.</p>
          <div class="gm-sigline">
            <button class="gm-sign-btn" type="button">✍️ Tap to accept the role</button>
            <span class="gm-sig-cap">Signature of candidate</span>
          </div>
        </div>
      </div>

      <div class="gm-form two">
        <div class="gm-head">
          <span class="gm-seal" aria-hidden="true">🍼</span>
          <div>
            <p class="gm-dept">SaaYa Department of Future Family Affairs</p>
            <p class="gm-formno">Form No. GM-002 · Reciprocal Application</p>
          </div>
        </div>
        <h3 class="gm-title">Application for the Position of Godmother to Shriya's Future Children</h3>
        ${field("Applicant", "Saako")}
        ${field("Position", "Godmother to Shriya's future children")}
        ${field("Relationship to family", "Co-founder, SaaYa Corporation")}
        ${field("Experience", "7+ years of being the fun one")}
        <p class="gm-sec">Duties the applicant promises to perform</p>
        ${req([
          "Spoil the child. Thoroughly. Shamelessly. Constantly.",
          "Give relationship advice (the good kind, not the kind their mother would give).",
          "Teach math. Correctly. Someone in this family has to.",
          "Be the fun one. Always.",
        ])}
        <p class="gm-note">Applicant's statement: I have been preparing for this role since 2019. I am ready. 🫡</p>
        <div class="gm-decide" data-key="saaya-godmother-approved">
          <p class="gm-sec">For office use only · Decision by Shriya</p>
          <div class="gm-btns">
            <button class="gm-approve" type="button">✅ Approve</button>
            <button class="gm-reject" type="button">❌ Reject</button>
          </div>
          <p class="gm-reject-msg" aria-live="polite"></p>
        </div>
      </div>`;
    })(),
    init(body) {
      const get = (k) => { try { return localStorage.getItem(k) === "1"; } catch (e) { return false; } };
      const set = (k) => { try { localStorage.setItem(k, "1"); } catch (e) {} };

      // form 1: Shriya accepts
      const acc = body.querySelector(".gm-accept"), signBtn = acc.querySelector(".gm-sign-btn");
      const sign = (fresh) => {
        const s = document.createElement("span");
        s.className = "gm-sig" + (fresh ? " fresh" : "");
        s.textContent = "Shriya";
        signBtn.replaceWith(s);
        acc.querySelector(".gm-sig-cap").textContent = "Signature of candidate · Role accepted ✓";
        acc.classList.add("done");
      };
      if (get(acc.dataset.key)) sign(false);
      else signBtn.addEventListener("click", () => { set(acc.dataset.key); sign(true); });

      // form 2: Shriya approves Saako
      const dec = body.querySelector(".gm-decide"), btns = dec.querySelector(".gm-btns"), msg = dec.querySelector(".gm-reject-msg");
      const approve = (fresh) => {
        btns.innerHTML = `<span class="gm-stamp ok big${fresh ? " fresh" : ""}">Approved</span>`;
        msg.textContent = "Verdict: APPROVED. No interview required. Welcome, Godmother Saako. 💛";
      };
      if (get(dec.dataset.key)) approve(false);
      else {
        const lines = [
          "Nice try. Rejection is not an available option. 😌",
          "The system does not recognise this button. Please try the green one.",
          "Error 895+5: Rejection failed successfully.",
          "Okay, now you're just being dramatic. Approve, please. 🙏",
        ];
        let n = 0;
        dec.querySelector(".gm-reject").addEventListener("click", (e) => {
          msg.textContent = lines[n++ % lines.length];
          e.currentTarget.classList.remove("shake"); void e.currentTarget.offsetWidth; e.currentTarget.classList.add("shake");
        });
        dec.querySelector(".gm-approve").addEventListener("click", () => { set(dec.dataset.key); approve(true); });
      }
    },
  },
  // DAY 20 — 26 Dec
  {
    title: "The Durga Petals Express",
    html: (() => {
      const stops = [
        ["🚉", "Departure", "14 Jan"],
        ["🗺️", "Exploring", ""],
        ["🍜", "Eating", ""],
        ["😂", "Laughing", ""],
        ["📸", "Pictures", ""],
        ["🎬", "Reels", ""],
        ["💃", "Dilruba Dilnasheen", ""],
        ["🙄", "Annoying each other", ""],
        ["💛", "More memories", "22 Jan"],
      ];
      return `
      <p class="ep-sub">🚆 All aboard! Turn the sound on.</p>

      <div class="tk">
        <div class="tk-top">
          <div>
            <p class="tk-rail">SaaYa Railways · Electronic Reservation Slip</p>
            <p class="tk-train"><span>Train No. 2026</span>The Durga Petals Express</p>
          </div>
          <button class="tk-sound" type="button" aria-label="Turn sound off">🔊</button>
        </div>

        <div class="tk-route">
          <div><small>From</small><b>Wherever we are</b><span>14 Jan 2027</span></div>
          <div class="tk-line" aria-hidden="true"><span>🚂</span></div>
          <div class="r"><small>To</small><b>Multiple locations</b><span>22 Jan 2027</span></div>
        </div>

        <div class="tk-grid">
          <div><small>PNR</small>895-5890</div>
          <div><small>Class</small>1A · First Class Friendship</div>
          <div><small>Quota</small>Best Friend Quota</div>
          <div><small>Duration</small>9 days, 8 nights</div>
          <div><small>Booking status</small><b class="cnf">CONFIRMED ✓</b></div>
          <div><small>Fare</small>Paid in gossip</div>
        </div>

        <table class="tk-pax">
          <thead><tr><th>#</th><th>Main passenger</th><th>Berth</th><th>Status</th></tr></thead>
          <tbody>
            <tr><td>1</td><td><b>Shriya</b> (Baby)</td><td>Lower · window</td><td class="cnf">CNF</td></tr>
            <tr><td>2</td><td><b>Saakshi</b> (Saako)</td><td>Same berth, obviously</td><td class="cnf">CNF</td></tr>
          </tbody>
        </table>

        <div class="tk-purpose">
          <div><small>Destination</small>Multiple locations</div>
          <div><small>Purpose of journey</small>Making more memories</div>
        </div>

        <div class="tk-perf" aria-hidden="true"></div>

        <p class="tk-sec">Expected activities</p>
        <ul class="tk-acts">
          <li>🗺️ Exploring</li><li>🍜 Eating</li><li>😂 Laughing</li><li>📸 Taking pictures</li>
          <li>🙄 Probably annoying each other</li><li>🎬 Creating reels</li><li>💃 Dancing on Dilruba Dilnasheen</li>
        </ul>

        <p class="tk-sec">Route map</p>
        <ol class="tk-stops">
          ${stops.map(([e, n, d]) => `<li><span class="tk-dot">${e}</span><span class="tk-stop-n">${n}</span>${d ? `<span class="tk-stop-d">${d}</span>` : ""}</li>`).join("")}
        </ol>

        <p class="tk-sec">Travel conditions</p>
        <ul class="tk-terms">
          <li>Luggage allowance: unlimited snacks.</li>
          <li>Meal preference: whatever the other one is having.</li>
          <li>Reel quota: minimum 10 per day. Retakes are unlimited.</li>
          <li>Background entertainment during meals is compulsory.</li>
          <li>The phrase "just five more minutes" is not legally binding.</li>
          <li>Cancellation of this ticket is not permitted under any circumstances.</li>
        </ul>

        <div class="tk-count">
          <span class="tk-count-n">—</span>
          <span class="tk-count-l">days to departure</span>
        </div>

        <div class="tk-barcode" aria-hidden="true"></div>
        <p class="tk-foot">Happy journey! 🚆 Please carry this ticket (and your best friend) at all times.</p>
        <div class="tk-audio" aria-hidden="true"><div class="tk-player"></div></div>
      </div>`;
    })(),
    init(body) {
      // countdown to 14 Jan 2027, 00:00 IST
      const dep = Date.parse("2027-01-14T00:00:00+05:30"), arr = Date.parse("2027-01-23T00:00:00+05:30");
      const n = body.querySelector(".tk-count-n"), l = body.querySelector(".tk-count-l");
      const tick = () => {
        if (!document.body.contains(n)) return clearInterval(clock);
        const now = Date.now();
        if (now < dep) { const d = Math.ceil((dep - now) / 86400000); n.textContent = d; l.textContent = d === 1 ? "day to departure. Pack your bags! 🧳" : "days to departure"; }
        else if (now < arr) { n.textContent = "🚆"; l.textContent = "Journey in progress. Enjoy every second!"; }
        else { n.textContent = "✓"; l.textContent = "Journey completed. Memories made."; }
      };
      const clock = setInterval(tick, 60000);
      tick();

      // background song: Dilruba Dilnasheen, on loop
      const VID = "Ddm7VUgw5Vw";
      const tk = body.querySelector(".tk"), btn = body.querySelector(".tk-sound");
      let player = null, ready = false, soundOn = true;
      try { soundOn = localStorage.getItem("bday-muted") !== "1"; } catch (e) {}
      const paint = () => { btn.textContent = soundOn ? "🔊" : "🔇"; btn.setAttribute("aria-label", soundOn ? "Turn sound off" : "Turn sound on"); };
      const make = () => {
        player = new YT.Player(body.querySelector(".tk-player"), {
          videoId: VID, width: "100%", height: "100%",
          playerVars: { autoplay: soundOn ? 1 : 0, playsinline: 1, rel: 0, controls: 0 },
          events: {
            onReady: (e) => { ready = true; if (soundOn) e.target.playVideo(); },
            onStateChange: (e) => { if (e.data === YT.PlayerState.ENDED) { e.target.seekTo(0, true); e.target.playVideo(); } },
          },
        });
      };
      if (window.YT && window.YT.Player) make();
      else {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { if (prev) prev(); if (document.body.contains(tk)) make(); };
        if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
          const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(sc);
        }
      }
      btn.addEventListener("click", () => {
        soundOn = !soundOn; paint();
        if (!ready) return;
        try { soundOn ? player.playVideo() : player.pauseVideo(); } catch (e) {}
      });
      paint();
      const modal = document.getElementById("modal");
      const obs = new MutationObserver(() => {
        if (!document.body.contains(tk)) { obs.disconnect(); try { player && player.destroy(); } catch (e) {} return; }
        if (modal.hidden && ready) { try { player.pauseVideo(); } catch (e) {} }
      });
      obs.observe(modal, { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
    },
  },
  // DAY 21 — 27 Dec
  {
    title: "The Letter I Couldn't Fit Into 21 Days",
    html: `
      <p class="ep-sub">💌 No jokes today. Just me.</p>

      <div class="hw">
        <span class="hw-fold" aria-hidden="true"></span>
        <p class="hw-date">27 December 2026</p>
        <p>My Shriya,</p>
        <p>Tomorrow you turn 26, and I've spent twenty days trying to fit you into balloons, certificates, tickets and terrible jokes. But some things don't fit into a format. So here it is, just the way it is.</p>
        <p>Thank you for listening. To every rant, every spiral, every "okay, one last thing" that was never the last thing. You have never once made me feel like I was too much. You just listened, and somehow, by the end, everything felt a little lighter.</p>
        <p>With you, I never have to perform. I don't have to be the strong one, or the funny one, or the one who has it all figured out. I can just be me, the overthinking, dramatic, unfiltered me, and I know I'm safe. I didn't know how rare that was until I found it in you.</p>
        <p>I admire you so much. The way you work, the way you get back up, the way you love the people around you without ever making a show of it. You are kind in a way that is quiet and steady, and brave in ways you don't even notice. I hope you know that I see it. All of it.</p>
        <p>Somewhere along the way, you stopped being just my friend and became family. Mumma's first daughter. The guest in my home who was never really a guest. The first person I want to tell when something happens, good or bad.</p>
        <p>Distance has changed so much. Our routines don't match anymore, our calendars don't always agree, and some days I miss you in the most ordinary moments. But it has never changed us. Not once. I don't think it ever could.</p>
        <p>Whatever comes next, new cities, new jobs, big days and small ones, I want you in every chapter. Not as a guest appearance. As a main character. Always.</p>
        <p>Thank you for being you, and for letting me be me.</p>
        <p class="hw-sign">All my love, always,<br><span>Saako</span></p>
      </div>

      <div class="ml">
        <p class="ml-h">A trip down memory lane</p>
        <p class="ml-sub">Every year, one birthday post. From the latest, all the way back to the very first.</p>
        ${[
          ["2025", "Happy 25th 🎂", "video", "media/day21-2025.mp4", "🎵 with Aunty Ji playing, obviously", true],
          ["2024", "Happy Birthday Bestie 😘", "video", "media/day21-2024.mp4", ""],
          ["2023", "Happy birthday, my support system ❤️", "video", "media/day21-2023.mp4", "🔊 sound on"],
          ["2022", "Happiest birthdayyy ❤️", "video", "media/day21-2022.mp4", "🔊 sound on"],
          ["2021", "Happy 21st birthday", "img", "media/day21-2021.jpg", ""],
          ["2020", "Love you 3000 ❤️", "img", "media/day21-2020.jpg", ""],
          ["2019", "Oh, cheat day · Lunch date ❤️", "img", "media/day21-2019.jpg", "where it all started 🥹"],
        ].map(([y, t, kind, src, cap, song]) => `
        <div class="ml-item"${song ? " data-song=\"1\"" : ""}>
          <span class="ml-year">${y}</span>
          <p class="ml-title">${t}</p>
          <div class="ml-phone">
            ${kind === "video"
              ? `<video class="ml-video" src="${src}" playsinline${song ? " muted" : ""} preload="metadata"></video>
                 <button class="ml-play" type="button" aria-label="Play the ${y} birthday video">▶</button>`
              : `<img class="ml-video" src="${src}" alt="Birthday post from ${y}" loading="lazy">`}
          </div>
          ${cap ? `<p class="ml-cap">${cap}</p>` : ""}
        </div>`).join("")}
        <div class="ml-audio" aria-hidden="true"><div class="ml-player"></div></div>
      </div>`,
    init(body) {
      const VID = "lTy9Tyztz30";
      const lane = body.querySelector(".ml"), items = [...lane.querySelectorAll(".ml-item")];
      let player = null, ready = false, want = false;
      const make = () => {
        player = new YT.Player(lane.querySelector(".ml-player"), {
          videoId: VID, width: "100%", height: "100%",
          playerVars: { autoplay: 0, playsinline: 1, rel: 0, controls: 0 },
          events: { onReady: () => { ready = true; if (want) player.playVideo(); } },
        });
      };
      if (window.YT && window.YT.Player) make();
      else {
        const prev = window.onYouTubeIframeAPIReady;
        window.onYouTubeIframeAPIReady = () => { if (prev) prev(); if (document.body.contains(lane)) make(); };
        if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
          const sc = document.createElement("script"); sc.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(sc);
        }
      }
      const song = (on) => { want = on; if (!ready) return; try { on ? player.playVideo() : player.pauseVideo(); } catch (e) {} };
      const videos = [];
      items.forEach((item) => {
        const video = item.querySelector("video"), btn = item.querySelector(".ml-play");
        if (!video) return;
        videos.push(video);
        const hasSong = item.dataset.song === "1";
        btn.addEventListener("click", () => { video.controls = true; video.play(); });
        video.addEventListener("play", () => {
          item.classList.add("started");
          videos.forEach((v) => { if (v !== video) v.pause(); });
          if (hasSong) song(true);
        });
        if (hasSong) {
          video.addEventListener("pause", () => song(false));
          video.addEventListener("ended", () => { song(false); try { player.seekTo(0, true); } catch (e) {} });
          video.addEventListener("seeked", () => { if (video.currentTime < 0.5 && ready) { try { player.seekTo(0, true); } catch (e) {} } });
        }
      });
      const modal = document.getElementById("modal");
      const obs = new MutationObserver(() => {
        if (!document.body.contains(lane)) { obs.disconnect(); try { player && player.destroy(); } catch (e) {} return; }
        if (modal.hidden) { videos.forEach((v) => v.pause()); song(false); }
      });
      obs.observe(modal, { attributes: true, attributeFilter: ["hidden"], childList: true, subtree: true });
    },
  },
  // DAY 22 — 28 Dec
  {
    title: "THE GRAND FINALE: The Sheldon Pact",
    html: (() => {
      const ol = (items) => `<ol class="sp-ol">${items.map((t) => `<li>${t}</li>`).join("")}</ol>`;
      const ul = (items) => `<ul class="sp-ul">${items.map((t) => `<li>${t}</li>`).join("")}</ul>`;
      const art = (n, title, body) => `<section class="sp-art"><p class="sp-art-n">Article ${n}</p><h4 class="sp-art-t">${title}</h4>${body}</section>`;
      const note = (label, text) => `<p class="sp-note"><b>${label}</b> ${text}</p>`;
      return `
      <p class="ep-sub">🎂 Happy birthday, baby. One last episode. Read it slowly.</p>

      <div class="sp">
        <div class="sp-head">
          <p class="sp-kick">Official Friendship Agreement · Contract No. 895+5</p>
          <h3 class="sp-title">The Sheldon Pact</h3>
          <p class="sp-ed">SaaYa Edition</p>
          <dl class="sp-meta">
            <div><dt>Established</dt><dd>2019</dd></div>
            <div><dt>Last reviewed</dt><dd>December 28, 2026</dd></div>
            <div><dt>Duration</dt><dd>Perpetual</dd></div>
            <div><dt>Renewal</dt><dd>Automatic</dd></div>
            <div class="wide"><dt>Status</dt><dd>Legally questionable, emotionally binding.</dd></div>
          </dl>
        </div>

        <section class="sp-art sp-pre">
          <h4 class="sp-art-t">Preamble</h4>
          <p>This agreement is entered into by and between:</p>
          <div class="sp-parties">
            <div><p class="sp-party">Party A: Shriya <small>(hereafter referred to as RO)</small></p><p>An avid iced-coffee enthusiast, occasional mathematical criminal, professional main character, and an individual who once wrote 895 + 5 = 890.</p></div>
            <div><p class="sp-party">Party B: Saako <small>(hereafter referred to as KO)</small></p><p>A cold-chocolate enthusiast, professional overthinker, enthusiastic ranter, and the person who almost made the biggest mistake of her life by deciding not to speak to Party A.</p></div>
          </div>
          <p>Together, the parties shall be known as <b>SaaYa</b>.</p>
          <p><i>Whereas</i>, the parties first encountered each other in 2019, and <i>whereas</i> one party initially appeared grumpy and unapproachable, and <i>whereas</i> the other party briefly considered avoiding her forever, the parties hereby acknowledge that this near-miss was ultimately the greatest plot twist in their lives.</p>
          <p>This agreement formalises their friendship, establishes mutual obligations, and ensures that neither party can ever escape the other.</p>
        </section>

        ${art("I", "The Origin Story", ol([
          "Party B shall forever acknowledge that she once saw Party A entering her hostel room, turned around, and ran away.",
          "Party B shall also acknowledge that she eventually gathered the courage to try again because there were, fortunately, two other people in the room.",
          "Party A shall accept that this was the beginning of an eight-year friendship that neither party could have predicted.",
          "Both parties agree that avoiding each other would have been an unacceptable loss to humanity.",
        ]) + note("Official finding:", "The best decisions sometimes begin with the worst first impressions."))}

        ${art("II", "Mathematical Integrity", ol([
          "The equation 895 + 5 = 890 shall remain permanently associated with Party A.",
          "Party B reserves the right to bring up this incident at any point, in any location, and in front of any audience.",
          "Party A shall not attempt to erase, deny, or rewrite this historical event.",
          "The correct answer shall remain 900.",
          "Both parties agree that this incident shall never stop being funny.",
        ]) + note("Penalty for violation:", "Immediate laughter and renewed teasing."))}

        ${art("III", "Food, Beverages &amp; Other Love Languages", `<p>The following arrangements are hereby made permanent:</p>` + ul([
          "Party A shall retain her right to iced coffee.",
          "Party B shall retain her right to cold chocolate.",
          "French toast shall remain a valid reason to wake up.",
          "Pav bhaji, kiwi juice, watermelon juice, and jaljeera shall be remembered as essential components of their university experience.",
          "Coca-Cola shall be stocked at Party B's Bangalore home whenever Party A visits, subject to the cooperation of Party B's mother.",
          "Party A shall be permitted to watch something while eating, because apparently eating without entertainment is not an option.",
        ]) + `<p>Party B shall continue tolerating Party A's questionable Bollywood music preferences, including "Dila De Ghar Chandigarh Mein" and "Wakhra Swag".</p><p>This tolerance shall be considered a major act of friendship.</p>`)}

        ${art("IV", "Career &amp; Personal Victories", ol([
          "Both parties shall celebrate each other's achievements as if they were their own.",
          "Party B shall retain the right to be excessively proud of Party A's Amazon journey.",
          "Party A's perseverance through the internship-to-HP-to-Amazon journey shall be recognised as an inspiration.",
          "Party B's prediction regarding Party A and YB shall remain an officially documented example of exceptional investigative abilities.",
          "Neither party shall minimise her achievements or forget how far she has come.",
        ]) + note("Special provision:", "Every major win deserves a phone call, an excited reaction, and at least one dramatic celebration."))}

        ${art("V", "Family Privileges", ol([
          "Party A shall always be welcome at Party B's Bangalore home.",
          "Party A shall not be required to behave like a guest.",
          "Party B's mother shall retain her unofficial role as Coca-Cola supplier and honorary member of the SaaYa administration.",
          "Naina shall forever be remembered as the accomplice in the legendary hostel heist.",
          `Dadi's certification of Sidharth Malhotra as a "sona munda" shall remain valid.`,
          "Both parties shall continue treating each other's families with love, respect, and understanding.",
        ]) + note("Important clause:", "Family drama may be discussed, analysed, dissected, and complained about without judgement."))}

        ${art("VI", "Long-Distance Friendship", ol([
          "Physical distance shall not constitute grounds for terminating this agreement.",
          "Calls may last two minutes or three hours. Neither duration requires justification.",
          "Rants shall be heard without judgement.",
          "The parties shall continue sharing everyday updates, random thoughts, major news, minor inconveniences, and completely unnecessary gossip.",
          "Party A shall be permitted to visit Party B in New York, and Party B shall be permitted to visit Party A wherever life takes her.",
          "The Brooklyn Bridge memory shall remain a protected and treasured part of the friendship archive.",
        ]) + note("Official declaration:", "Different cities. Same idiots. No change in subscription."))}

        ${art("VII", "Adventures &amp; Unfinished Business", `<p>The following activities are mandatory, subject to availability and common sense:</p>` + ul([
          "The Gokarna trip in January.",
          "The pending Sarojini Nagar shopping expedition.",
          "More badminton sessions.",
          "More long drives and picnics.",
          "More spontaneous plans.",
          "More clubs, dancing, and questionable decisions.",
          "More movies that are objectively terrible but somehow hilarious.",
        ]) + `<p>The parties shall also continue collecting memories that will make them laugh years later.</p>`)}

        ${art("VIII", "The Godmother Clause", `<p>Party A is hereby formally nominated for the position of Future Godmother of Party B's future child and vice versa.</p><p>Responsibilities include:</p>` + ol([
          "Loving the child unconditionally.",
          "Spoiling the child within reasonable limits.",
          "Sharing embarrassing stories about Party B.",
          "Teaching the child the historical equation 895 + 5 = 890.",
          "Remaining a permanent part of the family's life.",
        ]))}

        <section class="sp-art sp-heart">
          <p class="sp-art-n">Article IX</p>
          <h4 class="sp-art-t">Emotional Obligations</h4>
          <p class="sp-super">This article supersedes all other provisions.</p>
          ${ol([
            "Both parties agree to remain each other's safe spaces.",
            "Neither party shall feel the need to pretend to be okay when she isn't.",
            "Rants, tears, frustrations, fears, dreams, and difficult days shall always have room in this friendship.",
            "Party A shall continue being patient with Party B, including when Party B is being difficult because of something completely unrelated.",
            "Party B shall continue appreciating Party A's patience, loyalty, and presence.",
            "Both parties shall make an effort to show up for each other, even when life becomes busy or complicated.",
            "Neither party shall ever have to earn the other's love by being perfect.",
          ])}
          <p class="sp-remind"><b>A reminder to both parties:</b> You do not have to have everything figured out. You just have to know that you have each other.</p>
        </section>

        ${art("X", "The Ro-to-Ko Provision", `<p>The following statements are hereby recognised as legally binding declarations:</p>` + ul([
          "Ro belongs to Ko.",
          "Ko belongs to Ro.",
          "Ro is the ya to Ko's Saa.",
          "Ko is the saa to Ro's Ya.",
          "Together, they are SaaYa.",
        ]) + `<p>No third party, geographical boundary, time zone, academic institution, employment contract, or questionable life decision shall be permitted to dissolve this arrangement.</p>`)}

        ${art("XI", "Perpetual Renewal", `<p>This agreement shall:</p>` + ul([
          "Have no expiry date.",
          "Require no annual renewal.",
          "Survive changes in cities, countries, jobs, relationships, and life circumstances.",
          "Remain valid through disagreements, busy schedules, missed calls, and occasional periods of chaos.",
          "Be inherited by future generations in the form of embarrassing stories and excessive affection.",
        ]) + `<p>Both parties acknowledge that this is not merely a friendship agreement.</p><p><b>It is a lifetime commitment to being present in each other's lives.</b></p>`)}
      </div>

      <div class="hw sp-letter">
        <p class="sp-letter-h">Final Declaration</p>
        <p>Dear Ro,</p>
        <p>If someone had told me on the first day of college that the girl I was trying so hard to avoid would become one of the most important people in my life, I probably would have laughed.</p>
        <p>And yet, here we are.</p>
        <p>Eight years later, you've seen me through so many versions of myself. You've been there for the ordinary days, the exciting days, the difficult days, the ridiculous days, and the days I didn't know how to get through.</p>
        <p>Somewhere between statistics classes, iced coffee, cold chocolate, French toast, hostel adventures, Bangalore visits, Delhi escapades, New York memories, and approximately 895+5 arguments, you became family.</p>
        <p>I don't know what the next eight years will look like. We might live in different cities, countries, or time zones. We might have completely different routines and responsibilities. But I hope we never lose the part of us that can pick up a conversation after days or weeks and feel like absolutely nothing has changed.</p>
        <p>I hope we keep travelling, laughing, fighting over music, watching terrible movies, celebrating each other's wins, and showing up for each other.</p>
        <p>I hope I get to tell my future child that I found their godmother because, in 2019, I took the best risk of my life.</p>
        <p>You are my baby, forever.<br>And I am your Saako, forever.</p>
        <p>Ro to my Ko. Ya to my Saa. Together, we are SaaYa.</p>
        <p><b>Happy birthday, Shriya.</b></p>
        <p>Here's to everything we've been, everything we are, and everything we haven't experienced yet.</p>
        <p class="hw-sign">I love you. Always.</p>
      </div>

      <div class="sp-sigs">
        <p class="sp-sigs-h">Signatures</p>
        <div class="sp-sig-row">
          <div class="sp-sig-box">
            <p class="sp-party">Party A: RO (Shriya)</p>
            <div class="sp-sig-line"><button class="sp-sign-btn" type="button">✍️ Tap to sign</button></div>
            <p class="sp-sig-meta">Signature · Date: December 28, 2026</p>
          </div>
          <div class="sp-sig-box">
            <p class="sp-party">Party B: KO (Saako)</p>
            <div class="sp-sig-line"><span class="sp-sig">Saako</span></div>
            <p class="sp-sig-meta">Signature · Date: December 28, 2026</p>
          </div>
        </div>
        <p class="sp-witness"><b>Witness:</b> The universe, which clearly knew what it was doing in 2019.</p>
        <div class="sp-seal" aria-hidden="true"><span>Official seal<br><b>895 + 5 = 890</b></span></div>
        <div class="sp-status">
          <p class="sp-status-h">Contract status: <span>PERMANENTLY ACTIVE.</span></p>
          <p>No cancellation. No refunds. No replacements. No escape.</p>
        </div>
        <p class="sp-forever">♡ SaaYa Forever ♡</p>
      </div>`;
    })(),
    init(body) {
      const KEY = "saaya-pact-signed";
      const btn = body.querySelector(".sp-sign-btn"), status = body.querySelector(".sp-status");
      const sign = (fresh) => {
        const s = document.createElement("span");
        s.className = "sp-sig" + (fresh ? " fresh" : "");
        s.textContent = "Shriya";
        btn.replaceWith(s);
        status.classList.add("on");
        if (fresh && window.SAAYA_CONFETTI) {
          const r = s.getBoundingClientRect();
          window.SAAYA_CONFETTI.burst(r.left + r.width / 2, r.top, "#ff5d8f");
          setTimeout(() => window.SAAYA_CONFETTI.rain(), 400);
        }
      };
      let signed = false;
      try { signed = localStorage.getItem(KEY) === "1"; } catch (e) {}
      if (signed) return sign(false);
      btn.addEventListener("click", () => { try { localStorage.setItem(KEY, "1"); } catch (e) {} sign(true); });
    },
  },
];
