/**
 * Interactive Magic for Saanvi's Birthday Surprise
 * - Hydrates personal photo, video, and letter from window.BIRTHDAY_CONFIG
 * - Smooth page routing (#home, #gifts, #video, #message)
 * - Ambient twinkling stars & pastel sparkle bursts
 * - Animated hopping bunny cursor (desktop pointers only, never blocks clicks)
 * - Playful escaping NO button + exact refusal message modal
 * - Dreamy YES reveal transition into the two-part gift selection
 */

(function () {
  "use strict";

  const config = window.BIRTHDAY_CONFIG || {};
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const ROUTES = ["home", "gifts", "video", "message"];
  let currentRoute = "home";
  let yesTimer = null;
  let localVideoObjectUrl = null;
  let noEscapeCount = 0;

  // Playful little whispers when the NO button hops away
  const NO_QUIPS = [
    "nope~",
    "try again!",
    "not that one!",
    "nice try ✦",
    "catch me!",
    "the stars say yes!",
  ];

  // =========================================================================
  // 1. HYDRATE PERSONALIZATION FROM config.js
  // =========================================================================
  function hydrateConfig() {
    const recipient = config.recipientName || "SAANVI";
    const creator = config.creatorName || "Aashima";

    const nameEl = document.getElementById("recipientNameDisplay");
    if (nameEl) nameEl.textContent = recipient;

    const senderEl = document.getElementById("inviteSender");
    if (senderEl) senderEl.textContent = `— ${creator} has sent you a gift!`;

    // Photo
    const photoCfg = config.photo || {};
    const photoImg = document.getElementById("saanviPhoto");
    const captionEl = document.getElementById("photoCaption");
    const dateTagEl = document.getElementById("photoDateTag");
    if (photoImg && photoCfg.src) {
      photoImg.src = photoCfg.src;
      photoImg.alt = photoCfg.alt || `Birthday photograph of ${recipient}`;
    }
    if (captionEl && photoCfg.caption) captionEl.textContent = photoCfg.caption;
    if (dateTagEl && photoCfg.dateTag) dateTagEl.textContent = photoCfg.dateTag;

    // Video
    const videoCfg = config.video || {};
    const videoEl = document.getElementById("birthdayVideo");
    const videoPlaceholder = document.getElementById("videoPlaceholder");
    const videoTitle = document.getElementById("video-heading");
    const videoSubtitle = document.getElementById("videoSubtitle");
    const videoNote = document.getElementById("videoNote");

    if (videoTitle && videoCfg.title) videoTitle.textContent = videoCfg.title;
    if (videoSubtitle && videoCfg.subtitle) videoSubtitle.textContent = videoCfg.subtitle;
    if (videoNote && videoCfg.note) videoNote.textContent = videoCfg.note;

    if (videoEl) {
      if (videoCfg.poster) videoEl.poster = videoCfg.poster;
      if (videoCfg.src && videoCfg.src.trim() !== "") {
        videoEl.src = videoCfg.src;
        videoEl.hidden = false;
        if (videoPlaceholder) videoPlaceholder.hidden = true;

        // If the configured file isn't found yet, gracefully show placeholder
        videoEl.addEventListener("error", () => {
          videoEl.hidden = true;
          if (videoPlaceholder) videoPlaceholder.hidden = false;
        });
      }
    }

    // Letter
    const letterCfg = config.letter || {};
    const eyebrowEl = document.getElementById("letterEyebrow");
    const titleEl = document.getElementById("letter-heading");
    const dateEl = document.getElementById("letterDate");
    const greetingEl = document.getElementById("letterGreeting");
    const paragraphsEl = document.getElementById("letterParagraphs");
    const closingEl = document.getElementById("letterClosing");
    const signatureEl = document.getElementById("letterSignature");
    const psEl = document.getElementById("letterPS");

    if (eyebrowEl && letterCfg.eyebrow) eyebrowEl.textContent = letterCfg.eyebrow;
    if (titleEl && letterCfg.title) titleEl.textContent = letterCfg.title;
    if (dateEl && letterCfg.date) dateEl.textContent = letterCfg.date;
    if (greetingEl && letterCfg.greeting) greetingEl.textContent = letterCfg.greeting;
    if (closingEl && letterCfg.closing) closingEl.textContent = letterCfg.closing;
    if (signatureEl && letterCfg.signature) signatureEl.textContent = letterCfg.signature;

    if (paragraphsEl && Array.isArray(letterCfg.paragraphs)) {
      paragraphsEl.innerHTML = "";
      letterCfg.paragraphs.forEach((text) => {
        if (!text || !text.trim()) return;
        const p = document.createElement("p");
        p.textContent = text;
        paragraphsEl.appendChild(p);
      });
    }

    if (psEl) {
      if (letterCfg.ps && letterCfg.ps.trim() !== "") {
        psEl.textContent = letterCfg.ps;
        psEl.hidden = false;
      } else {
        psEl.hidden = true;
      }
    }
  }

  // =========================================================================
  // 2. AMBIENT TWINKLING STARFIELD
  // =========================================================================
  function createAmbientStars() {
    const container = document.getElementById("ambientStars");
    if (!container) return;

    const starCount = window.innerWidth < 600 ? 28 : 48;
    const frag = document.createDocumentFragment();

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("span");
      const isDiamond = i % 5 === 0;
      star.className = isDiamond ? "ambient-star is-diamond" : "ambient-star";

      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const dur = 3.2 + Math.random() * 4.4;
      const delay = -(Math.random() * 6);

      star.style.left = `${x.toFixed(2)}%`;
      star.style.top = `${y.toFixed(2)}%`;
      star.style.setProperty("--twinkle-dur", `${dur.toFixed(2)}s`);
      star.style.setProperty("--twinkle-delay", `${delay.toFixed(2)}s`);

      if (isDiamond) {
        const size = 9 + Math.random() * 10;
        star.style.fontSize = `${size.toFixed(1)}px`;
        star.textContent = i % 10 === 0 ? "✦" : "✧";
      } else {
        const size = 2.5 + Math.random() * 3.8;
        star.style.width = `${size.toFixed(1)}px`;
        star.style.height = `${size.toFixed(1)}px`;
      }

      frag.appendChild(star);
    }

    container.appendChild(frag);
  }

  // =========================================================================
  // 3. PAGE ROUTING & SMOOTH TRANSITIONS
  // =========================================================================
  function pauseVideoIfPlaying() {
    const videoEl = document.getElementById("birthdayVideo");
    if (videoEl && !videoEl.paused) {
      videoEl.pause();
    }
  }

  function resetNoButton() {
    const noBtn = document.getElementById("noButton");
    const noSlot = document.getElementById("noSlot");
    if (!noBtn) return;
    if (noSlot && noBtn.parentElement !== noSlot) {
      noSlot.appendChild(noBtn);
    }
    noBtn.classList.remove("is-runaway");
    noBtn.style.left = "";
    noBtn.style.top = "";
    noEscapeCount = 0;
  }

  function navigateTo(route, updateHash = true) {
    const target = ROUTES.includes(route) ? route : "home";
    if (target !== "video") {
      pauseVideoIfPlaying();
    }
    if (target !== "home") {
      resetNoButton();
    }

    currentRoute = target;

    document.querySelectorAll(".page-view").forEach((section) => {
      const isTarget = section.dataset.page === target;
      section.classList.toggle("is-active", isTarget);
    });

    document.querySelectorAll(".mini-nav-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.nav === target);
    });

    if (updateHash) {
      const desiredHash = `#${target}`;
      if (window.location.hash !== desiredHash) {
        window.location.hash = desiredHash;
      }
    }

    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function bindNavigation() {
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", (event) => {
        event.preventDefault();
        const target = el.getAttribute("data-nav");
        if (target) {
          navigateTo(target);
        }
      });
    });

    window.addEventListener("hashchange", () => {
      const hashRoute = window.location.hash.replace("#", "").trim().toLowerCase();
      if (ROUTES.includes(hashRoute) && hashRoute !== currentRoute) {
        navigateTo(hashRoute, false);
      } else if (!hashRoute && currentRoute !== "home") {
        navigateTo("home", false);
      }
    });

    const initialHash = window.location.hash.replace("#", "").trim().toLowerCase();
    navigateTo(ROUTES.includes(initialHash) ? initialHash : "home", false);
  }

  // =========================================================================
  // 4. SPARKLE BURST EFFECT (for YES celebration)
  // =========================================================================
  function spawnSparkleBurst(originX, originY, count = 26) {
    const layer = document.getElementById("sparkleBurstLayer");
    if (!layer || prefersReducedMotion) return;

    const glyphs = ["✦", "✧", "⋆", "♡", "·", "🌙"];
    const colors = ["#f4a6cc", "#b795ea", "#9ec7ff", "#e8eaf6", "#ffcae2", "#d8c4fa"];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const dist = 70 + Math.random() * 190;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 20;
      const dur = 0.85 + Math.random() * 0.7;

      el.textContent = glyphs[i % glyphs.length];
      el.style.left = `${originX}px`;
      el.style.top = `${originY}px`;
      el.style.color = colors[i % colors.length];
      el.style.fontSize = `${14 + Math.random() * 16}px`;
      el.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      el.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      el.style.setProperty("--rot", `${(Math.random() - 0.5) * 260}deg`);
      el.style.setProperty("--burst-dur", `${dur.toFixed(2)}s`);

      layer.appendChild(el);
      window.setTimeout(() => el.remove(), dur * 1000 + 80);
    }
  }

  // =========================================================================
  // 5. YES BUTTON REVEAL
  // =========================================================================
  function initYesButton() {
    const yesBtn = document.getElementById("yesButton");
    const overlay = document.getElementById("yesOverlay");
    const progressBar = document.getElementById("yesProgressBar");
    const continueBtn = document.getElementById("yesContinueBtn");
    if (!yesBtn || !overlay) return;

    function finishReveal() {
      if (yesTimer) {
        window.clearTimeout(yesTimer);
        yesTimer = null;
      }
      overlay.hidden = true;
      if (progressBar) progressBar.classList.remove("is-running");
      navigateTo("gifts");
    }

    yesBtn.addEventListener("click", () => {
      resetNoButton();
      const rect = yesBtn.getBoundingClientRect();
      spawnSparkleBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 30);

      // Show animated reveal overlay
      overlay.hidden = false;
      if (progressBar) {
        progressBar.classList.remove("is-running");
        void progressBar.offsetWidth;
        progressBar.classList.add("is-running");
      }

      // Secondary dreamy burst near center
      window.setTimeout(() => {
        spawnSparkleBurst(window.innerWidth * 0.5, window.innerHeight * 0.42, 22);
      }, 280);

      if (yesTimer) window.clearTimeout(yesTimer);
      yesTimer = window.setTimeout(finishReveal, 2850);
    });

    if (continueBtn) {
      continueBtn.addEventListener("click", finishReveal);
    }
  }

  // =========================================================================
  // 6. PLAYFUL NO BUTTON & EXACT REFUSAL MODAL
  // =========================================================================
  function showNoQuip(x, y) {
    const layer = document.getElementById("noQuipLayer");
    if (!layer) return;
    const quip = document.createElement("span");
    quip.className = "no-quip";
    quip.textContent = NO_QUIPS[noEscapeCount % NO_QUIPS.length];
    quip.style.left = `${x}px`;
    quip.style.top = `${y}px`;
    layer.appendChild(quip);
    window.setTimeout(() => quip.remove(), 1200);
  }

  function initNoButton() {
    const noBtn = document.getElementById("noButton");
    const yesBtn = document.getElementById("yesButton");
    const noModal = document.getElementById("noModal");
    const noModalClose = document.getElementById("noModalClose");
    if (!noBtn || !noModal) return;

    let lastMoveTime = 0;

    function openNoModal() {
      noModal.hidden = false;
      resetNoButton();
      if (noModalClose) noModalClose.focus();
    }

    function closeNoModal() {
      noModal.hidden = true;
    }

    function moveNoButtonAway(cursorX, cursorY) {
      if (currentRoute !== "home" || !noModal.hidden) return;
      const now = performance.now();
      if (now - lastMoveTime < 160) return;

      const rect = noBtn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dist = Math.hypot(cursorX - centerX, cursorY - centerY);

      const triggerRadius = 92;
      if (dist > triggerRadius) return;

      lastMoveTime = now;
      const pad = 24;
      const maxX = Math.max(pad, window.innerWidth - rect.width - pad);
      const maxY = Math.max(82, window.innerHeight - rect.height - pad);
      const yesRect = yesBtn ? yesBtn.getBoundingClientRect() : null;

      let nextX = centerX - rect.width / 2;
      let nextY = centerY - rect.height / 2;

      for (let attempt = 0; attempt < 22; attempt++) {
        const candX = pad + Math.random() * (maxX - pad);
        const candY = 82 + Math.random() * Math.max(40, maxY - 82);
        const candDistCursor = Math.hypot(candX + rect.width / 2 - cursorX, candY + rect.height / 2 - cursorY);

        let overlapsYes = false;
        if (yesRect) {
          const margin = 30;
          overlapsYes =
            candX < yesRect.right + margin &&
            candX + rect.width > yesRect.left - margin &&
            candY < yesRect.bottom + margin &&
            candY + rect.height > yesRect.top - margin;
        }

        if (candDistCursor > 150 && !overlapsYes) {
          nextX = candX;
          nextY = candY;
          break;
        }
      }

      // First jump moves the button to body so position: fixed always tracks the viewport
      if (!noBtn.classList.contains("is-runaway")) {
        document.body.appendChild(noBtn);
        noBtn.style.left = `${rect.left}px`;
        noBtn.style.top = `${rect.top}px`;
        noBtn.classList.add("is-runaway");
        void noBtn.offsetWidth;
      }

      showNoQuip(centerX, centerY - 18);
      noBtn.style.left = `${Math.round(nextX)}px`;
      noBtn.style.top = `${Math.round(nextY)}px`;
      noEscapeCount++;
    }

    // Only activate proximity dodging on non-touch fine-pointer desktops
    if (hasFinePointer && !prefersReducedMotion) {
      document.addEventListener(
        "mousemove",
        (e) => {
          moveNoButtonAway(e.clientX, e.clientY);
        },
        { passive: true }
      );
    }

    // If the visitor manages to click (or tap on mobile!), show the exact message
    noBtn.addEventListener("click", (e) => {
      e.preventDefault();
      openNoModal();
    });

    if (noModalClose) {
      noModalClose.addEventListener("click", closeNoModal);
    }

    noModal.addEventListener("click", (e) => {
      if (e.target === noModal) closeNoModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !noModal.hidden) {
        closeNoModal();
      }
    });

    window.addEventListener("resize", () => {
      if (noBtn.classList.contains("is-runaway")) {
        resetNoButton();
      }
    });
  }

  // =========================================================================
  // 7. ANIMATED HOPPING BUNNY CURSOR (desktop only, pointer-events: none)
  // =========================================================================
  function initBunnyCursor() {
    if (!hasFinePointer) return;
    const bunny = document.getElementById("bunnyCursor");
    if (!bunny) return;

    const sparkleLayer = document.getElementById("sparkleBurstLayer");
    let targetX = -120;
    let targetY = -120;
    let currentX = -120;
    let currentY = -120;
    let initialized = false;
    let lastTrailTime = 0;
    let rafId = null;

    function spawnTrailSparkle(x, y) {
      if (!sparkleLayer || prefersReducedMotion) return;
      const now = performance.now();
      if (now - lastTrailTime < 110) return;
      lastTrailTime = now;

      const s = document.createElement("span");
      s.className = "trail-sparkle";
      s.textContent = Math.random() > 0.5 ? "✦" : "·";
      s.style.left = `${x + (Math.random() - 0.5) * 14}px`;
      s.style.top = `${y + 18 + (Math.random() - 0.5) * 8}px`;
      sparkleLayer.appendChild(s);
      window.setTimeout(() => s.remove(), 680);
    }

    function animate() {
      const dx = targetX - currentX;
      const dy = targetY - currentY;
      const speed = Math.hypot(dx, dy);

      currentX += dx * 0.14;
      currentY += dy * 0.14;

      if (Math.abs(dx) > 0.7) {
        bunny.classList.toggle("is-facing-left", dx < 0);
      }

      const isMoving = speed > 2.2;
      bunny.classList.toggle("is-hopping", isMoving);

      if (isMoving && speed > 14) {
        spawnTrailSparkle(currentX, currentY);
      }

      bunny.style.transform = `translate3d(${(currentX - 26).toFixed(1)}px, ${(currentY - 30).toFixed(1)}px, 0)`;
      rafId = window.requestAnimationFrame(animate);
    }

    document.addEventListener(
      "mousemove",
      (e) => {
        // Sit slightly to the lower-right of the real pointer so clicking stays effortless
        targetX = e.clientX + 26;
        targetY = e.clientY + 26;

        if (!initialized) {
          initialized = true;
          currentX = targetX;
          currentY = targetY;
          bunny.classList.add("is-visible");
          if (!rafId) animate();
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      bunny.classList.remove("is-visible");
    });

    document.addEventListener("mouseenter", () => {
      if (initialized) bunny.classList.add("is-visible");
    });
  }

  // =========================================================================
  // 8. DISCREET LOCAL VIDEO PREVIEW (when config.js video.src is empty)
  // =========================================================================
  function initLocalVideoPreview() {
    const picker = document.getElementById("localVideoPicker");
    const videoEl = document.getElementById("birthdayVideo");
    const placeholder = document.getElementById("videoPlaceholder");
    if (!picker || !videoEl) return;

    picker.addEventListener("change", () => {
      const file = picker.files && picker.files[0];
      if (!file) return;
      if (localVideoObjectUrl) URL.revokeObjectURL(localVideoObjectUrl);
      localVideoObjectUrl = URL.createObjectURL(file);
      videoEl.src = localVideoObjectUrl;
      videoEl.hidden = false;
      if (placeholder) placeholder.hidden = true;
      videoEl.load();
    });
  }

  // =========================================================================
  // BOOT
  // =========================================================================
  hydrateConfig();
  createAmbientStars();
  bindNavigation();
  initYesButton();
  initNoButton();
  initBunnyCursor();
  initLocalVideoPreview();
})();
