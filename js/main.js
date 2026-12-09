/* =========================================================
   SIGMA FUTURE — interactions + works browser
   ========================================================= */
(() => {
  "use strict";

  const doc = document;
  const root = doc.documentElement;
  const params = new URLSearchParams(location.search);
  const isStatic = params.has("static");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (isStatic) root.classList.add("is-static");
  if (prefersReduced || isStatic) root.classList.add("is-reduced");

  const games = Array.isArray(window.SIGMA_GAMES) ? window.SIGMA_GAMES : [];
  const pad = (n) => String(n).padStart(2, "0");
  const esc = (value) =>
    String(value ?? "").replace(
      /[&<>"']/g,
      (char) =>
        ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
    );

  const ICONS = {
    download:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    phone:
      '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><rect x="7" y="3" width="10" height="18" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M10.5 17.5h3" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
    play:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l10-6.5-10-6.5Z"/></svg>',
  };

  /* ---------- theme ---------- */
  const THEME_VARS = {
    bg: "--g-bg",
    ink: "--g-ink",
    soft: "--g-soft",
    faint: "--g-faint",
    line: "--g-line",
    panel: "--g-panel",
    accent: "--g-accent",
    accentText: "--g-accent-text",
    btnBg: "--g-btn-bg",
    btnInk: "--g-btn-ink",
    stamp: "--g-stamp",
    stampInk: "--g-stamp-ink",
  };

  const applyTheme = (node, theme = {}) => {
    Object.entries(THEME_VARS).forEach(([key, prop]) => {
      if (theme[key]) node.style.setProperty(prop, theme[key]);
    });
    node.dataset.deco = theme.deco || "none";
    node.dataset.layout = theme.layout || "wide";
    node.dataset.theme = theme.name || "";
  };

  /* ---------- year / counts / hero strip / marquee ---------- */
  const yearEl = doc.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const count = games.length;
  doc.querySelectorAll("[data-game-count]").forEach((el) => {
    el.textContent = pad(count);
  });

  const featuredGames = games.filter((game) => game.featured);
  const featured = (featuredGames.length ? featuredGames : games).slice(0, 2);
  ["heroWork1", "heroWork2"].forEach((id, i) => {
    const link = doc.getElementById(id);
    const game = featured[i];
    if (!link) return;
    if (!game) {
      link.hidden = true;
      return;
    }
    link.hidden = false;
    link.dataset.selectGame = game.id;
    const no = link.querySelector(".hero-work__no");
    const title = link.querySelector(".hero-work__title");
    if (no) no.textContent = pad(games.indexOf(game) + 1);
    if (title) {
      title.innerHTML = `${esc(game.title)}<em>${esc(game.type)} · ${esc(game.time)}</em>`;
    }
  });

  const playable = games.find((game) => game.demo);
  const heroDemoBtn = doc.querySelector(".hero__actions [data-demo-open]");
  const heroDemoLabel = doc.getElementById("heroDemoLabel");
  if (playable) {
    if (heroDemoLabel) heroDemoLabel.textContent = `试玩《${playable.title}》`;
    if (heroDemoBtn) heroDemoBtn.dataset.demoGame = playable.id;
  } else if (heroDemoBtn) {
    heroDemoBtn.hidden = true;
  }

  const marqueeTrack = doc.getElementById("marqueeTrack");
  if (marqueeTrack && games.length) {
    const items = [];
    games.forEach((game) => {
      items.push(game.title, game.en, game.type);
    });
    items.push("SIGMA FUTURE STUDIO");
    const half = items
      .map((item) => `<span>${esc(item)} <i class="star">✳</i></span>`)
      .join("");
    marqueeTrack.innerHTML = half + half;
  }

  /* ---------- header + scroll progress ---------- */
  const header = doc.getElementById("siteHeader");
  const scrollBar = doc.getElementById("scrollBar");
  let scrollTicking = false;

  const onScroll = () => {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 24);
    if (scrollBar) {
      const max = doc.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
      scrollBar.style.transform = `scaleX(${ratio})`;
    }
    scrollTicking = false;
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal ---------- */
  const revealEls = [...doc.querySelectorAll(".reveal")];
  if (!isStatic && !prefersReduced && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  /* ---------- nav active ---------- */
  const navLinks = [...doc.querySelectorAll(".site-nav a")];
  const tracked = navLinks
    .map((a) => doc.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && tracked.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = "#" + entry.target.id;
          navLinks.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === id)
          );
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );
    tracked.forEach((section) => spy.observe(section));
  }

  /* ---------- hero parallax ---------- */
  const heroBg = doc.querySelector(".hero__bg");
  if (heroBg && !prefersReduced && !isStatic) {
    let raf = null;
    const move = () => {
      const y = window.scrollY || 0;
      if (y < window.innerHeight * 1.4) {
        heroBg.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(1.06)`;
      }
      raf = null;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!raf) raf = requestAnimationFrame(move);
      },
      { passive: true }
    );
    move();
  }

  /* ---------- mobile menu ---------- */
  const overlayStack = [];
  const menuBtn = doc.querySelector(".menu-btn");
  const mobileNav = doc.getElementById("mobileNav");
  let menuOpen = false;

  const setMenu = (open) => {
    if (!menuBtn || !mobileNav) return;
    menuOpen = open;
    menuBtn.setAttribute("aria-expanded", String(open));
    mobileNav.classList.toggle("is-open", open);
    mobileNav.setAttribute("aria-hidden", String(!open));
    doc.body.classList.toggle("is-locked", open || overlayStack.length > 0);
    const label = menuBtn.querySelector(".menu-btn__label");
    if (label) label.textContent = open ? "关闭" : "菜单";
    if (open) {
      const first = mobileNav.querySelector("a");
      if (first) first.focus({ preventScroll: true });
    }
  };

  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => setMenu(!menuOpen));
    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenu(false));
    });
  }

  window.addEventListener(
    "resize",
    () => {
      if (window.innerWidth > 1100 && menuOpen) setMenu(false);
    },
    { passive: true }
  );

  /* ---------- overlay stack helpers ---------- */
  const syncLock = () => {
    doc.body.classList.toggle("is-locked", menuOpen || overlayStack.length > 0);
  };

  const openOverlay = (el, focusTarget) => {
    if (!el) return;
    if (el._closeTimer) {
      window.clearTimeout(el._closeTimer);
      el._closeTimer = null;
    }
    if (!overlayStack.includes(el)) {
      overlayStack.push(el);
      el._lastFocus = doc.activeElement;
    }
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add("is-open"));
    doc.body.classList.add("is-locked");
    const target =
      focusTarget ||
      el.querySelector("button, a, [tabindex], iframe");
    window.setTimeout(() => {
      if (target && typeof target.focus === "function") {
        target.focus({ preventScroll: true });
      }
    }, 50);
  };

  const closeOverlay = (el) => {
    if (!el || el.hidden) return;
    el.classList.remove("is-open");
    const index = overlayStack.indexOf(el);
    if (index > -1) overlayStack.splice(index, 1);
    syncLock();
    el._closeTimer = window.setTimeout(() => {
      el.hidden = true;
      el._closeTimer = null;
      const previous = el._lastFocus;
      el._lastFocus = null;
      if (previous && doc.contains(previous)) {
        previous.focus({ preventScroll: true });
      }
    }, 300);
  };

  const trapFocus = (container, e) => {
    if (e.key !== "Tab") return;
    const focusables = [
      ...container.querySelectorAll(
        'a[href], button:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])'
      ),
    ].filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && doc.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && doc.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  /* ---------- works data markup ---------- */
  const stage = doc.getElementById("gameStage");
  const rail = doc.getElementById("worksRail");
  const pager = doc.getElementById("stagePager");
  const prevBtn = doc.getElementById("prevGame");
  const nextBtn = doc.getElementById("nextGame");
  let currentGame = null;
  let currentIndex = 0;

  const titleHTML = (title) => {
    const value = String(title ?? "");
    if (!/^[0-9]/.test(value)) return esc(value);
    return `<span class="title-accent">${esc(value[0])}</span>${esc(value.slice(1))}`;
  };

  const primaryMarkup = (game) => {
    if (game.primary.action === "demo") {
      return `<button class="btn stage__btn stage__btn--primary" type="button" data-demo-open>${ICONS.play}${esc(
        game.primary.label
      )} <span class="arr" aria-hidden="true">▷</span></button>`;
    }
    const icon = game.primary.icon === "download" ? ICONS.download : "";
    return `<a class="btn stage__btn stage__btn--primary" href="${esc(
      game.primary.href
    )}" target="_blank" rel="noopener">${icon}${esc(
      game.primary.label
    )} <span class="arr" aria-hidden="true">↗</span></a>`;
  };

  const dossierButtonMarkup = () =>
    `<button class="btn stage__btn stage__btn--dossier" type="button" data-dossier-open>完整档案 <span class="arr" aria-hidden="true">↗</span></button>`;

  const linksMarkup = (game) =>
    game.links
      .map((link) => {
        const newTab =
          link.href.startsWith("http") || link.href.includes("sigma-future");
        return `<a href="${esc(link.href)}"${
          newTab ? ' target="_blank" rel="noopener"' : ""
        }>${esc(link.label)} <span aria-hidden="true">↗</span></a>`;
      })
      .join("");

  const stageVisual = (game) => {
    if (game.theme.layout === "square") {
      const qr =
        game.secondary && game.secondary.type === "qr"
          ? `<div class="zero__qr"><img src="${esc(
              game.secondary.src
            )}" alt="${esc(game.secondary.alt)}" loading="lazy"><p><b>${esc(
              game.secondary.title
            )}</b><br>${esc(game.secondary.text)}</p></div>`
          : "";
      return `<div class="stage__visual stage__visual--square">
        <span class="stage__stamp">${game.stamp || ""}</span>
        <figure class="zero__card">
          <img src="${esc(game.art)}" alt="${esc(game.artAlt)}" loading="lazy">
          <div class="zero__card-bar"><span>${esc(game.en)}</span><span>WEB · WECHAT</span></div>
        </figure>
        ${qr}
      </div>`;
    }

    const crt =
      game.secondary && game.secondary.type === "crt"
        ? `<figure class="m-crt"><img src="${esc(
            game.secondary.src
          )}" alt="${esc(game.secondary.alt)}" loading="lazy"><span class="m-crt__label">${esc(
            game.secondary.label
          )}</span></figure>`
        : "";
    return `<div class="stage__visual stage__visual--wide">
      <figure class="m-frame">
        <div class="m-frame__img"><img src="${esc(game.art)}" alt="${esc(
      game.artAlt
    )}" loading="lazy"></div>
        <figcaption><span>${esc(game.artLabel)}</span><span>${esc(game.en)}</span></figcaption>
      </figure>
      ${crt}
      ${game.stamp ? `<span class="m-stamp">${game.stamp}</span>` : ""}
      ${game.vertical ? `<span class="m-vertical">${esc(game.vertical)}</span>` : ""}
    </div>`;
  };

  const renderStage = (game, index) => {
    applyTheme(stage, game.theme);
    stage.dataset.game = game.id;
    stage.innerHTML = `
      <div class="stage__deco" aria-hidden="true"></div>
      <div class="stage__inner">
        <div class="stage__copy">
          <div class="stage__top">
            <span class="stage__time">${esc(game.time)}</span>
            <span class="stage__rule" aria-hidden="true"></span>
            <span class="stage__file">FILE ${pad(index + 1)}</span>
          </div>
          <p class="stage__kicker">${esc(game.en)}</p>
          <h2 class="stage__title">${titleHTML(game.title)}</h2>
          <p class="stage__meta"><span>${esc(game.type)}</span><i>·</i><span>${esc(
      game.platforms
    )}</span><i>·</i><span>${esc(game.year)}</span></p>
          <p class="stage__logline">${esc(game.logline)}</p>
          <p class="stage__synopsis">${esc(game.synopsis)}</p>
          <div class="stage__actions">${primaryMarkup(game)}${
      game.dossier ? dossierButtonMarkup() : ""
    }</div>
          <div class="stage__links">${linksMarkup(game)}</div>
        </div>
        ${stageVisual(game)}
      </div>`;
    stage.classList.remove("is-entering");
    void stage.offsetWidth;
    stage.classList.add("is-entering");
  };

  const renderRail = () => {
    if (!rail) return;
    rail.innerHTML = games
      .map(
        (game, i) => `<button class="work-entry" type="button" data-game="${esc(
          game.id
        )}" aria-pressed="false">
          <span class="work-entry__no">${pad(i + 1)}</span>
          <img class="work-entry__thumb" src="${esc(
            game.thumb || game.art
          )}" alt="" loading="lazy">
          <span class="work-entry__body">
            <span class="work-entry__time">${esc(game.time)} · ${esc(game.typeEn)}</span>
            <span class="work-entry__title">${esc(game.title)}</span>
          </span>
          <span class="work-entry__arrow" aria-hidden="true">↗</span>
        </button>`
      )
      .join("");
  };

  const syncUrl = (id) => {
    try {
      const url = new URL(location.href);
      url.searchParams.set("game", id);
      history.replaceState(null, "", url);
    } catch (error) {
      /* file:// 或受限环境里忽略即可 */
    }
  };

  const selectGame = (id, options = {}) => {
    if (!stage) return null;
    const index = games.findIndex((game) => game.id === id);
    if (index < 0) return null;
    const game = games[index];
    currentGame = game;
    currentIndex = index;
    renderStage(game, index);
    if (rail) {
      rail.querySelectorAll(".work-entry").forEach((entry) => {
        const active = entry.dataset.game === game.id;
        entry.classList.toggle("is-active", active);
        entry.setAttribute("aria-pressed", String(active));
      });
      const list = rail.querySelector(".works-rail__list");
      const active = rail.querySelector(".work-entry.is-active");
      if (list && active) {
        const listRect = list.getBoundingClientRect();
        const activeRect = active.getBoundingClientRect();
        if (list.scrollWidth > list.clientWidth + 4 && (activeRect.left < listRect.left || activeRect.right > listRect.right)) {
          list.scrollBy({
            left: activeRect.left - listRect.left - 12,
            behavior: prefersReduced ? "auto" : "smooth",
          });
        } else if (list.scrollHeight > list.clientHeight + 4 && (activeRect.top < listRect.top || activeRect.bottom > listRect.bottom)) {
          list.scrollBy({ top: activeRect.top - listRect.top - 8, behavior: "auto" });
        }
      }
    }
    if (pager) pager.textContent = `${pad(index + 1)} / ${pad(games.length)}`;
    if (prevBtn) prevBtn.hidden = games.length < 2;
    if (nextBtn) nextBtn.hidden = games.length < 2;
    if (!options.silent) syncUrl(game.id);
    return game;
  };

  const stepGame = (direction) => {
    if (games.length < 2) return;
    const next = (currentIndex + direction + games.length) % games.length;
    selectGame(games[next].id);
  };

  if (stage && rail && games.length) {
    renderRail();
    const initialId = params.get("game") || games[0].id;
    selectGame(initialId, { silent: true });

    rail.addEventListener("click", (e) => {
      const entry = e.target.closest(".work-entry");
      if (entry) selectGame(entry.dataset.game);
    });

    rail.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const buttons = [...rail.querySelectorAll(".work-entry")];
      const index = buttons.indexOf(doc.activeElement);
      if (index < 0) return;
      e.preventDefault();
      const next =
        buttons[(index + (e.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length];
      next.focus();
      selectGame(next.dataset.game);
    });

    if (prevBtn) prevBtn.addEventListener("click", () => stepGame(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepGame(1));
  } else if (stage) {
    stage.innerHTML = `<div class="stage__inner"><p class="stage__synopsis">作品数据准备中。</p></div>`;
    if (prevBtn) prevBtn.hidden = true;
    if (nextBtn) nextBtn.hidden = true;
    if (pager) pager.textContent = "00 / 00";
  }

  /* ---------- dossier ---------- */
  const dossierModal = doc.getElementById("dossierModal");
  const dossierPanel = doc.getElementById("dossierPanel");
  const dossierScroll = doc.getElementById("dossierScroll");
  const dossierBody = doc.getElementById("dossierBody");
  const dossierClose = doc.getElementById("dossierClose");
  const dossierFile = doc.getElementById("dossierFile");
  const dossierType = doc.getElementById("dossierType");
  const dossierBarTitle = doc.getElementById("dossierBarTitle");
  let dossierGame = null;

  const qrMarkup = (qr, extraClass = "") =>
    qr
      ? `<div class="dossier-qr ${extraClass}"><img src="${esc(qr.src)}" alt="${esc(
          qr.alt
        )}" loading="lazy"><p><b>${esc(qr.title)}</b><br>${esc(qr.text)}</p></div>`
      : "";

  const buildDossier = (game, index) => {
    const data = game.dossier || {};
    const story = data.story || [];
    const dialogue = data.dialogue;
    const characters = data.characters || [];
    const features = data.features || [];
    const gallery = data.gallery || [];

    const hero = `<div class="dossier-hero dossier-hero--${esc(
      game.theme.layout || "wide"
    )}">
      <div class="dossier-hero__copy">
        <p class="dossier-kicker">FILE ${pad(index + 1)} / ${esc(game.time)} / ${esc(
      game.typeEn
    )} / ${esc(game.year)}</p>
        <h2 class="dossier-title">${titleHTML(game.title)}</h2>
        <p class="dossier-en">${esc(game.en)}</p>
        <p class="dossier-hero__quote">${esc(game.logline)}</p>
      </div>
      <figure class="dossier-hero__art">
        <img src="${esc(game.art)}" alt="${esc(game.artAlt)}" loading="lazy">
        <figcaption><span>${esc(game.artLabel)}</span><span>${esc(game.en)}</span></figcaption>
      </figure>
    </div>`;

    const intro = `<div class="dossier-intro">
      <div class="dossier-intro__main">
        <p class="dossier-kicker">STORY / 故事</p>
        <div class="dossier-story">
          ${story.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
          ${
            dialogue
              ? `<blockquote class="dossier-dialogue">${esc(dialogue.text)}<span>${esc(
                  dialogue.by
                )}</span></blockquote>`
              : ""
          }
        </div>
      </div>
      <aside class="dossier-aside">
        <dl class="dossier-meta">
          ${(game.meta || [])
            .map(
              (item) =>
                `<div><dt>${esc(item.k)}</dt><dd>${esc(item.v)}</dd></div>`
            )
            .join("")}
        </dl>
        <div class="dossier-actions">${primaryMarkup(game)}</div>
        <div class="dossier-links">${linksMarkup(game)}</div>
        ${qrMarkup(data.qr)}
      </aside>
    </div>`;

    const charactersSection = characters.length
      ? `<section class="dossier-section">
          <div class="dossier-section__head"><p>CHARACTERS / 登场人物</p><span>${pad(
            characters.length
          )} PERSONAS</span></div>
          <div class="char-grid">
            ${characters
              .map(
                (character, i) => `<article class="char char--${esc(
                  character.tone || "sage"
                )}">
                  <span class="char__no" aria-hidden="true">${pad(i + 1)}</span>
                  <div class="char__img ${character.photo ? "char__img--photo" : ""}"><img src="${esc(
                  character.img
                )}" alt="${esc(character.alt)}" loading="lazy"></div>
                  <div class="char__body">
                    <p class="char__en">${esc(character.en)}</p>
                    <h4>${esc(character.name)}</h4>
                    <p class="char__desc">${esc(character.desc)}</p>
                  </div>
                </article>`
              )
              .join("")}
          </div>
        </section>`
      : "";

    const featuresSection = features.length
      ? `<section class="dossier-section">
          <div class="dossier-section__head"><p>PLAY / 玩法</p><span>HOW TO PLAY</span></div>
          <ul class="features">
            ${features
              .map(
                (feature, i) =>
                  `<li><span class="features__no">${pad(i + 1)}</span><div><strong>${esc(
                    feature.title
                  )}</strong><p>${esc(feature.text)}</p></div></li>`
              )
              .join("")}
          </ul>
        </section>`
      : "";

    const gallerySection = gallery.length
      ? `<section class="dossier-section">
          <div class="dossier-section__head"><p>SCREENS / 画面</p><span>CLICK TO ENLARGE</span></div>
          <div class="shot-grid" data-gallery="${esc(game.id)}">
            ${gallery
              .map(
                (shot, i) => `<button class="shot" type="button" data-lightbox data-index="${i}" data-full="${esc(
                  shot.src
                )}" data-caption="${esc(shot.fullCaption || shot.caption || "")}" data-alt="${esc(
                  shot.alt || ""
                )}">
                  <img src="${esc(shot.src)}" alt="${esc(shot.alt || "")}" loading="lazy">
                  <span class="shot__index">${pad(i + 1)}</span>
                  <span class="shot__caption">${esc(shot.caption || "")}</span>
                </button>`
              )
              .join("")}
          </div>
        </section>`
      : "";

    const privacy = data.privacy
      ? `<a href="${esc(data.privacy.href)}">${esc(data.privacy.label)} ↗</a>`
      : "";

    return `${hero}${intro}${charactersSection}${featuresSection}${gallerySection}
      <footer class="dossier-footer">
        <span>SIGMA FUTURE STUDIO · FILE ${pad(index + 1)}</span>
        ${privacy}
        <span>© ${new Date().getFullYear()} Sigma Future Studio</span>
      </footer>`;
  };

  const openDossier = (game) => {
    if (!dossierModal || !game) return;
    const index = games.findIndex((item) => item.id === game.id);
    dossierGame = game;
    applyTheme(dossierPanel, game.theme);
    if (dossierFile) dossierFile.textContent = `FILE ${pad(index + 1)}`;
    if (dossierType) dossierType.textContent = game.typeEn;
    if (dossierBarTitle) dossierBarTitle.textContent = game.title;
    if (dossierBody) {
      dossierBody.dataset.game = game.id;
      dossierBody.innerHTML = buildDossier(game, index);
    }
    if (dossierScroll) dossierScroll.scrollTop = 0;
    openOverlay(dossierModal, dossierClose);
  };

  if (dossierClose) {
    dossierClose.addEventListener("click", () => closeOverlay(dossierModal));
  }
  if (dossierModal) {
    dossierModal.addEventListener("click", (e) => {
      if (e.target === dossierModal) closeOverlay(dossierModal);
    });
  }

  /* ---------- lightbox ---------- */
  const lightbox = doc.getElementById("lightbox");
  const lbImage = doc.getElementById("lbImage");
  const lbCaption = doc.getElementById("lbCaption");
  const lbCount = doc.getElementById("lbCount");
  const lbPrev = doc.getElementById("lbPrev");
  const lbNext = doc.getElementById("lbNext");
  const lbClose = doc.getElementById("lbClose");
  let lightboxItems = [];
  let lightboxIndex = 0;

  const renderLightbox = () => {
    const item = lightboxItems[lightboxIndex];
    if (!item) return;
    if (lbImage) {
      lbImage.src = item.full || item.src;
      lbImage.alt = item.alt || "";
    }
    if (lbCaption) lbCaption.textContent = item.fullCaption || item.caption || "";
    if (lbCount) {
      lbCount.textContent = `${pad(lightboxIndex + 1)} / ${pad(lightboxItems.length)}`;
    }
  };

  const openLightbox = (items, index = 0) => {
    if (!items || !items.length || !lightbox) return;
    lightboxItems = items;
    lightboxIndex = (index + items.length) % items.length;
    renderLightbox();
    openOverlay(lightbox, lbClose);
  };

  if (lbPrev) lbPrev.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    renderLightbox();
  });
  if (lbNext) lbNext.addEventListener("click", () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    renderLightbox();
  });
  if (lbClose) lbClose.addEventListener("click", () => closeOverlay(lightbox));
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeOverlay(lightbox);
    });
  }

  /* ---------- demo ---------- */
  const demoModal = doc.getElementById("demoModal");
  const demoFrame = doc.getElementById("demoFrame");
  const demoClose = doc.getElementById("demoClose");
  const demoTitle = doc.getElementById("demoTitle");
  const demoSub = doc.getElementById("demoSub");
  const demoFallback = doc.getElementById("demoFallback");

  const stopDemoGame = () => {
    if (!demoFrame) return;
    // 关键：把 iframe 导航到 about:blank 会卸载游戏文档，
    // 游戏里的 JS、计时器和音频都会停止，而不是只把弹层藏起来。
    demoFrame.src = "about:blank";
    demoFrame.dataset.current = "";
    demoFrame.style.opacity = "0";
  };

  const closeDemo = () => {
    stopDemoGame();
    closeOverlay(demoModal);
  };
   
  const openDemo = (game) => {
    if (!demoModal || !demoFrame || !game || !game.demo) return;
    if (demoTitle) demoTitle.textContent = `${game.title} · 在线试玩`;
    if (demoSub) demoSub.textContent = `${game.en} / WEB DEMO`;
    if (demoFallback) demoFallback.href = game.demo.href;
    demoFrame.style.opacity = "";
    if (demoFrame.dataset.current !== game.demo.href) {
      demoFrame.dataset.current = game.demo.href;
      demoModal.classList.remove("has-loaded");
      demoFrame.src = game.demo.href;
    }
    openOverlay(demoModal, demoClose);
  };

  if (demoFrame && demoModal) {
    demoFrame.addEventListener("load", () => {
      if (demoFrame.getAttribute("src") === "about:blank") return;
      if (demoFrame.src) demoModal.classList.add("has-loaded");
    });
  }
  if (demoClose) demoClose.addEventListener("click", closeDemo);
  if (demoModal) {
    demoModal.addEventListener("click", (e) => {
      if (e.target === demoModal) closeDemo();
    });
  }

  /* ---------- global click delegation ---------- */
  doc.addEventListener("click", (e) => {
    const selectLink = e.target.closest("[data-select-game]");
    if (selectLink) {
      e.preventDefault();
      selectGame(selectLink.dataset.selectGame);
      const works = doc.getElementById("works");
      if (works) {
        works.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "start" });
      }
      return;
    }

    const dossierTrigger = e.target.closest("[data-dossier-open]");
    if (dossierTrigger) {
      const holder = dossierTrigger.closest("[data-game]");
      const game =
        games.find((item) => item.id === holder?.dataset.game) || currentGame;
      if (game) openDossier(game);
      return;
    }

    const demoTrigger = e.target.closest("[data-demo-open]");
    if (demoTrigger) {
      const holder = demoTrigger.closest("[data-game]");
      const id = demoTrigger.dataset.demoGame || holder?.dataset.game;
      const game = games.find((item) => item.id === id) || games.find((item) => item.demo);
      if (game) openDemo(game);
      return;
    }

    const shot = e.target.closest("[data-lightbox]");
    if (shot) {
      const gallery = shot.closest("[data-gallery]");
      const game =
        games.find((item) => item.id === gallery?.dataset.gallery) ||
        dossierGame ||
        currentGame;
      const items = game?.dossier?.gallery || [];
      const index = Number(shot.dataset.index) || 0;
      openLightbox(items, index);
    }
  });

  /* ---------- global keyboard ---------- */
  doc.addEventListener("keydown", (e) => {
    const top = overlayStack[overlayStack.length - 1];
    if (top) {
      if (e.key === "Escape") {
        e.preventDefault();
        if (top === demoModal) closeDemo();
        else closeOverlay(top);
        return;
      }
      if (top === lightbox) {
        if (e.key === "ArrowLeft") {
          lightboxIndex =
            (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
          renderLightbox();
        }
        if (e.key === "ArrowRight") {
          lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
          renderLightbox();
        }
      }
      trapFocus(top, e);
      return;
    }
    if (e.key === "Escape" && menuOpen) setMenu(false);
  });

  /* ---------- deep links ---------- */
  if (params.has("game")) {
    window.setTimeout(() => {
      const works = doc.getElementById("works");
      if (works) {
        works.scrollIntoView({
          behavior: prefersReduced ? "auto" : "smooth",
          block: "start",
        });
      }
    }, 160);
  }
  if (params.has("demo") && playable) {
    window.setTimeout(() => openDemo(playable), 350);
  }
})();
