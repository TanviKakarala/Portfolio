/**
 * =============================================================================
 * TANVI KAKARALA — 3D EDITORIAL PORTFOLIO BOOK
 * Light-Themed Luxury Editorial Aesthetic & Hardware-Accelerated 3D Transforms
 * 
 * SPREADS BREAKDOWN:
 * - Cover (Step 0): Embossed title, portrait cutout & signature
 * - Spread 1 (Step 1): Portrait in hanging chair & Who I Am / The Craft
 * - Spread 2 (Step 2): Academic Mastery (4 Years · 4 Gold Medals)
 *   Left: Convocation Gold Medal & Yellow Dress Department Topper Felicitation
 *   Right: 14th Annual Day (Exuberance 2k24) & Multi-Semester Academic Merit Honors
 * - Spread 3 (Step 3): Social Impact & Campus Bootcamps
 *   Left: Swecha Core Volunteer Leadership (Maroon Shirts) & Govt School Digital Literacy
 *   Right: Campus Technical Bootcamp (Packed Auditorium) & Hands-On Engineering Workshop
 * - Spread 4 (Step 4): Philosophy, Rigor & Collaboration Finale
 *   Left: Two Minds (Precision & Poise), Technical Seminar Keynote, 4-Stage Delivery & AI Manifesto
 *   Right: Crafting What's Next, Authentic Signature & Work with Me link
 * =============================================================================
 */

