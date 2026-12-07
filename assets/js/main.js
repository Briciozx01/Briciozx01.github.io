/**
 * PORTFÓLIO FABIANO BARROS DE OLIVEIRA
 * Navegação, rolagem assistida do Hero para Sobre, contadores,
 * galeria modular de projetos e reprodutor HTML5 (<video> + <img>).
 */

(function () {
  "use strict";

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  /* ---------------- 1. MENU MOBILE ---------------- */
  const sidebar = document.getElementById("sidebar");
  const menuToggle = document.getElementById("menuToggle");
  const backdrop = document.getElementById("sidebarBackdrop");

  function closeSidebar() {
    if (!sidebar) return;
    sidebar.classList.remove("open");
    if (backdrop) backdrop.classList.remove("active");
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      if (backdrop) backdrop.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeSidebar);
  document.querySelectorAll(".nav-link").forEach((link) => link.addEventListener("click", closeSidebar));

  /* ---------------- 2. TEXTO ROTATIVO DO HERO ---------------- */
  const typedTarget = document.getElementById("typedTarget");
  const roles = [
    "Projetista Mecânico",
    "Técnico em PD&I no ISTEO (SENAI-ES)",
    "Graduando em Engenharia Mecânica (IFES)",
    "Simulação Computacional (FEA, CFD e DEM)"
  ];
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tickTyped() {
    if (!typedTarget) return;
    const current = roles[roleIdx];
    if (deleting) {
      charIdx--;
      typedTarget.textContent = current.slice(0, charIdx);
      if (charIdx <= 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tickTyped, 240);
        return;
      }
      setTimeout(tickTyped, 26);
    } else {
      charIdx++;
      typedTarget.textContent = current.slice(0, charIdx);
      if (charIdx >= current.length) {
        deleting = true;
        setTimeout(tickTyped, 2400);
        return;
      }
      setTimeout(tickTyped, 46);
    }
  }
  setTimeout(tickTyped, 2200);

  /* ---------------- 3. AVANÇO SUAVE DO HERO -> SOBRE AO ROLAR ---------------- */
  const heroEl = document.getElementById("hero");
  const aboutEl = document.getElementById("about");
  let heroSnapLock = false;

  if (heroEl && aboutEl) {
    window.addEventListener(
      "wheel",
      (e) => {
        if (document.body.classList.contains("modal-open")) return;
        const y = window.scrollY;
        const heroH = heroEl.offsetHeight;
        if (!heroSnapLock && e.deltaY > 12 && y < heroH * 0.45) {
          e.preventDefault();
          heroSnapLock = true;
          aboutEl.scrollIntoView({ behavior: "smooth" });
          setTimeout(() => {
            heroSnapLock = false;
          }, 850);
        }
      },
      { passive: false }
    );
  }

  /* ---------------- 4. SCROLL-SPY & VOLTAR AO TOPO ---------------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const spyTargets = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  function onScroll() {
    const scrollY = window.scrollY;
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle("visible", scrollY > 380);
    }
    const probe = scrollY + 200;
    let activeId = "hero";
    for (const sec of spyTargets) {
      if (sec.offsetTop <= probe) {
        activeId = sec.id;
      }
    }
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------------- 5. CONTADORES NUMÉRICOS ---------------- */
  const statEls = document.querySelectorAll(".stat-number[data-count]");
  if ("IntersectionObserver" in window && statEls.length) {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count"), 10) || 0;
          const start = performance.now();
          const dur = 900;
          function step(now) {
            const p = Math.min(1, (now - start) / dur);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
          obs.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    statEls.forEach((el) => io.observe(el));
  }

  /* ---------------- 6. PORTFÓLIO MODULAR ---------------- */
  const projectsGrid = document.getElementById("projectsGrid");
  const filterBar = document.getElementById("portfolioFilters");

  function countMedia(mediaList) {
    let imgs = 0;
    let vids = 0;
    (mediaList || []).forEach((m) => {
      if (m.type === "video") vids++;
      else imgs++;
    });
    const parts = [];
    if (vids > 0) parts.push(`${vids} ${vids === 1 ? "vídeo" : "vídeos"}`);
    if (imgs > 0) parts.push(`${imgs} ${imgs === 1 ? "foto" : "fotos"}`);
    return parts.join(" · ");
  }

  function renderProjects(filterKey) {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = "";

    const list =
      filterKey === "all"
        ? projects
        : projects.filter((p) => p.categoryKey === filterKey);

    list.forEach((proj) => {
      const card = document.createElement("article");
      card.className = "project-card";
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Ver detalhes de ${proj.title}`);

      card.innerHTML = `
        <div class="project-thumb-wrap">
          <img src="${proj.cover}" alt="${proj.title}" loading="lazy" />
          <div class="project-hover-overlay">
            <span class="overlay-pill">Ver Detalhes e Mídias</span>
          </div>
        </div>
        <div class="project-card-body">
          <div class="project-cat-row">
            <span class="project-cat">${proj.categoryLabel}</span>
            <span class="project-media-count">${countMedia(proj.media)}</span>
          </div>
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-summary">${proj.summary}</p>
        </div>
      `;

      const open = () => openProjectModal(proj.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });

      projectsGrid.appendChild(card);
    });
  }

  if (filterBar) {
    filterBar.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter") || "all";
        filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderProjects(filter);
      });
    });
  }

  renderProjects("all");

  /* ---------------- 7. MODAL INTERATIVO (IMAGENS + VÍDEOS HTML5) ---------------- */
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalContext = document.getElementById("modalContext");
  const modalPeriod = document.getElementById("modalPeriod");
  const modalTools = document.getElementById("modalTools");
  const modalDescription = document.getElementById("modalDescription");
  const modalHighlights = document.getElementById("modalHighlights");

  const stageMediaMount = document.getElementById("stageMediaMount");
  const stageCaption = document.getElementById("stageCaption");
  const stageCounter = document.getElementById("stageCounter");
  const stagePrev = document.getElementById("stagePrev");
  const stageNext = document.getElementById("stageNext");
  const thumbStrip = document.getElementById("thumbStrip");

  let currentProject = null;
  let currentMediaIdx = 0;

  function stopActiveVideo() {
    if (!stageMediaMount) return;
    const vid = stageMediaMount.querySelector("video");
    if (vid) {
      try {
        vid.pause();
        vid.removeAttribute("src");
        vid.load();
      } catch (_) {}
    }
  }

  function renderStageSlide(index) {
    if (!currentProject || !Array.isArray(currentProject.media) || !currentProject.media.length) return;
    stopActiveVideo();

    const total = currentProject.media.length;
    currentMediaIdx = (index + total) % total;
    const item = currentProject.media[currentMediaIdx];

    stageMediaMount.innerHTML = "";

    if (item.type === "video") {
      const video = document.createElement("video");
      video.controls = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (item.poster) video.poster = item.poster;
      video.src = item.src;
      stageMediaMount.appendChild(video);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || currentProject.title;
      stageMediaMount.appendChild(img);
    }

    stageCaption.textContent = item.caption || "";
    stageCounter.textContent = `${currentMediaIdx + 1} / ${total}`;

    Array.from(thumbStrip.children).forEach((btn, idx) => {
      const isAct = idx === currentMediaIdx;
      btn.classList.toggle("active", isAct);
      if (isAct) btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });
  }

  function openProjectModal(projectId) {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj || !modal) return;

    currentProject = proj;
    currentMediaIdx = 0;

    modalTitle.textContent = proj.title;
    modalCategory.textContent = proj.categoryLabel || "";
    modalContext.textContent = proj.context || "";
    modalPeriod.textContent = proj.period || "";
    modalDescription.textContent = proj.description || proj.summary || "";

    modalTools.innerHTML = (proj.tools || [])
      .map((t) => `<span class="modal-tag">${t}</span>`)
      .join("");

    modalHighlights.innerHTML = (proj.highlights || [])
      .map((h) => `<li>${h}</li>`)
      .join("");

    thumbStrip.innerHTML = "";
    (proj.media || []).forEach((m, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "thumb-btn" + (idx === 0 ? " active" : "");
      const thumbSrc = m.type === "video" ? m.poster || proj.cover : m.src;
      btn.innerHTML = `
        <img src="${thumbSrc}" alt="" loading="lazy" />
        ${m.type === "video" ? '<span class="thumb-video-pill">&#9654; Vídeo</span>' : ""}
      `;
      btn.addEventListener("click", () => renderStageSlide(idx));
      thumbStrip.appendChild(btn);
    });

    const multi = (proj.media || []).length > 1;
    stagePrev.style.display = multi ? "flex" : "none";
    stageNext.style.display = multi ? "flex" : "none";

    renderStageSlide(0);

    modal.classList.add("open");
    document.body.classList.add("modal-open");
  }

  function closeProjectModal() {
    if (!modal || !modal.classList.contains("open")) return;
    stopActiveVideo();
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
    currentProject = null;
  }

  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }
  if (stagePrev) stagePrev.addEventListener("click", () => renderStageSlide(currentMediaIdx - 1));
  if (stageNext) stageNext.addEventListener("click", () => renderStageSlide(currentMediaIdx + 1));

  document.addEventListener("keydown", (e) => {
    if (!modal || !modal.classList.contains("open")) return;
    if (e.key === "Escape") closeProjectModal();
    else if (e.key === "ArrowLeft") renderStageSlide(currentMediaIdx - 1);
    else if (e.key === "ArrowRight") renderStageSlide(currentMediaIdx + 1);
  });

  document.querySelectorAll("[data-open-project]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pid = btn.getAttribute("data-open-project");
      const portfolioSec = document.getElementById("portfolio");
      if (portfolioSec) portfolioSec.scrollIntoView({ behavior: "smooth" });
      openProjectModal(pid);
    });
  });
})();
