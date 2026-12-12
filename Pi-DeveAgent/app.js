(() => {
  "use strict";
  const { keys, languages } = window.PI_DEVEAGENT_LOCALES;
  const product = window.PI_DEVEAGENT_PRODUCT;
  const picker = document.querySelector("#language");
  const themes = ["white", "dark"];
  const previewButtons = [...document.querySelectorAll("[data-preview-choice]")];
  let preview = "workspace-light";
  let loadedPreview = preview;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let copy = {};
  const params = new URLSearchParams(location.search);
  let language = languages.find((item) => item.code === params.get("lang")) || languages[0];
  let theme = params.get("theme") === "midnight" ? "dark" : themes.includes(params.get("theme")) ? params.get("theme") : "white";
  const sources = [
    ["Pi Agent", "earendil-works/pi", ["main", "stable"], "原始 Pi 核心。使用官方 CLI、RPC 和插件机制，并参考它们的源码与用法。", "Original Pi runtime. We use and study its CLI, RPC and extension system."],
    ["PiDeck", "ayuayue/PiDeck", ["main", "dev", "nsgo"], "桌面壳的源码基础。对照开发分支的会话、终端、扩展流程与操作。", "Source base for the desktop shell. We review session, terminal and extension workflows across its branches."],
    ["Pi Agent Desktop", "Chasen-Liao/pi-agent-desktop", ["main"], "对照源码与使用方式，参考供应商用量与桌面交互。", "Code and workflow reference for provider usage and desktop interactions."],
    ["PI-Desktop", "vastsa/PI-Desktop", ["main"], "参考文件预览、插件面板和项目会话管理。", "Code and workflow reference for file previews, plug-in panels and project sessions."],
    ["pi-desktop", "DLYZZT/pi-desktop", ["main"], "参考 Windows 安装、终端交互和文件预览。", "Code and workflow reference for Windows packaging, terminal interaction and file previews."],
    ["Hermes Agent", "NousResearch/hermes-agent", ["main"], "参考技能和模型管理的源码与使用方式。", "Code and workflow reference for skills and model management."],
    ["T3 Code", "pingdotgg/t3code", ["main"], "参考独立 Agent 适配器、会话切换与上下文交接。", "Code and workflow reference for agent adapters, session switching and context handoffs."],
    ["Pi-boss", "skyfallsin/pi-boss", ["main"], "参考 Pi TUI 与 tmux 的任务委派和接力方式。", "Code and workflow reference for delegation through the Pi TUI and tmux."]
  ];
  for (const sourceRoot of document.querySelectorAll("[data-upstream-list]")) {
    for (const [name, repository, branches, chinese, english] of sources) {
      const card = document.createElement("li");
      card.className = "source-card";
      const heading = document.createElement("h3");
      heading.textContent = name;
      const description = document.createElement("p");
      description.dataset.sourceChinese = chinese;
      description.dataset.sourceEnglish = english;
      card.append(heading, description);
      const repo = `https://github.com/${repository}`;
      for (const [label, url] of [["sourceLabel", repo], ...branches.map(branch => [branch, `${repo}/tree/${branch}`])]) {
        const link = document.createElement("a");
        link.href = url;
        if (label === "sourceLabel") link.dataset.i18n = label;
        else link.textContent = label;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        card.append(link);
      }
      sourceRoot.append(card);
    }
  }
  for (const item of languages) {
    const option = document.createElement("option");
    option.value = item.code;
    option.textContent = item.name;
    picker.append(option);
  }
  function syncLinks() {
    for (const link of document.querySelectorAll("[data-page-link]")) {
      const target = new URL(link.dataset.pageLink, location.href);
      target.searchParams.set("lang", language.code);
      target.searchParams.set("theme", theme);
      link.href = target.href;
    }
  }
  function updateAddress() {
    const url = new URL(location.href);
    url.searchParams.set("lang", language.code);
    url.searchParams.set("theme", theme);
    // Some file:// hosts disallow replaceState; the content and page links still work.
    try { history.replaceState(null, "", url); } catch {}
  }
  function setLanguage(item) {
    language = item;
    copy = Object.fromEntries(keys.map((key, index) => [key, item.text[index]]));
    document.documentElement.lang = item.code;
    document.documentElement.dir = item.dir || "ltr";
    picker.value = item.code;
    for (const element of document.querySelectorAll("[data-i18n]")) element.textContent = copy[element.dataset.i18n];
    document.querySelector(".skip").textContent = copy.skipLabel;
    picker.setAttribute("aria-label", copy.languageLabel);
    document.querySelector("nav")?.setAttribute("aria-label", copy.navigationLabel);
    for (const element of document.querySelectorAll("[data-i18n-aria]")) element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
    updatePreviewLabel();
    document.querySelector(".workspace-preview")?.setAttribute("aria-label", copy.previewAria);
    const credits = document.body.dataset.page === "credits";
    document.title = `${credits ? copy.creditsTitle : copy.title} · 派天启`;
    document.querySelector('meta[name="description"]').content = credits ? copy.creditsIntro : copy.description;
    for (const download of document.querySelectorAll("[data-download]")) download.textContent = downloadUrl ? copy.downloadAction : copy.secondary;
    const state = document.querySelector("#download-state");
    if (state) { state.hidden = Boolean(downloadUrl); state.textContent = downloadUrl ? "" : copy.pendingDownload; }
    const chinese = item.code.startsWith("zh");
    for (const description of document.querySelectorAll("[data-source-chinese]")) {
      description.textContent = chinese ? description.dataset.sourceChinese : description.dataset.sourceEnglish;
    }
    const communityTitle = document.querySelector("[data-community-title]");
    const communityNote = document.querySelector("[data-community-note]");
    if (communityTitle) communityTitle.textContent = chinese ? "开源与反馈" : "Source and feedback";
    if (communityNote) communityNote.textContent = chinese
      ? "公开页面和下载可直接查看。Star、发 Issue 或提交 PR 时需要登录 GitHub。"
      : "Browse public pages and downloads freely. Sign in to GitHub to star, open an issue, or submit a pull request.";
    syncLinks();
  }
  function setTheme(value) {
    if (!themes.includes(value)) return;
    theme = value;
    document.documentElement.dataset.theme = value;
    for (const button of document.querySelectorAll("[data-website-theme]")) button.setAttribute("aria-pressed", String(button.dataset.websiteTheme === value));
    syncLinks();
  }
  function updatePreviewLabel() {
    const selected = previewButtons.find((button) => button.dataset.previewChoice === preview);
    const name = document.querySelector("#preview-name");
    if (name && selected) name.textContent = selected.textContent.trim();
  }
  function setPreview(value) {
    if (!previewButtons.some((button) => button.dataset.previewChoice === value)) return;
    const image = document.querySelector("#gallery-image");
    if (!image || value === preview) return;
    const previous = loadedPreview;
    preview = value;
    image.classList.add("is-switching");
    const finish = () => {
      image.classList.remove("is-switching");
      for (const button of previewButtons) button.setAttribute("aria-pressed", String(button.dataset.previewChoice === preview));
      updatePreviewLabel();
    };
    image.onload = () => {
      loadedPreview = preview;
      finish();
      if (!motion.matches) image.animate([{ opacity: 0.4, transform: "translateY(9px) scale(.99)" }, { opacity: 1, transform: "none" }], { duration: 420, easing: "cubic-bezier(.2,.7,.2,1)" });
    };
    image.onerror = () => {
      image.onerror = null;
      preview = previous;
      image.src = `assets/${previous}.png`;
      finish();
    };
    image.src = `assets/${value}.png`;
    // Software screenshots have their own selection; the website theme is independent.
  }
  function publishedUrl(value) {
    if (!value) return undefined;
    try {
      const url = new URL(value);
      return url.protocol === "https:" && !url.username && !url.password && !url.port ? url.href : undefined;
    } catch { return undefined; }
  }
  const localReleases = document.querySelector("#local-releases");
  if (localReleases) localReleases.hidden = !(location.protocol === "file:" && product.localReleaseAvailable === true);
  // Only an explicitly audited public release becomes a direct download.
  const proposedDownload = publishedUrl(product.downloadUrl);
  const downloadUrl = proposedDownload && product.publicDownloadVerified === true
    && /^https:\/\/github\.com\/deveuper\/(?:Tianqi|Deveuper\.github\.io)\/releases\/download\//.test(proposedDownload)
    ? proposedDownload : undefined;
  const releasePage = publishedUrl(product.releasesUrl) || "https://github.com/deveuper/Tianqi/releases/latest";
  for (const download of document.querySelectorAll("[data-download]")) download.href = downloadUrl || releasePage;
  const repositoryUrl = publishedUrl(product.repositoryUrl);
  if (repositoryUrl) for (const link of document.querySelectorAll("[data-repository]")) link.href = repositoryUrl;
  const sourceRepositoryUrl = publishedUrl(product.sourceRepositoryUrl);
  if (sourceRepositoryUrl) for (const link of document.querySelectorAll("[data-source-public]")) {
    link.href = sourceRepositoryUrl;
    link.hidden = false;
  }
  const issuesUrl = publishedUrl(product.issuesUrl);
  if (issuesUrl) for (const link of document.querySelectorAll("[data-issues]")) link.href = issuesUrl;
  picker.addEventListener("change", () => {
    setLanguage(languages.find((item) => item.code === picker.value) || languages[0]);
    updateAddress();
    scheduleScrollMotion();
  });
  for (const button of document.querySelectorAll("[data-website-theme]")) button.addEventListener("click", () => { setTheme(button.dataset.websiteTheme); updateAddress(); });
  for (const button of previewButtons) button.addEventListener("click", () => setPreview(button.dataset.previewChoice));
  setLanguage(language);
  setTheme(theme);

  const bossDemo = document.querySelector("[data-boss-demo]");
  if (bossDemo) {
    const previewLink = document.querySelector("#boss-preview");
    const previewDialog = document.querySelector("#boss-dialog");
    if (previewLink && previewDialog?.showModal) {
      previewLink.setAttribute("aria-haspopup", "dialog");
      previewLink.addEventListener("click", (event) => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        previewDialog.showModal();
      });
      previewDialog.addEventListener("click", (event) => {
        if (event.target === previewDialog) previewDialog.close();
      });
    }
    const tabList = bossDemo.querySelector(".boss-steps");
    const tabs = [...tabList.querySelectorAll("[data-boss-step]")];
    const panels = [...bossDemo.querySelectorAll("[data-boss-panel]")];
    tabList.setAttribute("role", "tablist");
    for (const [index, tab] of tabs.entries()) {
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", panels[index].id);
      panels[index].setAttribute("role", "tabpanel");
      panels[index].setAttribute("aria-labelledby", tab.id);
      panels[index].tabIndex = 0;
    }
    function selectBossStep(index) {
      bossDemo.dataset.bossStage = tabs[index].dataset.bossStep;
      for (const [i, tab] of tabs.entries()) {
        tab.setAttribute("aria-selected", String(i === index));
        tab.tabIndex = i === index ? 0 : -1;
        panels[i].hidden = i !== index;
      }
    }
    tabList.addEventListener("click", (event) => {
      const index = tabs.indexOf(event.target.closest("[data-boss-step]"));
      if (index >= 0) selectBossStep(index);
    });
    tabList.addEventListener("keydown", (event) => {
      const index = tabs.indexOf(event.target);
      if (index < 0) return;
      const direction = document.documentElement.dir === "rtl" ? -1 : 1;
      const moves = { ArrowLeft: index - direction, ArrowRight: index + direction, Home: 0, End: tabs.length - 1 };
      if (!Object.hasOwn(moves, event.key)) return;
      event.preventDefault();
      const next = (moves[event.key] + tabs.length) % tabs.length;
      selectBossStep(next);
      tabs[next].focus();
    });
    selectBossStep(0);
    tabList.hidden = false;
  }

  // Progressive enhancement: no observer, no JavaScript, or reduced motion keeps all content visible.
  let observer;
  let motionFrame;
  const hero = document.querySelector(".hero");
  function renderScrollMotion() {
    motionFrame = undefined;
    const height = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty("--page-progress", String(height > 0 ? Math.min(1, Math.max(0, scrollY / height)) : 0));
    if (hero) {
      const bounds = hero.getBoundingClientRect();
      document.documentElement.style.setProperty("--hero-scroll", String(Math.min(1, Math.max(0, -bounds.top / bounds.height))));
    }
  }
  function scheduleScrollMotion() {
    if (!motion.matches && motionFrame === undefined) motionFrame = requestAnimationFrame(renderScrollMotion);
  }
  function disableMotion() {
    document.documentElement.classList.remove("motion-ready");
    observer?.disconnect();
    removeEventListener("scroll", scheduleScrollMotion);
    removeEventListener("resize", scheduleScrollMotion);
    if (motionFrame !== undefined) cancelAnimationFrame(motionFrame);
    motionFrame = undefined;
    document.querySelector("#gallery-image")?.getAnimations().forEach((animation) => animation.cancel());
    document.documentElement.style.removeProperty("--hero-scroll");
    document.documentElement.style.removeProperty("--page-progress");
  }
  function enableMotion() {
    disableMotion();
    if (motion.matches || !("IntersectionObserver" in window)) return;
    try {
      const elements = document.querySelectorAll(".hero-copy, .hero-screen, .section-heading, .feature-grid article, .section-copy, .detail-screen, .toolkit article, .gallery, .architecture-line, .architecture-node, .download-section");
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.05, rootMargin: "0px 0px -24px 0px" });
      for (const element of elements) {
        element.dataset.reveal = "";
        if (element.matches(".feature-grid article, .architecture-node")) element.style.setProperty("--reveal-order", String([...element.parentElement.children].indexOf(element) % 4));
        const bounds = element.getBoundingClientRect();
        if (bounds.top < innerHeight && bounds.bottom > 0) element.classList.add("is-visible");
        observer.observe(element);
      }
      document.documentElement.classList.add("motion-ready");
      addEventListener("scroll", scheduleScrollMotion, { passive: true });
      addEventListener("resize", scheduleScrollMotion, { passive: true });
      scheduleScrollMotion();
    } catch { disableMotion(); }
  }
  // Keyboard jumps keep content visible before an observer callback.
  document.addEventListener("focusin", (event) => event.target.closest?.("[data-reveal]")?.classList.add("is-visible"));
  motion.addEventListener("change", enableMotion);
  addEventListener("pagehide", disableMotion);
  addEventListener("pageshow", enableMotion);
  enableMotion();
})();
