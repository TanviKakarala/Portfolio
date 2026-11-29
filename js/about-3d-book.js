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
        <!-- The authentic high-res clean signature image -->
        <img id="tanviRealSigImg" src="assets/images/tanvi-signature-clean.png" alt="Tanvi Kakarala" 
             style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;opacity:0;transition:opacity 0.45s cubic-bezier(0.16,1,0.3,1);pointer-events:none;">
             
        <!-- The animated vector SVG overlay -->
        <svg id="tanviSigSvg" viewBox="0 0 900 872" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:visible;">
          <defs>
            <filter id="penTipGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/>
              <feMerge>
                <feMergeNode in="blur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <g id="sigStrokeGroup" fill="none" stroke="#122b68" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"></g>
          <!-- Moving glowing cyan/rose pen tip -->
          <circle id="sigPenTracer" r="9" fill="#00f5ff" filter="url(#penTipGlow)" style="opacity:0;pointer-events:none;transition:opacity 0.2s;" />
          <circle id="sigPenCore" r="4" fill="#ffffff" style="opacity:0;pointer-events:none;transition:opacity 0.2s;" />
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
    <img id="nm" src="assets/images/tanvi-signature-clean.png" alt="Tanvi Kakarala" draggable="false">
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
    // REAL HANDWRITTEN SIGNING ANIMATION ENGINE (Tanvi Kakarala)
    // =======================================================================
    const SIG_PATHS = [
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_0",
    "d": "M 57 309 L 86 305 L 102 305 L 107 309 L 99 369 L 97 370 L 90 363 L 83 364 L 76 369 L 96 375 L 93 416 L 102 423 L 103 450 L 86 450 L 85 422 L 121 386 L 97 374 L 98 371 L 122 387 L 146 412 L 165 417 L 169 398 L 187 387 L 196 368 L 196 361 L 206 340 L 212 302 L 215 301 L 211 301",
    "len": 596,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_1",
    "d": "M 152 169 L 155 177 L 154 199 L 156 201 L 183 189 L 198 175 L 203 175 L 225 164 L 238 163 L 271 169 L 287 179 L 295 180 L 322 211 L 336 217 L 339 221 L 329 221 L 329 216 L 329 226 L 324 227 L 323 234 L 321 233 L 334 254 L 336 269",
    "len": 337,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_2",
    "d": "M 155 202 L 151 215 L 149 242 L 132 251 L 124 269 L 150 243 L 155 248 L 157 269",
    "len": 154,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_3",
    "d": "M 191 167 L 210 183",
    "len": 34,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_4",
    "d": "M 69 301 L 69 305",
    "len": 14,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_5",
    "d": "M 112 302 L 108 308 L 114 302 L 177 301 L 159 303 L 164 392 L 168 397 L 165 418 L 166 447 L 159 481 L 165 499 L 165 600 L 159 608 L 141 604 L 132 598 L 129 575 L 115 547 L 113 532 L 107 531 L 98 521 L 98 512 L 91 496 L 88 458 L 96 458 L 103 451 L 106 458 L 107 482 L 91 482 L 109 484 L 112 506 L 99 511 L 113 511 L 113 507 L 117 527 L 113 531 L 106 532 L 97 540 L 86 541 L 81 535 L 85 543 L 65 553 L 62 557 L 77 587 L 82 591 L 122 602 L 128 602 L 131 599 L 160 609 L 165 628 L 169 633 L 162 641 L 169 644 L 163 650 L 155 650 L 155 646 L 145 651 L 172 641 L 170 635 L 173 641 L 202 649 L 211 641 L 256 636 L 257 645 L 253 650 L 249 651 L 246 648 L 245 638 L 271 636 L 291 625 L 290 607 L 295 605 L 298 599 L 298 590 L 295 587 L 273 580 L 264 580 L 270 597 L 280 604 L 289 606 L 299 589 L 311 583 L 323 562 L 339 556 L 321 560 L 323 528 L 337 441 L 337 409 L 333 371 L 326 369 L 302 352 L 296 351 L 275 352 L 277 361 L 273 353 L 269 353 L 252 369 L 237 396 L 226 444 L 226 477 L 230 505 L 233 507 L 237 528 L 233 536 L 219 528 L 217 510 L 213 508 L 190 460 L 183 453 L 167 447",
    "len": 2050,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_6",
    "d": "M 249 215 L 261 213 L 261 209 L 265 220 L 263 233 L 272 225 L 267 221 L 248 218 L 248 216 L 233 247 L 227 269",
    "len": 147,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_7",
    "d": "M 285 181 L 281 185 L 282 192",
    "len": 22,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_8",
    "d": "M 320 212 L 319 222 L 322 228 L 321 211",
    "len": 43,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_9",
    "d": "M 86 451 L 87 457",
    "len": 16,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_10",
    "d": "M 274 352 L 287 352 L 287 356",
    "len": 27,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_11",
    "d": "M 146 492 L 158 486 L 142 496 L 132 516 L 118 522",
    "len": 79,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_12",
    "d": "M 339 339 L 339 362 L 334 371",
    "len": 43,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_13",
    "d": "M 220 507 L 229 506 L 218 509 L 243 556 L 263 579",
    "len": 114,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_14",
    "d": "M 331 493 L 339 500",
    "len": 20,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "monogram",
    "id": "sig_stroke_monogram_15",
    "d": "M 205 650 L 209 655 L 219 656 L 220 649 L 220 657 L 245 654 L 248 652 L 239 653 L 236 649 L 258 646 L 265 651 L 274 645 L 272 637 L 275 646 L 292 626 L 297 628 L 339 623",
    "len": 217,
    "delay": 0.05,
    "dur": 0.75
  },
  {
    "name": "top_line",
    "id": "sig_stroke_top_line_0",
    "d": "M 111 303 L 124 267",
    "len": 48,
    "delay": 0.75,
    "dur": 0.45
  },
  {
    "name": "top_line",
    "id": "sig_stroke_top_line_1",
    "d": "M 114 302 L 158 302 L 156 267",
    "len": 89,
    "delay": 0.75,
    "dur": 0.45
  },
  {
    "name": "top_line",
    "id": "sig_stroke_top_line_2",
    "d": "M 159 303 L 190 298 L 214 302 L 221 295 L 227 267 L 227 296 L 222 296 L 339 290 L 340 303 L 341 290 L 360 289 L 360 274 L 357 267 L 337 272 L 338 289 L 336 267 L 362 290 L 365 290 L 366 303 L 367 289 L 410 287 L 416 291 L 426 286 L 427 281 L 427 287 L 458 284 L 645 283 L 646 285 L 646 282 L 731 280 L 780 273",
    "len": 878,
    "delay": 0.75,
    "dur": 0.45
  },
  {
    "name": "top_line",
    "id": "sig_stroke_top_line_3",
    "d": "M 411 286 L 419 286",
    "len": 18,
    "delay": 0.75,
    "dur": 0.45
  },
  {
    "name": "mid_script",
    "id": "sig_stroke_mid_script_0",
    "d": "M 320 570 L 323 562 L 340 555 L 352 535 L 360 513 L 367 508 L 370 430",
    "len": 170,
    "delay": 1.1,
    "dur": 0.55
  },
  {
    "name": "mid_script",
    "id": "sig_stroke_mid_script_1",
    "d": "M 337 430 L 331 488 L 323 528 L 322 561",
    "len": 142,
    "delay": 1.1,
    "dur": 0.55
  },
  {
    "name": "mid_script",
    "id": "sig_stroke_mid_script_2",
    "d": "M 331 493 L 338 500 L 371 509 L 392 535 L 401 538 L 412 538 L 427 530 L 440 527 L 484 501 L 491 500 L 499 501 L 526 530 L 552 545 L 569 549 L 633 552 L 655 549 L 657 546 L 694 536 L 719 537",
    "len": 444,
    "delay": 1.1,
    "dur": 0.55
  },
  {
    "name": "mid_script",
    "id": "sig_stroke_mid_script_3",
    "d": "M 426 534 L 430 537",
    "len": 15,
    "delay": 1.1,
    "dur": 0.55
  },
  {
    "name": "mid_script",
    "id": "sig_stroke_mid_script_4",
    "d": "M 556 436 L 568 430",
    "len": 23,
    "delay": 1.1,
    "dur": 0.55
  },
  {
    "name": "bot_line",
    "id": "sig_stroke_bot_line_0",
    "d": "M 150 605 L 159 607 L 165 600 L 165 588 L 159 608 L 168 632",
    "len": 86,
    "delay": 1.55,
    "dur": 0.4
  },
  {
    "name": "bot_line",
    "id": "sig_stroke_bot_line_1",
    "d": "M 266 588 L 272 599 L 291 607 L 290 625 L 294 628 L 438 611 L 438 616 L 440 612 L 450 610 L 700 595",
    "len": 481,
    "delay": 1.55,
    "dur": 0.4
  },
  {
    "name": "bot_line",
    "id": "sig_stroke_bot_line_2",
    "d": "M 296 588 L 298 599 L 292 606 L 299 589 L 303 588",
    "len": 52,
    "delay": 1.55,
    "dur": 0.4
  },
  {
    "name": "bot_line",
    "id": "sig_stroke_bot_line_3",
    "d": "M 280 631 L 289 625",
    "len": 20,
    "delay": 1.55,
    "dur": 0.4
  },
  {
    "name": "right_quill",
    "id": "sig_stroke_right_quill_0",
    "d": "M 808 196 L 810 210 L 805 213 L 803 219 L 803 268 L 825 269 L 816 285 L 803 285 L 803 271 L 785 271 L 774 275 L 742 279 L 710 280",
    "len": 246,
    "delay": 1.85,
    "dur": 0.55
  },
  {
    "name": "right_quill",
    "id": "sig_stroke_right_quill_1",
    "d": "M 811 210 L 835 221 L 851 244 L 854 255 L 851 259 L 842 260 L 827 268 L 803 269 L 806 351 L 809 382 L 816 415 L 821 502 L 825 521 L 822 527 L 822 543 L 786 554 L 758 554 L 729 539 L 710 536",
    "len": 524,
    "delay": 1.85,
    "dur": 0.55
  },
  {
    "name": "right_quill",
    "id": "sig_stroke_right_quill_2",
    "d": "M 825 218 L 824 224",
    "len": 16,
    "delay": 1.85,
    "dur": 0.55
  },
  {
    "name": "right_quill",
    "id": "sig_stroke_right_quill_3",
    "d": "M 855 257 L 860 261 L 870 279 L 882 325 L 881 398 L 872 434 L 859 471 L 855 476 L 853 487 L 848 494 L 842 497 L 844 503 L 848 500 L 848 495 L 840 511 L 826 520 L 822 546 L 822 613 L 824 614 L 834 605 L 823 615 L 822 620 L 825 629 L 825 706 L 819 783 L 816 800 L 803 821 L 787 838 L 779 832 L 786 839 L 784 843 L 767 854 L 760 855 L 769 856 L 779 851 L 778 849 L 781 852",
    "len": 754,
    "delay": 1.85,
    "dur": 0.55
  },
  {
    "name": "right_quill",
    "id": "sig_stroke_right_quill_4",
    "d": "M 714 588 L 714 594 L 746 594 L 749 596 L 761 591 L 776 589 L 748 597 L 742 606 L 713 594 L 710 595",
    "len": 154,
    "delay": 1.85,
    "dur": 0.55
  },
  {
    "name": "heart",
    "id": "sig_stroke_heart_0",
    "d": "M 549 355 L 552 369 L 561 377 L 577 384 L 578 363 L 592 363 L 592 360 L 592 373 L 578 385 L 575 417 L 571 426 L 556 436",
    "len": 183,
    "delay": 2.3,
    "dur": 0.35
  },
  {
    "name": "heart",
    "id": "sig_stroke_heart_1",
    "d": "M 541 357 L 550 366",
    "len": 22,
    "delay": 2.3,
    "dur": 0.35
  },
  {
    "name": "dots",
    "id": "sig_stroke_dots_0",
    "d": "M 530 661 L 536 668 L 540 665 L 561 666 L 563 668 L 561 682 L 553 685 L 541 684 L 534 675 L 536 669",
    "len": 100,
    "delay": 2.55,
    "dur": 0.25
  },
  {
    "name": "dots",
    "id": "sig_stroke_dots_1",
    "d": "M 605 655 L 618 672 L 629 674 L 635 671 L 638 664 L 631 656 L 647 672",
    "len": 90,
    "delay": 2.55,
    "dur": 0.25
  }
];
    let sigRafId = null;
    let sigAnimRunning = false;

    function initSignaturePaths() {
      const group = $('#sigStrokeGroup');
      if (!group || group.children.length > 0) return;
      SIG_PATHS.forEach((p, idx) => {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', p.d);
        path.setAttribute('id', p.id);
        path.setAttribute('data-name', p.name);
        group.appendChild(path);
        const len = path.getTotalLength() || p.len;
        path.style.strokeDasharray = `${len} ${len}`;
        path.style.strokeDashoffset = `${len}`;
        path.style.opacity = '0';
      });
    }

    function playSignatureAnimation() {
      const group = $('#sigStrokeGroup');
      const realImg = $('#tanviRealSigImg');
      const tracer = $('#sigPenTracer');
      const core = $('#sigPenCore');
      const replayBtn = $('#sigReplayBtn');
      if (!group || !realImg) return;

      if (sigRafId) cancelAnimationFrame(sigRafId);
      initSignaturePaths();

      if (replayBtn) {
        replayBtn.style.transform = 'rotate(180deg)';
        setTimeout(() => { if (replayBtn) replayBtn.style.transform = 'none'; }, 600);
      }

      // Reset image and vector strokes
      realImg.style.opacity = '0';
      const paths = Array.from(group.querySelectorAll('path'));
      paths.forEach(p => {
        const len = p.getTotalLength();
        p.style.strokeDashoffset = `${len}`;
        p.style.opacity = '1';
      });

      if (tracer) tracer.style.opacity = '0';
      if (core) core.style.opacity = '0';

      const startTime = performance.now() + 180;
      const totalDuration = 2400; // ms

      function updateSigFrame(now) {
        const elapsed = now - startTime;
        if (elapsed < 0) {
          sigRafId = requestAnimationFrame(updateSigFrame);
          return;
        }

        let activePt = null;
        let anyActive = false;

        paths.forEach((p, i) => {
          const def = SIG_PATHS[i];
          const startMs = def.delay * 1000;
          const durMs = def.dur * 1000;
          const progress = Math.max(0, Math.min(1, (elapsed - startMs) / durMs));
          const len = p.getTotalLength();

          // Ease out cubic for natural handwriting flow
          const eased = 1 - Math.pow(1 - progress, 2.5);
          p.style.strokeDashoffset = `${len * (1 - eased)}`;

          if (progress > 0 && progress < 1) {
            anyActive = true;
            try {
              const pt = p.getPointAtLength(len * eased);
              activePt = pt;
            } catch(e) {}
          }
        });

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

        if (elapsed < totalDuration + 150) {
          sigRafId = requestAnimationFrame(updateSigFrame);
        } else {
          // Complete! Crossfade into 100% authentic high-resolution scan
          realImg.style.opacity = '1';
          setTimeout(() => {
            paths.forEach(p => p.style.opacity = '0');
          }, 400);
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
