(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const {
    editor,
    heroServices,
    clients,
    metrics,
    workSections,
    shortFormReels,
    services,
    credits,
    rates,
    testimonials,
    footerMetrics
  } = data;

  const qs = (s) => document.querySelector(s);
  const qsa = (s) => Array.from(document.querySelectorAll(s));
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Populate Hero & Identity
  qs("#hero-bg-img").src = editor.heroPoster;
  qs("#hero-card-thumb").src = editor.portrait || editor.heroPoster;
  qs("#hero-location").textContent = editor.location;
  qs("#hero-editor-name").textContent = editor.name.split(" ")[0];
  qs("#hero-editor-role").textContent = editor.role;
  qs("#hero-summary").textContent = editor.heroSummary;
  qs("#hero-wordmark").textContent = editor.brand;
  qs("#footer-giant-brand").textContent = editor.brand;
  qs("#footer-copy-brand").textContent = editor.brand;
  qs("#footer-bio").textContent = editor.heroSummary;
  qs("#footer-location").textContent = editor.location;
  qs("#footer-hours").textContent = editor.hours;
  qs("#direct-email").textContent = editor.email;
  qs("#direct-email").href = `mailto:${editor.email}`;

  qs("#hero-services-list").innerHTML = heroServices.map((s) => `<li>${s}</li>`).join("");

  // Floating Dock Navigation
  const dockMenuBtn = qs("#dock-menu-btn");
  const dockDrawer = qs("#dock-drawer");
  dockMenuBtn.addEventListener("click", () => {
    const open = dockMenuBtn.getAttribute("aria-expanded") === "true";
    dockMenuBtn.setAttribute("aria-expanded", String(!open));
    dockDrawer.hidden = open;
  });
  qsa("#dock-drawer a").forEach((a) => {
    a.addEventListener("click", () => {
      dockMenuBtn.setAttribute("aria-expanded", "false");
      dockDrawer.hidden = true;
    });
  });

  // ---------------------------------------------------------
  // Centered 9:16 Niche Sections (6 smooth rounded cards each)
  // ---------------------------------------------------------
  const workSectionsEl = qs("#work-sections");
  const allWorkItems = [];

  workSectionsEl.innerHTML = workSections
    .map((sec) => {
      const cardsHtml = sec.items
        .map((item, idx) => {
          allWorkItems.push({ ...item, sectionTitle: sec.title });
          const hasVideo = Boolean(item.videoUrl);
          const mediaHtml = hasVideo
            ? `<video
                class="reel-card-video"
                src="${item.videoUrl}"
                poster="${item.poster}"
                autoplay
                muted
                loop
                playsinline
                preload="metadata"
              ></video>`
            : `<img src="${item.poster}" alt="${item.title}" loading="lazy" />`;

          const topRightControl = hasVideo
            ? `<span
                role="button"
                tabindex="0"
                class="reel-card-sound"
                data-sound-toggle
                aria-pressed="false"
                aria-label="Unmute ${item.title}"
                title="Toggle sound"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <line x1="23" y1="9" x2="17" y2="15"></line>
                  <line x1="17" y1="9" x2="23" y2="15"></line>
                </svg>
              </span>`
            : `<span class="reel-card-play" aria-hidden="true">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="7,5 19,12 7,19"></polygon>
                </svg>
              </span>`;

          return `
            <article
              class="reel-card-9x16 ${hasVideo ? "has-live-video" : "is-motion-preview"}"
              data-work-id="${item.id}"
              data-scroll-reveal
              tabindex="0"
              role="button"
              style="transition-delay:${(idx % 3) * 75}ms"
              aria-label="Screen ${item.title}"
            >
              ${mediaHtml}
              <div class="reel-card-scrim" aria-hidden="true"></div>
              <div class="reel-card-top">
                ${topRightControl}
              </div>
              <div class="reel-card-meta">
                <strong>${item.title}</strong>
                <span>${item.client} · 9:16</span>
              </div>
            </article>`;
        })
        .join("");

      return `
        <section class="niche-section" id="${sec.id}">
          <div class="container cal-bar">
            <div class="cal-side"><span class="cal-tick"></span><span>${sec.tag}</span></div>
            <span class="cal-plus">+</span>
            <div class="cal-side cal-right"><span class="cal-tick"></span><span>${sec.year}</span></div>
          </div>

          <div class="container">
            <div class="niche-header" data-scroll-reveal>
              <h2 class="niche-title">${sec.title}</h2>
              <p class="niche-subtitle">${sec.subtitle}</p>
            </div>

            <div class="niche-grid-6">
              ${cardsHtml}
            </div>
          </div>
        </section>`;
    })
    .join("");

  // Smart viewport autoplay/pause for live 9:16 card videos
  const cardVideos = qsa(".reel-card-video");
  if (cardVideos.length && "IntersectionObserver" in window) {
    const vidObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target;
          if (entry.isIntersecting) {
            vid.play().catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.2 }
    );
    cardVideos.forEach((v) => vidObserver.observe(v));
  }

  // Per-card mute/unmute toggle without opening modal
  qsa("[data-sound-toggle]").forEach((toggle) => {
    const handleToggle = (e) => {
      e.stopPropagation();
      e.preventDefault();
      const card = toggle.closest(".reel-card-9x16");
      const vid = card ? card.querySelector("video") : null;
      if (!vid) return;
      const nextMuted = !vid.muted;
      // Mute other card videos when unmuting this one
      if (!nextMuted) {
        qsa(".reel-card-video").forEach((other) => {
          if (other !== vid) other.muted = true;
        });
        qsa("[data-sound-toggle]").forEach((btn) => {
          if (btn !== toggle) {
            btn.setAttribute("aria-pressed", "false");
            btn.innerHTML =
              '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
          }
        });
      }
      vid.muted = nextMuted;
      if (!vid.muted) vid.play().catch(() => {});
      const unmuted = !vid.muted;
      toggle.setAttribute("aria-pressed", String(unmuted));
      toggle.innerHTML = unmuted
        ? '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path></svg>'
        : '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>';
    };
    toggle.addEventListener("click", handleToggle);
    toggle.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") handleToggle(e);
    });
  });

  // ---------------------------------------------------------
  // Cinematic Blur Spotlight (Zero-Reload In-Place Card Lift)
  // ---------------------------------------------------------
  const spotBackdrop = qs("#spotlight-backdrop");
  const spotCloseBtn = qs("#spotlight-close-btn");
  let activeSpotCard = null;
  let spotClosing = false;

  function openSpotlight(cardEl) {
    if (activeSpotCard === cardEl) {
      // Clicking the raised video toggles play/pause smoothly
      const vid = cardEl.querySelector("video");
      if (vid) {
        if (vid.paused) vid.play().catch(() => {});
        else vid.pause();
      }
      return;
    }
    if (activeSpotCard) return;

    spotClosing = false;
    activeSpotCard = cardEl;

    // Mute & pause other background cards so this exact video takes audio focus
    const activeVid = cardEl.querySelector("video");
    qsa(".reel-card-video").forEach((v) => {
      if (v !== activeVid) {
        v.muted = true;
        v.pause();
      }
    });
    qsa("[data-sound-toggle]").forEach((b) => b.setAttribute("aria-pressed", "false"));

    if (activeVid) {
      activeVid.muted = false;
      activeVid.play().catch(() => {
        activeVid.muted = true;
        activeVid.play().catch(() => {});
      });
    }

    // Measure card position relative to viewport center and compute smooth scale
    const rect = cardEl.getBoundingClientRect();
    const targetH = Math.min(window.innerHeight * 0.86, 720);
    const scale = Math.max(1.08, Math.min(targetH / Math.max(1, rect.height), (window.innerWidth * 0.9) / Math.max(1, rect.width)));
    const dx = window.innerWidth / 2 - (rect.left + rect.width / 2);
    const dy = window.innerHeight / 2 - (rect.top + rect.height / 2);

    spotBackdrop.hidden = false;
    spotCloseBtn.hidden = false;
    document.body.classList.add("has-spotlight");
    document.body.style.overflow = "hidden";
    cardEl.classList.add("is-spotlight-open");

    // Force style flush so backdrop blur & card lift animate smoothly together
    void spotBackdrop.offsetWidth;
    spotBackdrop.classList.add("is-open");
    spotCloseBtn.classList.add("is-open");
    cardEl.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;
  }

  function closeSpotlight() {
    if (!activeSpotCard || spotClosing) return;
    spotClosing = true;
    const cardEl = activeSpotCard;
    const activeVid = cardEl.querySelector("video");

    if (activeVid) {
      activeVid.muted = true;
    }
    spotBackdrop.classList.remove("is-open");
    spotCloseBtn.classList.remove("is-open");
    cardEl.style.transform = "";

    setTimeout(() => {
      cardEl.classList.remove("is-spotlight-open");
      spotBackdrop.hidden = true;
      spotCloseBtn.hidden = true;
      document.body.classList.remove("has-spotlight");
      document.body.style.overflow = "";

      // Resume visible grid videos muted
      qsa(".reel-card-video").forEach((v) => {
        const r = v.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) {
          v.muted = true;
          v.play().catch(() => {});
        }
      });

      activeSpotCard = null;
      spotClosing = false;
      cardEl.focus();
    }, prefersReduced ? 0 : 440);
  }

  spotCloseBtn.addEventListener("click", closeSpotlight);
  spotBackdrop.addEventListener("click", closeSpotlight);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && activeSpotCard) closeSpotlight();
  });

  qsa(".reel-card-9x16").forEach((card) => {
    card.addEventListener("click", () => openSpotlight(card));
    card.addEventListener("keydown", (e) => {
      if (e.target === card && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        openSpotlight(card);
      }
    });
  });

  // ---------------------------------------------------------
  // (02) Clients Marquee & Count-up Metrics
  // ---------------------------------------------------------
  const doubledClients = [...clients, ...clients];
  qs("#marquee-track").innerHTML = doubledClients
    .map((name) => `<div class="client-logo-card">${name}</div>`)
    .join("");

  qs("#metrics-grid").innerHTML = metrics
    .map(
      (m) => `
      <div class="metric-cell" data-scroll-reveal>
        <span>${m.index}</span>
        <strong class="count-num" data-target="${m.value}" data-suffix="${m.suffix}">0${m.suffix}</strong>
        <p>${m.label}</p>
      </div>`
    )
    .join("");

  // ---------------------------------------------------------
  // (03) Short-Form Reels Interactive Phone
  // ---------------------------------------------------------
  const sfTrack = qs("#short-form");
  const sfTimecode = qs("#sf-timecode");
  const sfRuntime = qs("#sf-runtime");
  const sfWordLeft = qs("#sf-word-left");
  const sfWordRight = qs("#sf-word-right");
  const reelStill = qs("#reel-still");
  const reelVideo = qs("#reel-video");
  const reelMediaLayer = qs("#reel-media-layer");
  const reelMuteBtn = qs("#reel-mute-btn");
  const reelSoundIcon = qs("#reel-sound-icon");
  const reelPlayBtn = qs("#reel-play-btn");
  const reelHandle = qs("#reel-handle");
  const reelCaption = qs("#reel-caption");
  const reelLikesLabel = qs("#reel-likes-label");
  const reelCommentsLabel = qs("#reel-comments-label");
  const reelSharesLabel = qs("#reel-shares-label");
  const reelLikeBtn = qs("#reel-like-btn");
  const reelSaveBtn = qs("#reel-save-btn");
  const reelCommentBtn = qs("#reel-comment-btn");
  const reelShareBtn = qs("#reel-share-btn");
  const reelCommentsSheet = qs("#reel-comments-sheet");
  const reelCommentsBackdrop = qs("#reel-comments-backdrop");
  const sheetCloseBtn = qs("#sheet-close-btn");
  const sheetList = qs("#sheet-comments-list");
  const reelToast = qs("#reel-toast");

  let activeReelIndex = 0;
  const likedState = {};
  const savedState = {};

  function showToast(msg) {
    reelToast.textContent = msg;
    reelToast.hidden = false;
    setTimeout(() => {
      reelToast.hidden = true;
    }, 1500);
  }

  function openCommentsSheet() {
    const reel = shortFormReels[activeReelIndex];
    sheetList.innerHTML = (reel.comments || [])
      .map(
        (c) => `
        <div class="sheet-comment">
          <div class="sheet-avatar" style="background:${c.tint || "#DB3903"}">${c.user.slice(0, 1).toUpperCase()}</div>
          <div>
            <div><span class="sheet-comment-user">${c.user}</span><span class="sheet-comment-time">${c.time}</span></div>
            <p class="sheet-comment-text">${c.text}</p>
            <div class="sheet-comment-meta"><span>${c.likes} likes</span>${c.replies ? `<span>View ${c.replies} replies</span>` : ""}</div>
          </div>
        </div>`
      )
      .join("");
    reelCommentsBackdrop.hidden = false;
    reelCommentsSheet.hidden = false;
    reelCommentBtn.setAttribute("aria-expanded", "true");
  }

  function closeCommentsSheet() {
    reelCommentsBackdrop.hidden = true;
    reelCommentsSheet.hidden = true;
    reelCommentBtn.setAttribute("aria-expanded", "false");
  }

  function setActiveReel(index) {
    const nextIdx = Math.max(0, Math.min(shortFormReels.length - 1, index));
    const reel = shortFormReels[nextIdx];
    activeReelIndex = nextIdx;

    sfTimecode.textContent = reel.timecode;
    sfRuntime.textContent = `RUNTIME — ${reel.runtime}`;
    reelHandle.textContent = reel.handle;
    reelCaption.textContent = reel.caption;
    reelCommentsLabel.textContent = reel.commentsCount;
    reelSharesLabel.textContent = reel.sharesCount;

    const isLiked = !!likedState[reel.id];
    const isSaved = !!savedState[reel.id];
    reelLikeBtn.classList.toggle("is-liked", isLiked);
    reelLikeBtn.setAttribute("aria-pressed", String(isLiked));
    reelLikesLabel.textContent = isLiked ? "Liked" : reel.likes;

    reelSaveBtn.classList.toggle("is-saved", isSaved);
    reelSaveBtn.setAttribute("aria-pressed", String(isSaved));

    if (reel.videoUrl) {
      reelStill.hidden = true;
      reelVideo.hidden = false;
      reelVideo.poster = reel.poster || "";
      if (reelVideo.getAttribute("src") !== reel.videoUrl) {
        reelVideo.setAttribute("src", reel.videoUrl);
        reelVideo.load();
      }
      reelVideo.play().catch(() => {});
    } else {
      reelVideo.pause();
      reelVideo.hidden = true;
      reelStill.hidden = false;
      reelStill.src = reel.poster;
    }

    if (!reelCommentsSheet.hidden) openCommentsSheet();
  }

  function updateSoundIcon() {
    const unmuted = !reelVideo.muted;
    reelMuteBtn.setAttribute("aria-pressed", String(unmuted));
    reelMuteBtn.setAttribute("aria-label", unmuted ? "Mute reel audio" : "Unmute reel audio");
    reelSoundIcon.innerHTML = unmuted
      ? '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>'
      : '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>';
  }

  function toggleReelPlayPause() {
    if (reelVideo.hidden) return;
    if (reelVideo.paused) {
      reelVideo.play().catch(() => {});
      showToast("Playing");
    } else {
      reelVideo.pause();
      showToast("Paused");
    }
  }

  reelMediaLayer.addEventListener("click", toggleReelPlayPause);
  reelPlayBtn.addEventListener("click", toggleReelPlayPause);
  reelMuteBtn.addEventListener("click", () => {
    reelVideo.muted = !reelVideo.muted;
    updateSoundIcon();
    showToast(reelVideo.muted ? "Muted" : "Sound on");
  });
  updateSoundIcon();

  // Live local time inside the iPhone status bar (matches real iOS H:MM format)
  const iosTimeEl = qs("#ios-live-time");
  if (iosTimeEl) {
    let lastClock = "";
    const syncIosClock = () => {
      const now = new Date();
      const h = now.getHours() % 12 || 12;
      const m = String(now.getMinutes()).padStart(2, "0");
      const formatted = `${h}:${m}`;
      if (formatted !== lastClock) {
        lastClock = formatted;
        iosTimeEl.textContent = formatted;
      }
    };
    syncIosClock();
    setInterval(syncIosClock, 1000);
  }

  reelLikeBtn.addEventListener("click", () => {
    const r = shortFormReels[activeReelIndex];
    likedState[r.id] = !likedState[r.id];
    setActiveReel(activeReelIndex);
  });
  reelSaveBtn.addEventListener("click", () => {
    const r = shortFormReels[activeReelIndex];
    savedState[r.id] = !savedState[r.id];
    setActiveReel(activeReelIndex);
    showToast(savedState[r.id] ? "Saved to collection" : "Removed");
  });
  reelCommentBtn.addEventListener("click", () => (reelCommentsSheet.hidden ? openCommentsSheet() : closeCommentsSheet()));
  sheetCloseBtn.addEventListener("click", closeCommentsSheet);
  reelCommentsBackdrop.addEventListener("click", closeCommentsSheet);
  reelShareBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {}
    showToast("Reel link copied");
  });
  setActiveReel(0);

  // ---------------------------------------------------------
  // (04) Services Rows
  // ---------------------------------------------------------
  qs("#services-rows").innerHTML = services
    .map(
      (srv, idx) => `
      <article class="service-row ${idx % 2 === 1 ? "is-flipped" : ""}" data-scroll-reveal>
        <div class="service-num">${srv.code}</div>
        <div class="service-thumb">
          <img src="${srv.poster}" alt="${srv.title}" loading="lazy" />
        </div>
        <div class="service-copy">
          <h3>${srv.title}</h3>
          <p>${srv.detail}</p>
        </div>
      </article>`
    )
    .join("");

  // ---------------------------------------------------------
  // (05) About Me, Socials & Rolling Credits
  // ---------------------------------------------------------
  function getSocialIcon(key) {
    if (key === "instagram") {
      return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle></svg>';
    }
    if (key === "linkedin") {
      return '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.06 8.22C14.34 8.22 13.43 9.16 12.97 9.88V8.5H9.6C9.65 9.44 9.6 19.5 9.6 19.5H12.97V13.36C12.97 13.02 13 12.69 13.1 12.45C13.37 11.78 13.98 11.09 15.02 11.09C16.36 11.09 17.06 12.11 17.06 13.61V19.5H20.44V13.02Z"/></svg>';
    }
    return '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M7 7h10v10"></path></svg>';
  }

  qs("#about-portrait").src = editor.portrait || editor.heroPoster;
  qs("#portrait-spec").textContent = editor.portraitSpec;
  qs("#about-statement").textContent = editor.aboutStatement;
  qs("#about-socials").innerHTML = editor.socials
    .map(
      (s) => `
      <a href="${s.href}" target="_blank" rel="noopener noreferrer" class="about-social-pill">
        <span class="about-social-pill-left">
          <span class="about-social-icon">${getSocialIcon(s.key)}</span>
          <span class="about-social-meta">
            <strong>${s.label}</strong>
            <small>${s.handle}</small>
          </span>
        </span>
        <span aria-hidden="true">↗</span>
      </a>`
    )
    .join("");

  qs("#credits-roll").innerHTML = credits
    .map(
      (c, i) => `
      <div class="credit-row ${i === 0 ? "is-lit" : ""}" data-credit-row>
        <span>${c.role}</span>
        <strong>${c.person}</strong>
      </div>`
    )
    .join("");

  // ---------------------------------------------------------
  // (06) Rates
  // ---------------------------------------------------------
  const projectSelect = qs("#project-type");
  qs("#rates-list").innerHTML = rates
    .map(
      (r) => `
      <div class="rate-row" data-scroll-reveal>
        <div class="rate-code">${r.code}</div>
        <div class="rate-info">
          <h3>${r.name}</h3>
          <p>${r.desc}</p>
          <span>${r.meta}</span>
        </div>
        <div class="rate-price">
          <span>${r.priceLabel}</span>
          <strong>${r.price}</strong>
        </div>
        <button type="button" class="rate-book-btn" data-format="${r.formatValue}">BOOK →</button>
      </div>`
    )
    .join("");

  qsa(".rate-book-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      projectSelect.value = btn.dataset.format;
      qs("#book").scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    });
  });

  // ---------------------------------------------------------
  // (07) Reviews Carousel
  // ---------------------------------------------------------
  let reviewIdx = 0;
  function renderReview() {
    const rev = testimonials[reviewIdx];
    qs("#review-quote").textContent = `“${rev.quote}”`;
    qs("#review-author").textContent = rev.author;
    qs("#review-role").textContent = rev.role;
    qs("#review-counter").textContent = `0${reviewIdx + 1} / 0${testimonials.length}`;
  }
  qs("#review-prev").addEventListener("click", () => {
    reviewIdx = (reviewIdx - 1 + testimonials.length) % testimonials.length;
    renderReview();
  });
  qs("#review-next").addEventListener("click", () => {
    reviewIdx = (reviewIdx + 1) % testimonials.length;
    renderReview();
  });
  renderReview();

  // ---------------------------------------------------------
  // (08) Booking Slots & Brief Form
  // ---------------------------------------------------------
  const dotsHtml = Array.from({ length: editor.slotsTotal }, (_, i) => {
    const filled = i < editor.slotsTotal - editor.slotsRemaining;
    return `<span class="slot-dot ${filled ? "" : "is-open"}"></span>`;
  }).join("");
  qs("#slots-indicator").innerHTML = `
    <span>${editor.slotsLabel}:</span>
    <span class="slot-dots">${dotsHtml}</span>
    <span>${editor.slotsRemaining} LEFT</span>
  `;

  const form = qs("#brief-form");
  const formError = qs("#form-error");
  const briefOutput = qs("#brief-output");
  const briefPreview = qs("#brief-preview");
  const briefMailto = qs("#brief-mailto");
  const copyBriefBtn = qs("#copy-brief-btn");

  function buildBriefText() {
    const name = qs("#client-name").value.trim();
    const email = qs("#client-email").value.trim();
    const project = projectSelect.value;
    const notes = qs("#project-notes").value.trim() || "None specified";
    return [
      `EDIT BRIEF — ${editor.brand}`,
      `From: ${name} (${email})`,
      `Project: ${project}`,
      `Notes: ${notes}`
    ].join("\n");
  }

  function validateForm() {
    const name = qs("#client-name").value.trim();
    const email = qs("#client-email").value.trim();
    if (!name || !email || !email.includes("@")) {
      formError.textContent = "Enter your name and a valid email address to continue.";
      formError.hidden = false;
      return false;
    }
    formError.hidden = true;
    return true;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    const text = buildBriefText();
    briefPreview.textContent = text;
    briefOutput.hidden = false;
    briefMailto.href = `mailto:${editor.email}?subject=${encodeURIComponent(`Edit Brief: ${projectSelect.value}`)}&body=${encodeURIComponent(text)}`;
  });

  copyBriefBtn.addEventListener("click", async () => {
    if (!validateForm()) return;
    const text = buildBriefText();
    briefPreview.textContent = text;
    briefOutput.hidden = false;
    try {
      await navigator.clipboard.writeText(text);
      copyBriefBtn.textContent = "Copied";
      setTimeout(() => {
        copyBriefBtn.textContent = "Copy brief text";
      }, 1800);
    } catch {}
  });

  // Footer Metrics & Social Icons
  qs("#footer-metrics-strip").innerHTML = footerMetrics
    .map(
      (m) => `
      <div class="metric-cell">
        <span>${m.code}</span>
        <strong>${m.value}</strong>
        <p>${m.label}</p>
      </div>`
    )
    .join("");

  qs("#footer-social-icons").innerHTML = editor.socials
    .map(
      (s) =>
        `<a href="${s.href}" target="_blank" rel="noopener noreferrer" aria-label="${s.label}" title="${s.label} (${s.handle})">${getSocialIcon(s.key)}</a>`
    )
    .join("");

  // ---------------------------------------------------------
  // Scroll-Driven Motion Engine (60fps Parallax, Reveals, Count-Up, Credits)
  // ---------------------------------------------------------
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");

        // Trigger count-up numbers once
        entry.target.querySelectorAll(".count-num").forEach((el) => {
          if (el.dataset.counted) return;
          el.dataset.counted = "1";
          const target = Number(el.dataset.target);
          const suffix = el.dataset.suffix || "";
          if (prefersReduced) {
            el.textContent = `${target}${suffix}`;
            return;
          }
          const start = performance.now();
          const dur = 950;
          const step = (now) => {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = `${Math.round(target * eased)}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      });
    },
    { threshold: 0.16 }
  );
  qsa("[data-scroll-reveal]").forEach((el) => revealObserver.observe(el));

  const progressBar = qs("#scroll-progress-bar");
  const heroBackdrop = qs("#hero-backdrop");
  const heroWordmark = qs("#hero-wordmark");
  const footerGiant = qs("#footer-giant-brand");
  const creditRows = qsa("[data-credit-row]");

  let scrollTicking = false;
  function updateScrollMotion() {
    scrollTicking = false;
    const scrollY = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pagePct = docH > 0 ? Math.min(100, (scrollY / docH) * 100) : 0;
    progressBar.style.width = `${pagePct}%`;

    if (prefersReduced) return;

    // 1. Hero depth parallax
    if (scrollY < window.innerHeight * 1.2) {
      heroBackdrop.style.transform = `translate3d(0, ${scrollY * 0.18}px, 0)`;
      heroWordmark.style.transform = `translate3d(0, ${scrollY * -0.09}px, 0)`;
    }

    // 2. Sticky Short-Form Reel switching + split word drift on desktop
    if (window.innerWidth > 1024) {
      const rect = sfTrack.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total > 0) {
        const p = Math.min(1, Math.max(0, -rect.top / total));
        const idx = Math.min(shortFormReels.length - 1, Math.floor(p * shortFormReels.length));
        if (idx !== activeReelIndex) setActiveReel(idx);
        const shift = (p - 0.5) * 28;
        sfWordLeft.style.transform = `translate3d(${-shift}px, 0, 0)`;
        sfWordRight.style.transform = `translate3d(${shift}px, 0, 0)`;
      }
    } else {
      sfWordLeft.style.transform = "";
      sfWordRight.style.transform = "";
    }

    // 4. Rolling credits highlight based on viewport center
    let closestIdx = 0;
    let closestDist = Infinity;
    const midY = window.innerHeight * 0.52;
    creditRows.forEach((row, i) => {
      const r = row.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - midY);
      if (d < closestDist) {
        closestDist = d;
        closestIdx = i;
      }
    });
    creditRows.forEach((row, i) => row.classList.toggle("is-lit", i === closestIdx));

    // 5. Footer wordmark rise
    const fRect = footerGiant.getBoundingClientRect();
    if (fRect.top < window.innerHeight) {
      const ratio = Math.max(0, Math.min(1, (window.innerHeight - fRect.top) / 360));
      footerGiant.style.transform = `translate3d(0, ${(1 - ratio) * 24}px, 0)`;
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(updateScrollMotion);
      }
    },
    { passive: true }
  );
  updateScrollMotion();

  // ---------------------------------------------------------
  // 16:9 Smooth Rounded Blur Spotlight ("Hey, I'm Shiv" Showreel)
  // ---------------------------------------------------------
  const heroSpotlight = qs("#hero-spotlight");
  const heroSpotVideo = qs("#hero-spotlight-video");
  const heroSpotIframe = qs("#hero-spotlight-iframe");
  const heroSpotImg = qs("#hero-spotlight-img");
  const heroTrigger = qs("#hero-reel-trigger");
  let heroSpotOpen = false;
  let heroSpotClosing = false;

  function openHeroSpotlight() {
    if (heroSpotOpen || activeSpotCard) return;
    heroSpotOpen = true;
    heroSpotClosing = false;

    // Mute any live background videos
    qsa(".reel-card-video").forEach((v) => {
      v.muted = true;
      v.pause();
    });

    const url = (editor.showreelUrl || "").trim();
    heroSpotVideo.hidden = true;
    heroSpotIframe.hidden = true;
    heroSpotImg.hidden = true;

    if (url) {
      if (url.includes("youtube.com") || url.includes("vimeo.com")) {
        heroSpotIframe.src = url;
        heroSpotIframe.hidden = false;
      } else {
        heroSpotVideo.poster = editor.heroPoster || "";
        if (heroSpotVideo.getAttribute("src") !== url) {
          heroSpotVideo.setAttribute("src", url);
          heroSpotVideo.load();
        }
        heroSpotVideo.muted = false;
        heroSpotVideo.hidden = false;
        heroSpotVideo.play().catch(() => {
          heroSpotVideo.muted = true;
          heroSpotVideo.play().catch(() => {});
        });
      }
    } else {
      heroSpotImg.src = editor.heroPoster;
      heroSpotImg.alt = `${editor.brand} 16:9 showreel`;
      heroSpotImg.hidden = false;
    }

    spotBackdrop.hidden = false;
    spotCloseBtn.hidden = false;
    heroSpotlight.hidden = false;
    document.body.classList.add("has-spotlight");
    document.body.style.overflow = "hidden";

    void heroSpotlight.offsetWidth;
    spotBackdrop.classList.add("is-open");
    spotCloseBtn.classList.add("is-open");
    heroSpotlight.classList.add("is-open");
  }

  function closeHeroSpotlight() {
    if (!heroSpotOpen || heroSpotClosing) return;
    heroSpotClosing = true;

    heroSpotlight.classList.remove("is-open");
    spotBackdrop.classList.remove("is-open");
    spotCloseBtn.classList.remove("is-open");

    setTimeout(() => {
      heroSpotVideo.pause();
      heroSpotVideo.muted = true;
      heroSpotIframe.src = "";
      heroSpotlight.hidden = true;
      spotBackdrop.hidden = true;
      spotCloseBtn.hidden = true;
      document.body.classList.remove("has-spotlight");
      document.body.style.overflow = "";
      heroSpotOpen = false;
      heroSpotClosing = false;
      heroTrigger.focus();
    }, prefersReduced ? 0 : 420);
  }

  heroTrigger.addEventListener("click", openHeroSpotlight);
  heroSpotlight.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!heroSpotVideo.hidden) {
      if (heroSpotVideo.paused) heroSpotVideo.play().catch(() => {});
      else heroSpotVideo.pause();
    }
  });
  spotCloseBtn.addEventListener("click", () => {
    if (heroSpotOpen) closeHeroSpotlight();
  });
  spotBackdrop.addEventListener("click", () => {
    if (heroSpotOpen) closeHeroSpotlight();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && heroSpotOpen) closeHeroSpotlight();
  });
})();
