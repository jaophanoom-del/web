(() => {
  const slides = [...document.querySelectorAll(".slide")];
  const navDots = [...document.querySelectorAll(".nav-dot")];
  const previousButton = document.getElementById("previous-button");
  const nextButton = document.getElementById("next-button");
  const fullscreenButton = document.getElementById("fullscreen-button");
  const deck = document.getElementById("deck");
  let currentIndex = 0;
  let countersPlayed = false;
  let touchStartX = null;

  const stages = {
    owner: {
      eyebrow: "จัดเตรียมเอกสาร · OWNER", title: "เตรียม JSA และรายชื่อให้พร้อม",
      description: "จัดทำ JSA ตรวจชื่อผู้เข้าปฏิบัติงาน และตรวจลายเซ็นให้ครบก่อนส่ง Planner",
      deadline: "พฤหัสบดี<br>ก่อน 15.00 น.", target: "slide-prepare", imageLabel: "Owner จัดเตรียม JSA และรายชื่อ",
      svg: `<svg viewBox="0 0 260 180" role="img" aria-label="Owner จัดเตรียม JSA และรายชื่อ" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="258" height="178" rx="4" fill="#dcece8"/><circle cx="218" cy="43" r="19" fill="#bcd8d2"/><path d="M192 139c4-24 15-36 34-36s31 12 35 36" fill="#137d78"/><circle cx="226" cy="72" r="14" fill="#d4a46d"/><path d="M211 69c2-12 8-18 16-18 9 0 15 7 16 17-7-2-11-5-16-10-4 5-9 9-16 11Z" fill="#12313b"/><rect x="47" y="23" width="112" height="133" rx="3" fill="#fff" stroke="#9dbdb7" stroke-width="2"/><rect x="77" y="16" width="52" height="16" rx="3" fill="#137d78"/><path d="M67 53h61M67 67h48M67 81h57M67 105h45M67 119h57M67 133h38" stroke="#b7cbc7" stroke-width="3" stroke-linecap="round"/><rect x="61" y="98" width="10" height="10" fill="#e4f0ed" stroke="#137d78"/><path d="m63 103 2 2 4-5" fill="none" stroke="#137d78" stroke-width="1.6"/></svg>`
    },
    planner: {
      eyebrow: "รวบรวมและส่งตรวจ · PLANNER", title: "รวบรวม JSA แล้วส่งให้ จป.",
      description: "ตรวจความครบถ้วนของ JSA และส่งพร้อมรายชื่อผู้เข้าปฏิบัติงานให้ จป. ภายในกำหนด",
      deadline: "วันศุกร์<br>ก่อน 12.00 น.", target: "slide-prepare", imageLabel: "Planner รวบรวมเอกสารและส่งต่อให้ จป.",
      svg: `<svg viewBox="0 0 260 180" role="img" aria-label="Planner รวบรวมเอกสารและส่งต่อให้ จป." xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="258" height="178" rx="4" fill="#e5ecef"/><rect x="40" y="40" width="92" height="105" rx="3" fill="#f7faf9" stroke="#aabfbe" stroke-width="2" transform="rotate(-7 40 40)"/><rect x="67" y="27" width="92" height="119" rx="3" fill="#fff" stroke="#8eafaa" stroke-width="2"/><path d="M84 55h56M84 69h48M84 83h56M84 105h48M84 119h56" stroke="#b7cbc7" stroke-width="3" stroke-linecap="round"/><path d="M160 88h48m0 0-12-12m12 12-12 12" fill="none" stroke="#137d78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="204" cy="126" r="20" fill="#c7ded9"/><path d="m195 126 6 6 12-14" fill="none" stroke="#0b625f" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
    },
    safety: {
      eyebrow: "ตรวจ JSA และอบรม · จป. / SAFETY", title: "ตรวจแล้วส่งผลกลับ Planner",
      description: "ตรวจเอกสาร JSA และประวัติอบรมผู้เข้าปฏิบัติงาน จากนั้นส่งผลตรวจและเอกสารกลับให้ Planner",
      deadline: "ก่อน Planner<br>เสนออนุมัติ", target: "slide-review", imageLabel: "จป. ตรวจ JSA และคุณสมบัติผู้ปฏิบัติงาน",
      svg: `<svg viewBox="0 0 260 180" role="img" aria-label="จป. ตรวจ JSA และคุณสมบัติผู้ปฏิบัติงาน" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="258" height="178" rx="4" fill="#f4ead9"/><path d="M48 125c5-29 18-43 39-43s34 14 39 43" fill="#137d78"/><circle cx="87" cy="57" r="20" fill="#d6a56d"/><path d="M64 55c2-20 12-31 25-31 14 0 25 12 26 30l-12-8-14-14-13 14Z" fill="#12313b"/><path d="M58 53c1-17 12-29 29-29 15 0 28 11 29 29" fill="none" stroke="#d9a84f" stroke-width="7" stroke-linecap="round"/><path d="M164 43 207 57v31c0 27-18 41-43 52-25-11-43-25-43-52V57Z" fill="#fff" stroke="#d0ae76" stroke-width="3"/><path d="m143 86 13 13 25-29" fill="none" stroke="#137d78" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M151 126h38" stroke="#d0ae76" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    "planner-submit": {
      eyebrow: "จัดแผนและเสนออนุมัติ · PLANNER", title: "จัดชุด Weekly Plan พร้อม JSA",
      description: "รวบรวมเอกสารที่ผ่านการตรวจ จัดทำ Weekly Plan และเสนอ Plant Director พิจารณาอนุมัติ",
      deadline: "วันศุกร์<br>ก่อน 15.00 น.", target: "slide-review", imageLabel: "Planner จัดทำ Weekly Plan เพื่อเสนออนุมัติ",
      svg: `<svg viewBox="0 0 260 180" role="img" aria-label="Planner จัดทำ Weekly Plan เพื่อเสนออนุมัติ" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="258" height="178" rx="4" fill="#e3efec"/><rect x="40" y="24" width="111" height="132" rx="3" fill="#fff" stroke="#a5c2bd" stroke-width="2"/><path d="M59 47h72M59 61h48M59 91h72M59 105h72M59 119h46" stroke="#bfd2ce" stroke-width="3" stroke-linecap="round"/><rect x="59" y="72" width="72" height="10" fill="#e8f1ef"/><path d="M170 115V62m0 0-13 14m13-14 13 14" fill="none" stroke="#137d78" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="202" cy="119" r="27" fill="#c3ded8"/><path d="m189 119 9 9 18-21" fill="none" stroke="#0b625f" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M160 151h65" stroke="#90b7b0" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    director: {
      eyebrow: "พิจารณาอนุมัติ · PLANT DIRECTOR", title: "อนุมัติก่อนเริ่มปฏิบัติงาน",
      description: "Plant Director พิจารณา Weekly Plan และ JSA ที่ผ่านการตรวจครบถ้วนแล้ว",
      deadline: "ก่อนเริ่มงาน<br>ตาม Weekly Plan", target: "slide-review", imageLabel: "Plant Director พิจารณาอนุมัติเอกสาร",
      svg: `<svg viewBox="0 0 260 180" role="img" aria-label="Plant Director พิจารณาอนุมัติเอกสาร" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="258" height="178" rx="4" fill="#deebe8"/><rect x="40" y="28" width="117" height="126" rx="3" fill="#fff" stroke="#9bbab5" stroke-width="2"/><path d="M60 52h74M60 68h58M60 96h57M60 111h37" stroke="#bfd2ce" stroke-width="3" stroke-linecap="round"/><path d="M72 132c11-12 21 10 31-2 8-9 15-2 23-2" fill="none" stroke="#137d78" stroke-width="2"/><circle cx="187" cy="92" r="42" fill="#b9d8d1"/><circle cx="187" cy="92" r="31" fill="#137d78"/><path d="m171 92 11 11 22-25" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="m167 126-4 30 24-13 24 13-4-30" fill="#d2a15d" stroke="#b78035" stroke-width="2"/></svg>`
    }
  };

  function setSlide(index, options = {}) {
    const nextIndex = Math.max(0, Math.min(slides.length - 1, index));
    const outgoing = slides[currentIndex];
    if (nextIndex !== currentIndex && outgoing) {
      outgoing.classList.add("is-exiting");
      window.setTimeout(() => outgoing.classList.remove("is-exiting"), 240);
    }
    currentIndex = nextIndex;
    const activeSlide = slides[currentIndex];
    slides.forEach((slide, slideIndex) => {
      const active = slideIndex === currentIndex;
      if (active) slide.classList.remove("is-exiting");
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      slide.inert = !active;
    });
    navDots.forEach((dot, dotIndex) => {
      const active = dotIndex === currentIndex;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "step");
      else dot.removeAttribute("aria-current");
    });
    previousButton.disabled = currentIndex === 0;
    nextButton.disabled = currentIndex === slides.length - 1;
    deck.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    if (options.hash !== false) {
      const hashTarget = options.hashTarget || activeSlide.id;
      if (window.location.hash !== `#${hashTarget}`) window.history.pushState({ slide: activeSlide.id }, "", `#${hashTarget}`);
    }
    if (options.focus) {
      const heading = activeSlide.querySelector("h1, h2");
      if (heading) { heading.tabIndex = -1; heading.focus({ preventScroll: true }); }
    }
    if (currentIndex === 0) playCounters();
  }

  function slideIndexForElement(element) {
    const slide = element?.matches?.(".slide") ? element : element?.closest?.(".slide");
    return slide ? slides.indexOf(slide) : -1;
  }

  function playCounters() {
    if (countersPlayed) return;
    countersPlayed = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.querySelectorAll(".count-up").forEach((counter) => { counter.textContent = counter.dataset.value; });
      return;
    }
    document.querySelectorAll(".count-up").forEach((counter) => {
      const goal = Number(counter.dataset.value) || 0;
      const start = performance.now();
      const draw = (now) => {
        const portion = Math.min(1, (now - start) / 650);
        counter.textContent = String(Math.round(goal * (1 - (1 - portion) ** 3)));
        if (portion < 1) requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    });
  }

  function initVantaBackground() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!window.THREE || !window.VANTA?.BIRDS) return;
    try {
      window.VANTA.BIRDS({
        el: "#vanta-bg",
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1,
        scaleMobile: 1,
        backgroundColor: 0xf8fff8,
        color1: 0x5c4eff,
        color2: 0xffff,
        wingSpan: 12,
        separation: 50,
        alignment: 80,
        cohesion: 60,
        quantity: 2
      });
    } catch (_) {
      // The pale CSS background remains if WebGL is unavailable.
    }
  }

  function selectStage(key) {
    const stage = stages[key];
    if (!stage) return;
    document.querySelectorAll("[data-select-stage]").forEach((node) => {
      const selected = node.dataset.selectStage === key;
      node.classList.toggle("is-selected", selected);
      node.setAttribute("aria-pressed", String(selected));
    });
    const art = document.getElementById("stage-art");
    art.innerHTML = stage.svg;
    art.setAttribute("aria-label", `ภาพประกอบ: ${stage.imageLabel}`);
    art.classList.remove("is-changing");
    void art.offsetWidth;
    art.classList.add("is-changing");
    document.getElementById("stage-eyebrow").textContent = stage.eyebrow;
    document.getElementById("stage-title").textContent = stage.title;
    document.getElementById("stage-description").textContent = stage.description;
    document.getElementById("stage-deadline").innerHTML = stage.deadline;
    const stageLink = document.getElementById("stage-link");
    stageLink.href = `#${stage.target}`;
    stageLink.dataset.slideId = stage.target;
    stageLink.removeAttribute("data-scroll-id");
  }

  document.addEventListener("click", (event) => {
    const stageButton = event.target.closest("[data-select-stage]");
    if (stageButton) { selectStage(stageButton.dataset.selectStage); return; }
    const slideLink = event.target.closest("[data-slide-id]");
    if (slideLink) {
      event.preventDefault();
      const targetSlide = document.getElementById(slideLink.dataset.slideId);
      const index = slideIndexForElement(targetSlide);
      if (index >= 0) {
        const scrollId = slideLink.dataset.scrollId;
        setSlide(index, { focus: true, hashTarget: scrollId || targetSlide.id });
        if (scrollId) requestAnimationFrame(() => document.getElementById(scrollId)?.scrollIntoView({ behavior: "smooth", block: "center" }));
      }
      return;
    }
    const dot = event.target.closest("[data-go]");
    if (dot) setSlide(Number(dot.dataset.go), { focus: true });
  });

  previousButton.addEventListener("click", () => setSlide(currentIndex - 1));
  nextButton.addEventListener("click", () => setSlide(currentIndex + 1));
  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target;
    if (target.matches("input, textarea, select, [contenteditable='true']") || target.closest("button, a, [role='button']")) return;
    if (["ArrowRight", "PageDown", " "].includes(event.key)) { event.preventDefault(); setSlide(currentIndex + 1); }
    else if (["ArrowLeft", "PageUp"].includes(event.key)) { event.preventDefault(); setSlide(currentIndex - 1); }
    else if (event.key === "Home") { event.preventDefault(); setSlide(0); }
    else if (event.key === "End") { event.preventDefault(); setSlide(slides.length - 1); }
  });

  document.querySelectorAll("[data-select-stage]").forEach((node) => {
    node.addEventListener("keydown", (event) => {
      if (!["ArrowRight", "ArrowLeft"].includes(event.key)) return;
      event.preventDefault();
      const nodes = [...document.querySelectorAll("[data-select-stage]")];
      const here = nodes.indexOf(node);
      const next = nodes[(here + (event.key === "ArrowRight" ? 1 : -1) + nodes.length) % nodes.length];
      next.focus();
      selectStage(next.dataset.selectStage);
    });
  });

  deck.addEventListener("touchstart", (event) => { touchStartX = event.changedTouches[0]?.clientX ?? null; }, { passive: true });
  deck.addEventListener("touchend", (event) => {
    if (touchStartX === null) return;
    const distance = (event.changedTouches[0]?.clientX ?? touchStartX) - touchStartX;
    if (Math.abs(distance) > 70) setSlide(currentIndex + (distance < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });

  fullscreenButton.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (_) { /* Fullscreen may be disabled in embedded browsers. */ }
  });
  document.addEventListener("fullscreenchange", () => {
    const active = Boolean(document.fullscreenElement);
    fullscreenButton.setAttribute("aria-label", active ? "ออกจากเต็มหน้าจอ" : "เปิดเต็มหน้าจอ");
    fullscreenButton.setAttribute("title", active ? "ออกจากเต็มหน้าจอ" : "เต็มหน้าจอ");
  });

  function followHash() {
    const hashId = decodeURIComponent(window.location.hash.slice(1));
    const index = slideIndexForElement(hashId ? document.getElementById(hashId) : slides[0]);
    if (index >= 0 && index !== currentIndex) setSlide(index, { hash: false });
  }
  window.addEventListener("popstate", followHash);
  window.addEventListener("hashchange", followHash);

  const initialHash = decodeURIComponent(window.location.hash.slice(1));
  const initialIndex = slideIndexForElement(initialHash ? document.getElementById(initialHash) : null);
  if (initialIndex >= 0) setSlide(initialIndex, { hash: false });
  else playCounters();
  initVantaBackground();
})();