(function () {
  'use strict';

  function initBook() {
    const root = document.getElementById('aboutBookRoot');
    if (!root) return;

    root.innerHTML = `
<div id="bg"></div>
<button class="nav" id="prev" aria-label="Previous page">&#8249;</button>
<button class="nav" id="next" aria-label="Next page">&#8250;</button>
<div id="wrap"><div id="stage"><div id="shadow"></div><div id="book">
 <div id="back"></div><div id="pages"></div>

 <!-- =======================================================================
      BASE RIGHT PAGE (Changes per spread: p1, p2, p3, p4)
      ======================================================================= -->
 <div class="face R" id="baseRightPage" style="z-index:20;pointer-events:auto;backface-visibility:visible">

  <!-- SPREAD 1 RIGHT: ABOUT ME & THE CRAFT (step <= 1) -->
  <section class="pg" id="p1">
    <div>
      <div class="hd"><span>Chapter 01</span><span>About Me</span></div>
      <h2>WHO I AM &amp; THE CRAFT</h2>
      <div class="dv"><i></i><span class="dv-dot"></span><i></i></div>
      <p style="margin-top:10px;font-size:12.5px;line-height:1.6;color:var(--ink)">
        <b style="color:var(--rose)">Tanvi Kakarala</b> — Enterprise Data Engineer at TEKsystems &amp; Independent Solutions Architect. Merging cloud data rigor with bespoke 3D web craft.
      </p>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;margin:8px 0;">
      <div class="card t" style="padding:13px 15px;margin:0">
        <h3 style="font-size:12px;margin-bottom:4px;color:var(--teal)">Enterprise Cloud &amp; Lakehouse</h3>
        <p style="font-size:10.5px;line-height:1.5">Scalable PySpark ETL pipelines, semantic models, and automated reporting across Microsoft Fabric, SQL &amp; Power BI.</p>
      </div>
      <div class="card p" style="padding:13px 15px;margin:0">
        <h3 style="font-size:12px;margin-bottom:4px;color:var(--rose)">Creative Web &amp; Agentic AI</h3>
        <p style="font-size:10.5px;line-height:1.5">Hardware-accelerated 3D motion, refined tactile UI/UX, and production LLM workflows with certified agentic tool use.</p>
      </div>
      <div class="pills" style="margin-top:4px;">
        <span>Microsoft Fabric</span><span>PySpark</span><span>SQL</span><span>Power BI</span><span>React &amp; 3D</span><span>Claude Certified</span>
      </div>
    </div>
    <div class="book-ft"><span>02</span><button data-go="n">Turn to Academic Medals &rsaquo;</button></div>
  </section>

  <!-- SPREAD 2 RIGHT: ANNUAL AWARDS & FELICITATIONS (step === 2) -->
  <section class="pg hid" id="p2">
    <div>
      <div class="hd"><span>Chapter 02 · Merit &amp; Honors</span><span>04</span></div>
      <h2 style="font-size:24px;margin-top:2px">ANNUAL HONORS &amp; FELICITATIONS</h2>
      <div class="dv"><i></i><span class="dv-dot"></span><i></i></div>
      <p style="font-size:10.5px;line-height:1.4;color:var(--ink);margin-top:3px">
        Recognized by college deans and presidential dignitaries on the grand auditorium stage.
      </p>
    </div>

    <!-- Two Featured Annual Felicitation Photos -->
    <div class="book-photo-pair">
      <div>
        <div class="book-photo-card" style="height:205px">
          <img src="assets/images/medal-annual-day-exuberance.jpg" alt="14th Annual Day Exuberance 2k24 Felicitation" style="height:100%;object-position:center center">
        </div>
        <div class="book-photo-caption" style="margin-top:2px;margin-bottom:6px">
          <span>14th Annual Day (Exuberance 2k24) Felicitation</span>
          <span class="book-photo-tag gold">EXUBERANCE</span>
        </div>
      </div>

      <div>
        <div class="book-photo-card" style="height:200px">
          <img src="assets/images/medal-academic-merit-stage.jpg" alt="Academic Merit Stage Honor" style="height:100%;object-position:center 45%">
        </div>
        <div class="book-photo-caption" style="margin-top:2px">
          <span>Academic Merit Stage · Multi-Semester Distinction</span>
          <span class="book-photo-tag rose">MERIT HONOR</span>
        </div>
      </div>
    </div>

    <div class="book-ft"><span>04</span><button data-go="n">Turn to Swecha &amp; Speeches &rsaquo;</button></div>
  </section>

  <!-- SPREAD 3 RIGHT: CAMPUS BOOTCAMPS & LECTURES (step === 3) -->
  <section class="pg hid" id="p3">
    <div>
      <div class="hd"><span>Chapter 03 · Speeches &amp; Bootcamps</span><span>06</span></div>
      <h2 style="font-size:23px;margin-top:2px">CAMPUS BOOTCAMPS &amp; LECTURES</h2>
      <div class="dv"><i></i><span class="dv-dot"></span><i></i></div>
      <p style="font-size:10.5px;line-height:1.4;color:var(--ink);margin-top:3px">
        Conducting technical bootcamps across 6+ premier engineering colleges, training 1000+ students in systems &amp; data engineering.
      </p>
    </div>

    <!-- Two Featured Bootcamp/Speech Photos -->
    <div class="book-photo-pair">
      <div>
        <div class="book-photo-card" style="height:205px">
          <img src="assets/images/speech-campus-bootcamp-lecture.jpg" alt="Campus Technical Bootcamp Lecture" style="height:100%;object-position:center 35%">
        </div>
        <div class="book-photo-caption" style="margin-top:2px;margin-bottom:6px">
          <span>Campus Technical Bootcamp · 6+ Premier Engineering Colleges</span>
          <span class="book-photo-tag rose">BOOTCAMP</span>
        </div>
      </div>

      <div>
        <div class="book-photo-card" style="height:200px">
          <img src="assets/images/speech-college-workshop-mentorship.jpg" alt="Classroom Workshop Mentorship" style="height:100%;object-position:center 35%">
        </div>
        <div class="book-photo-caption" style="margin-top:2px">
          <span>Hands-On Engineering Workshop · Mentoring Future Engineers</span>
          <span class="book-photo-tag teal">MENTORSHIP</span>
        </div>
      </div>
    </div>

    <div class="book-ft"><span>06</span><button data-go="n">Turn to Philosophy &rsaquo;</button></div>
  </section>

  <!-- SPREAD 4 RIGHT: CRAFTING WHAT'S NEXT & EDITORIAL FINALE (step === 4) -->
  <section class="pg hid" id="p4">
    <div>
      <div class="hd"><span>Chapter 04 · Collaboration</span><span>08</span></div>
      <h2 style="margin-top:10px;font-size:26px">CRAFTING WHAT’S NEXT</h2>
      <div class="dv"><i></i><span class="dv-dot"></span><i></i></div>
      <p style="margin-top:10px;font-size:12.5px;line-height:1.65;color:var(--ink)">
        Great engineering feels effortless, resilient, and deeply human. Available for enterprise data pipelines, bespoke 3D web craft, and intelligent automation systems.
      </p>
    </div>

    <div class="card sig-anim-card" id="sigAnimCard" style="text-align:center;padding:16px 14px 14px;margin:12px 0 8px;background:rgba(255,255,255,0.7);border-radius:10px;border:1px solid rgba(212,168,83,0.3);box-shadow:0 4px 16px rgba(0,0,0,0.04);">
      <!-- Signature Stage Container with real aspect ratio 900:872 -->
      <div id="sigStage" style="position:relative;width:215px;height:208px;margin:0 auto 6px;cursor:pointer;" title="Click to replay signing animation">
        <!-- The clean black signature vector SVG -->
        <svg id="tanviSigSvg" viewBox="0 0 900 872" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;">
          <defs>
            <filter id="penTipGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <g id="sigStrokeGroup" fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round">
            <!-- 1. K Stem -->
            <path id="sig_k_stem" d="M 185 210 L 185 625" stroke-width="14" />
            <!-- 2. K Arms -->
            <path id="sig_k_arms" d="M 275 250 Q 225 330 185 415 Q 235 520 285 620" stroke-width="13" />
            <!-- 3. Round 1 around K -->
            <path id="sig_round_1" d="M 220 230 C 145 250 140 370 140 430 C 140 510 160 610 225 615 C 285 620 300 520 300 430 C 300 340 280 240 220 230" stroke-width="13" />
            <!-- 4. Round 2 around K -->
            <path id="sig_round_2" d="M 240 175 C 130 190 95 310 95 420 C 95 530 135 650 220 655 C 290 660 335 550 335 420 C 335 290 295 170 240 175" stroke-width="13" />
            <!-- 5. Curve and Standing Line -->
            <path id="sig_curve_standing" d="M 290 530 C 330 570 380 500 430 480 C 480 460 510 535 560 535 C 610 535 650 495 695 535 L 735 540 L 735 195 C 735 175 765 175 780 230 C 795 290 775 480 755 680 L 740 845" stroke-width="13" />
            <!-- 6. Up Line -->
            <path id="sig_up_line" d="M 85 288 Q 430 282 775 275" stroke-width="13" />
            <!-- 7. Down Line -->
            <path id="sig_down_line" d="M 165 622 Q 425 612 685 600" stroke-width="13" />
            <!-- 8. Heart -->
            <path id="sig_heart" d="M 573 372 C 555 345 535 365 535 390 C 535 415 555 435 573 445 C 591 435 611 415 611 390 C 611 365 591 345 573 372 Z" fill="none" stroke-width="12" />
            <!-- 9. Dots -->
            <circle id="sig_dot_1" cx="532" cy="672" r="10" fill="#000000" stroke="none" style="opacity:0;transition:opacity 0.2s;" />
            <circle id="sig_dot_2" cx="622" cy="666" r="10" fill="#000000" stroke="none" style="opacity:0;transition:opacity 0.2s;" />
          </g>
          <!-- Moving glowing cyan/rose pen tip -->
          <circle id="sigPenTracer" r="8" fill="#00f5ff" filter="url(#penTipGlow)" style="opacity:0;pointer-events:none;transition:opacity 0.2s;" />
          <circle id="sigPenCore" r="3.5" fill="#ffffff" style="opacity:0;pointer-events:none;transition:opacity 0.2s;" />
        </svg>
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:8px;margin:0 0 12px;">
        <p style="font-size:11px;letter-spacing:.22em;text-transform:uppercase;color:var(--mid);margin:0;">Work • Learn • Grow</p>
        <button id="sigReplayBtn" class="sig-replay-btn" aria-label="Replay Signing Animation" title="Replay signature animation" 
                style="background:rgba(58,138,168,0.1);border:1px solid rgba(58,138,168,0.3);border-radius:99px;cursor:pointer;color:var(--teal);font-size:11px;padding:2px 8px;display:inline-flex;align-items:center;gap:4px;line-height:1.2;transition:all 0.25s ease;">
          <span>&#8635;</span> Sign
        </button>
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:12px;">
        <button class="cta a btn" data-go="0" style="margin:0">&#8634; Close Book</button>
        <a class="cta b btn" href="#contact" style="margin:0;display:inline-flex;align-items:center;gap:6px;text-decoration:none;padding:11px 22px;background:var(--rose);color:#fff;border-radius:99px;font-weight:600;font-size:12px;box-shadow:0 4px 14px rgba(196,75,115,0.3);">Work with Me &darr;</a>
      </div>
    </div>

    <div class="book-ft"><span>08</span><span>Hyderabad, India</span></div>
  </section>
 </div>

 <!-- =======================================================================
      LEAF 4: PHILOSOPHY, RIGOR & SEMINAR KEYNOTE (Spread 4 Left)
      ======================================================================= -->
 <div class="leaf" id="l4">
  <div class="face R" id="l4f">
    <div class="pg" style="justify-content:center;align-items:center;text-align:center;font:500 24px 'Cormorant Garamond',serif;letter-spacing:.12em;text-transform:uppercase;color:#8F5364">
      Philosophy &amp; Rigor
    </div>
  </div>
  <div class="face L">
    <section class="pg">
      <div class="hd"><span>Chapter 04 · Philosophy &amp; Rigor</span><span>07</span></div>
      <div style="text-align:center">
        <svg class="venn" viewBox="0 0 200 200" style="width:125px;height:125px;margin:0 auto">
          <circle cx="82" cy="100" r="56" fill="rgba(58,138,168,.09)" stroke="#3A8AA8"/>
          <circle cx="118" cy="100" r="56" fill="rgba(196,75,115,.09)" stroke="#C44B73"/>
          <circle cx="100" cy="100" r="76" fill="none" stroke="#C99B8E" stroke-width=".8" stroke-dasharray="3 3"/>
          <text x="100" y="97" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="12" letter-spacing="1.6" fill="#7D4454">PRECISION</text>
          <text x="100" y="112" text-anchor="middle" font-family="Cormorant Garamond,serif" font-size="12" letter-spacing="1.6" fill="#7D4454">&amp; POISE</text>
        </svg>
        <h2 style="font-size:22px;margin-top:2px">Two Minds, One Identity</h2>
        <div class="dv c2"><i></i><span class="dv-dot"></span><i></i></div>
        <p style="font-size:10.5px;color:var(--ink);margin-top:2px">Analytical data architecture meets bespoke visual storytelling.</p>
      </div>

      <!-- Seminar Keynote Photo with Auditorium Audience Clearly Visible -->
      <div>
        <div class="book-photo-card" style="height:215px;margin:5px 0 2px;">
          <img src="assets/images/speech-technical-seminar-hall.jpg" alt="Technical Seminar Keynote Address" style="height:100%;object-position:center center">
        </div>
        <div class="book-photo-caption" style="margin-bottom:6px">
          <span>Auditorium Keynote · Technical Seminar Address</span>
          <span class="book-photo-tag rose">KEYNOTE</span>
        </div>
      </div>

      <!-- Quality Delivery & Manifesto Cards -->
      <div style="margin-top:2px;display:flex;flex-direction:column;gap:5px;">
        <div class="card p" style="padding:8px 12px;margin:0;">
          <b style="font-size:10.5px;color:var(--rose);display:block;margin-bottom:1px;">End-to-End Delivery System</b>
          <p style="font-size:9.5px;line-height:1.4;color:var(--ink);">Brief &amp; Schema &rarr; High-Speed Build &rarr; Multi-Device QA &rarr; Production SLA.</p>
        </div>
        <div class="card t" style="padding:8px 12px;margin:0;">
          <b style="font-size:10.5px;color:var(--teal);display:block;margin-bottom:1px;">AI-Assisted, Human-Reviewed</b>
          <p style="font-size:9.5px;line-height:1.4;color:var(--ink);">5&times; delivery velocity paired with 100% human-verified code, security &amp; architectural ownership.</p>
        </div>
      </div>

      <div class="book-ft"><button data-go="p">&lsaquo; Bootcamps</button><span>07</span></div>
    </section>
  </div>
 </div>

 <!-- =======================================================================
      LEAF 3: SWECHA CORE TEAM & GOVT SCHOOL OUTREACH (Spread 3 Left)
      ======================================================================= -->
 <div class="leaf" id="l3">
  <div class="face R" id="l3f">
    <div class="pg" style="justify-content:center;align-items:center;text-align:center;font:500 24px 'Cormorant Garamond',serif;letter-spacing:.12em;text-transform:uppercase;color:#8F5364">
      Social Impact
    </div>
  </div>
  <div class="face L">
    <section class="pg">
      <div>
        <div class="hd"><span>Chapter 03 · Social Impact</span><span>05</span></div>
        <h2 style="font-size:23px;margin-top:2px">SWECHA CORE VOLUNTEER LEADERSHIP</h2>
        <div class="dv"><i></i><span class="dv-dot"></span><i></i></div>
        <p style="font-size:10.5px;line-height:1.4;color:var(--ink);margin-top:3px">
          Free Software Movement · Free Science · Free Society. Spearheading student leadership, Telugu AI datasets, and rural school labs.
        </p>
      </div>

      <div class="book-photo-pair">
        <!-- Prominent Maroon Shirts Photo -->
        <div>
          <div class="book-photo-card" style="height:205px">
            <img src="assets/images/swecha-core-team-maroon-shirts.jpg" alt="Swecha Core Team Volunteers in Maroon Shirts" style="height:100%;object-position:center 30%">
          </div>
          <div class="book-photo-caption" style="margin-top:2px;margin-bottom:6px">
            <span>Swecha State Conference · Core Volunteer Leadership Team</span>
            <span class="book-photo-tag rose">CORE TEAM</span>
          </div>
        </div>

        <!-- Govt School Digital Empowerment with Audience (Students) Clearly Visible -->
        <div>
          <div class="book-photo-card" style="height:200px">
            <img src="assets/images/speech-swecha-govt-school-outreach.jpg" alt="Rural School Outreach" style="height:100%;object-position:center center">
          </div>
          <div class="book-photo-caption" style="margin-top:2px">
            <span>Rural School Outreach · Digital Literacy at ZPHS Govt School</span>
            <span class="book-photo-tag teal">COMMUNITY</span>
          </div>
        </div>
      </div>

      <div class="book-ft"><button data-go="p">&lsaquo; Medals</button><span>05</span></div>
    </section>
  </div>
 </div>

 <!-- =======================================================================
      LEAF 2: FOUR YEARS. FOUR GOLD MEDALS. (Spread 2 Left)
      ======================================================================= -->
 <div class="leaf" id="l2">
  <div class="face R" id="l2f">
    <div class="pg" style="justify-content:center;align-items:center;text-align:center;font:500 24px 'Cormorant Garamond',serif;letter-spacing:.12em;text-transform:uppercase;color:#8F5364">
      Academic Mastery
    </div>
  </div>
  <div class="face L">
    <section class="pg">
      <div>
        <div class="hd"><span>Chapter 02 · Academic Mastery</span><span>03</span></div>
        <h2 style="font-size:24px;margin-top:2px">FOUR YEARS. FOUR GOLD MEDALS.</h2>
        <div class="dv"><i></i><span class="dv-dot"></span><i></i></div>
        <p style="font-size:10.5px;line-height:1.4;color:var(--ink);margin-top:3px">
          Consecutive College Topper across all 4 years of B.Tech CSE (AI &amp; ML) at CMR Engineering College.
        </p>
      </div>

      <!-- Two Featured Medal Photos (Convocation Zoomed Out so Guest in Suit is Visible) -->
      <div class="book-photo-pair">
        <div>
          <div class="book-photo-card" style="height:205px">
            <img src="assets/images/medal-convocation-ceremony.jpg" alt="Convocation Gold Medal Felicitation" style="height:100%;object-position:center center">
          </div>
          <div class="book-photo-caption" style="margin-top:2px;margin-bottom:6px">
            <span>Grand Convocation · Gold Medal with Parents &amp; Guest</span>
            <span class="book-photo-tag gold">GOLD MEDAL</span>
          </div>
        </div>

        <div>
          <div class="book-photo-card" style="height:200px">
            <img src="assets/images/academic-medal-felicitation-yellow.jpg" alt="Department Rank 1 Felicitation" style="height:100%;object-position:center center">
          </div>
          <div class="book-photo-caption" style="margin-top:2px">
            <span>Department Rank #1 · Academic Topper Honor</span>
            <span class="book-photo-tag rose">RANK #1</span>
          </div>
        </div>
      </div>

      <div class="book-ft"><button data-go="p">&lsaquo; About Me</button><span>03</span></div>
    </section>
  </div>
 </div>

 <!-- =======================================================================
      LEAF 1: FRONT COVER LEAF (Cover & Spread 1 Left)
      ======================================================================= -->
 <div class="leaf" id="lc">
  <div class="face" id="cover">
    <div class="spine"></div>
    <div class="c" id="title">PORTFOLIO</div>
    <div class="c orn"><i></i><span class="orn-dot"></span><i></i></div>
    <div class="c" id="tag">WORK &nbsp;<b>•</b>&nbsp; LEARN &nbsp;<b>•</b>&nbsp; GROW</div>
    <img id="tear" src="assets/images/tanvi-cover-cutout.webp" alt="Tanvi Kakarala" draggable="false">
  </div>
  <div class="face L">
    <section class="pg">
      <div class="hd"><span>Portrait</span><span>01</span></div>
      <div class="photo">
        <img src="assets/images/tanvi-portrait.webp" alt="Tanvi Kakarala" draggable="false">
      </div>
      <div>
        <div class="card" style="margin-top:0">
          <b style="color:var(--rose);font-size:12px">• Tanvi Kakarala — Data &amp; Creative Builder</b>
          <p style="font-size:10.5px;color:#8E5B69">Hyderabad, India · TEKsystems Enterprise Analytics</p>
        </div>
        <div class="book-ft" style="margin-top:6px"><button data-go="0">&lsaquo; Cover</button><span>01</span></div>
      </div>
    </section>
  </div>
 </div>

</div></div></div>

<div id="hint"><div id="dots"></div><button id="hbtn"></button></div>
`;

    const $ = s => root.querySelector(s);
    const N = 5;
    let step = 0;
    let lock = false;
    let scale = 1;

    const L = [
      'Scroll or click to open',
      'Spread 1 of 4 • Who I Am & The Craft',
      'Spread 2 of 4 • Academic Mastery & Gold Medals',
      'Spread 3 of 4 • Swecha Core Team & Bootcamps',
      'Spread 4 of 4 • Philosophy & Collaboration'
    ];

    const book = $('#book');
    const stage = $('#stage');
    const lc = $('#lc');
    const l2 = $('#l2');
    const l3 = $('#l3');
    const l4 = $('#l4');
    const dots = $('#dots');

    for (let i = 0; i < N; i++) {
      const b = document.createElement('button');
      b.setAttribute('aria-label', `Go to spread ${i}`);
      b.onclick = () => go(i);
      dots.appendChild(b);
    }

    function fit(id, target, size) {
      const e = $(id);
      if (!e) return;
      e.style.fontSize = size + 'px';
      e.style.letterSpacing = '0px';
      const w = e.getBoundingClientRect().width / (scale || 1);
      const n = e.textContent.length;
      if (n > 1) {
        const ls = (target - w) / (n - 1);
        e.style.letterSpacing = ls + 'px';
        e.style.marginLeft = (ls / 2) + 'px';
      }
    }

    function resize() {
      const container = document.getElementById('about') || root || document.body;
      const H = container.clientHeight || window.innerHeight;
      const W = container.clientWidth || window.innerWidth;
      scale = Math.min(H * 0.928 / 713, W / (step ? 1160 : 640));
      stage.style.zoom = scale;
      const w = $('#wrap');
      if (w) {
        w.style.left = ((W - 511 * scale) / 2) + 'px';
        w.style.top = Math.max(8, (H - 713 * scale) / 2) + 'px';
      }
    }

    function go(n) {
      step = Math.max(0, Math.min(N - 1, n));
      render();
    }

    // Expose globally so navbar and footer can navigate spreads
    window.goToBookSpread = go;

    function render() {
      book.style.transform = step === 0 ? 'translateX(0)' : 'translateX(50%)';
      stage.classList.toggle('open', step > 0);

      // LEAF 1 (Cover)
      lc.style.transform = `rotateY(${step >= 1 ? -180 : 0}deg)`;
      lc.style.zIndex = step === 0 ? 40 : step === 1 ? 32 : 12;
      lc.style.pointerEvents = step <= 1 ? 'auto' : 'none';

      // LEAF 2 (Spread 2 Left: Medals)
      l2.style.transform = `rotateY(${step >= 2 ? -180 : 0}deg)`;
      l2.style.zIndex = step === 2 ? 34 : 14;
      l2.style.pointerEvents = step === 2 ? 'auto' : 'none';
      l2.style.visibility = step >= 1 ? 'visible' : 'hidden';
      const l2f = $('#l2f');
      if (l2f) l2f.style.opacity = step >= 2 ? 1 : 0;

      // LEAF 3 (Spread 3 Left: Swecha)
      l3.style.transform = `rotateY(${step >= 3 ? -180 : 0}deg)`;
      l3.style.zIndex = step === 3 ? 36 : 16;
      l3.style.pointerEvents = step === 3 ? 'auto' : 'none';
      l3.style.visibility = step >= 2 ? 'visible' : 'hidden';
      const l3f = $('#l3f');
      if (l3f) l3f.style.opacity = step >= 3 ? 1 : 0;

      // LEAF 4 (Spread 4 Left: Philosophy & Rigor)
      l4.style.transform = `rotateY(${step >= 4 ? -180 : 0}deg)`;
      l4.style.zIndex = step === 4 ? 38 : 10;
      l4.style.pointerEvents = step === 4 ? 'auto' : 'none';
      l4.style.visibility = step >= 3 ? 'visible' : 'hidden';
      const l4f = $('#l4f');
      if (l4f) l4f.style.opacity = step >= 4 ? 1 : 0;

      // Right Base Pages
      const p1 = $('#p1'), p2 = $('#p2'), p3 = $('#p3'), p4 = $('#p4');
      if (p1) p1.classList.toggle('hid', step > 1);
      if (p2) p2.classList.toggle('hid', step !== 2);
      if (p3) p3.classList.toggle('hid', step !== 3);
            if (p4) p4.classList.toggle('hid', step !== 4);
      if (step === 4) {
        setTimeout(playSignatureAnimation, 320);
      }

      const prev = $('#prev'), next = $('#next'), hbtn = $('#hbtn');
      if (prev) prev.disabled = step === 0;
      if (next) next.disabled = step === N - 1;
      if (hbtn) hbtn.textContent = L[step];

      [...dots.children].forEach((d, i) => d.classList.toggle('on', i === step));
      resize();
    }

    const nx = () => go(step + 1);
    const pv = () => go(step - 1);

    if ($('#next')) $('#next').onclick = nx;
    if ($('#prev')) $('#prev').onclick = pv;
    if ($('#hbtn')) $('#hbtn').onclick = nx;
    if ($('#cover')) $('#cover').onclick = () => { if (!step) nx(); };

    root.addEventListener('click', e => {
      const t = e.target.closest('[data-go]');
      if (!t) return;
      const g = t.dataset.go;
      if (g === 'n') nx();
      else if (g === 'p') pv();
      else go(+g);
    });

    const aboutSec = document.getElementById('about');
    if (aboutSec) {
      aboutSec.addEventListener('wheel', e => {
        if (lock) return;
        const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
        if (Math.abs(d) < 18) return;

        // If at step 0 and scrolling up, allow normal page scroll
        if (step === 0 && d < 0) return;
        // If at step 4 and scrolling down, allow normal page scroll to contact
        if (step === N - 1 && d > 0) return;

        e.preventDefault();
        lock = true;
        d > 0 ? nx() : pv();
        setTimeout(() => { lock = false; }, 680);
      }, { passive: false });
    }

    window.addEventListener('keydown', e => {
      const rect = aboutSec ? aboutSec.getBoundingClientRect() : null;
      const inView = rect && rect.top < window.innerHeight / 2 && rect.bottom > window.innerHeight / 2;
      if (!inView) return;

      if (['ArrowRight', ' '].includes(e.key)) {
        if (step < N - 1) {
          e.preventDefault();
          nx();
        }
      } else if (['ArrowLeft'].includes(e.key)) {
        if (step > 0) {
          e.preventDefault();
          pv();
        }
      }
    });

    let tx = 0, ty = 0;
    root.addEventListener('touchstart', e => {
      tx = e.touches[0].clientX;
      ty = e.touches[0].clientY;
    }, { passive: true });

    root.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - tx;
      const dy = e.changedTouches[0].clientY - ty;
      if (Math.abs(dx) > 40 || Math.abs(dy) > 40) {
        ((Math.abs(dx) >= Math.abs(dy) ? dx : dy) < 0) ? nx() : pv();
      }
    }, { passive: true });

    
    // =======================================================================
    // CLEAN BLACK HANDWRITTEN SIGNING ANIMATION (Exact Human Sequence)
    // 1. K (stem + arms) -> 2. Two rounds around K -> 3. Curve & standing line ->
    // 4. Up line -> 5. Down line -> 6. Heart -> 7. Dots
    // =======================================================================
    const CLEAN_SIG_STROKES = [
      { id: 'sig_k_stem', delay: 0.05, dur: 0.28 },
      { id: 'sig_k_arms', delay: 0.28, dur: 0.32 },
      { id: 'sig_round_1', delay: 0.55, dur: 0.45 },
      { id: 'sig_round_2', delay: 0.95, dur: 0.50 },
      { id: 'sig_curve_standing', delay: 1.40, dur: 0.70 },
      { id: 'sig_up_line', delay: 2.05, dur: 0.35 },
      { id: 'sig_down_line', delay: 2.35, dur: 0.32 },
      { id: 'sig_heart', delay: 2.62, dur: 0.28 }
    ];
    let sigRafId = null;

    function playSignatureAnimation() {
      const group = $('#sigStrokeGroup');
      const tracer = $('#sigPenTracer');
      const core = $('#sigPenCore');
      const dot1 = $('#sig_dot_1');
      const dot2 = $('#sig_dot_2');
      const replayBtn = $('#sigReplayBtn');
      if (!group) return;

      if (sigRafId) cancelAnimationFrame(sigRafId);

      if (replayBtn) {
        replayBtn.style.transform = 'rotate(180deg)';
        setTimeout(() => { if (replayBtn) replayBtn.style.transform = 'none'; }, 600);
      }

      // Prepare paths
      const pathElements = CLEAN_SIG_STROKES.map(s => {
        const el = document.getElementById(s.id);
        if (el) {
          const len = el.getTotalLength();
          el.style.strokeDasharray = `${len} ${len}`;
          el.style.strokeDashoffset = `${len}`;
          el.style.opacity = '1';
        }
        return el;
      });

      const heartEl = document.getElementById('sig_heart');
      if (heartEl) heartEl.style.fill = 'none';

      if (dot1) dot1.style.opacity = '0';
      if (dot2) dot2.style.opacity = '0';
      if (tracer) tracer.style.opacity = '0';
      if (core) core.style.opacity = '0';

      const startTime = performance.now() + 150;
      const totalDuration = 3100; // ms

      function updateSigFrame(now) {
        const elapsed = now - startTime;
        if (elapsed < 0) {
          sigRafId = requestAnimationFrame(updateSigFrame);
          return;
        }

        let activePt = null;

        CLEAN_SIG_STROKES.forEach((s, i) => {
          const el = pathElements[i];
          if (!el) return;
          const startMs = s.delay * 1000;
          const durMs = s.dur * 1000;
          const progress = Math.max(0, Math.min(1, (elapsed - startMs) / durMs));
          const len = el.getTotalLength();

          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 2.2);
          el.style.strokeDashoffset = `${len * (1 - eased)}`;

          if (progress > 0 && progress < 1) {
            try {
              activePt = el.getPointAtLength(len * eased);
            } catch(e) {}
          }
        });

        // Heart fill & dots trigger at precise times
        if (elapsed >= 2880 && heartEl) heartEl.style.fill = '#000000';
        if (elapsed >= 2850 && dot1) dot1.style.opacity = '1';
        if (elapsed >= 2950 && dot2) dot2.style.opacity = '1';

        // Update active pen tracer
        if (activePt && tracer && core) {
          tracer.style.opacity = '1';
          core.style.opacity = '1';
          tracer.setAttribute('cx', activePt.x);
          tracer.setAttribute('cy', activePt.y);
          core.setAttribute('cx', activePt.x);
          core.setAttribute('cy', activePt.y);
        } else if (elapsed > totalDuration && tracer && core) {
          tracer.style.opacity = '0';
          core.style.opacity = '0';
        }

        if (elapsed < totalDuration + 100) {
          sigRafId = requestAnimationFrame(updateSigFrame);
        }
      }

      sigRafId = requestAnimationFrame(updateSigFrame);
    }

    // Hook up replay button & stage click
    const sigStage = $('#sigStage');
    if (sigStage) sigStage.onclick = playSignatureAnimation;
    const replayBtn = $('#sigReplayBtn');
    if (replayBtn) replayBtn.onclick = (e) => {
      e.stopPropagation();
      playSignatureAnimation();
    };

    window.addEventListener('resize', resize);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        resize();
        fit('#title', 293, 38);
        fit('#tag', 241, 11.5);
        render();
      });
    }

    resize();
    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBook);
  } else {
    initBook();
  }
})();
