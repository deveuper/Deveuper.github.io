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
  const upstream = "https://github.com/";
  const tianqi = upstream + "deveuper/Tianqi/blob/v1.0.35/";
  const sources = [
    ["Pi", "earendil-works/pi", "独立运行时", "Runtime",
      "派天启随包提供官方 Pi 1.7.0。桌面通过标准输入输出 RPC 连接 CLI，沿用 Pi 的会话和扩展加载机制。",
      "Pai Tianqi ships official Pi 1.7.0 independently. The desktop connects over stdio RPC and uses Pi sessions and extension loading.",
      [["1.7.0", "releases/tag/v1.7.0"], ["main", "tree/main"], ["stable", "tree/stable"]]],
    ["PiDeck", "ayuayue/PiDeck", "桌面源码基础", "Desktop source",
      "桌面壳从 PiDeck v0.7.7 发展而来，沿用侧栏、会话、文件与设置界面。在此前的会话修复基础上，1.0.34 参考 dev 分支的用量刷新、模型上限解析和定时任务反馈。",
      "The shell derives from PiDeck v0.7.7, including the sidebar, sessions, files and settings UI. Following earlier session fixes, 1.0.34 draws on usage polling, model limit parsing and task feedback from dev.",
      [["8f17e78", "commit/8f17e7889c9cce98df27147b668ec92c62674b8e"], ["2802899", "commit/2802899c0f26bcc2514d62cdf83bedc992d7c50b"], ["ad5b8f2", "commit/ad5b8f254b505c0809020f15a5e1c3c3a38b5484"],
       ["#702", "pull/702"], ["#698", "pull/698"], ["#691", "pull/691"], ["main", "tree/main"], ["dev", "tree/dev"], ["nsgo", "tree/nsgo"]]],
    ["pi-subagents", "nicobailon/pi-subagents", "子任务运行时", "Subagent runtime",
      "随包使用 0.72.1 并适配后台启动与依赖检查。派天启的协作扩展在此基础上提供 Boss 和 MoA。",
      "The bundled 0.72.1 runtime has compatibility changes for background launches and dependency checks. The local extension provides Boss and MoA.",
      [["Boss / MoA", tianqi + "source/pideck-ayu/packages/piagent-subagents/README.md"]]],
    ["CC Switch", "farion1231/cc-switch", "预设数据", "Preset data",
      "整理 Pi 服务商的显示名称、接口地址、API 格式与图标颜色。没有引入密钥、推荐链接或实现代码。",
      "Provider names, endpoints, API formats and icon colors are adapted from the Pi catalog. Keys, referral links and implementation code are excluded.",
      [["piProviderPresets.ts", "blob/846de29c13ac4d65f164db8c15dd5fd58e29f972/src/config/piProviderPresets.ts"]]],
    ["SenseVoice", "FunAudioLLM/SenseVoice", "离线语音模型", "Speech model",
      "离线语音使用 csukuangfj 发布的 SenseVoice ONNX 版。模型单独遵循 FunASR 模型条款。",
      "Offline transcription uses the ONNX distribution by csukuangfj. Separate FunASR model terms apply.",
      [["csukuangfj · ONNX", "https://huggingface.co/csukuangfj/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-2024-07-17"], ["FunASR", upstream + "modelscope/FunASR?tab=readme-ov-file#license"]]],
    ["sherpa-onnx", "k2-fsa/sherpa-onnx", "语音运行时", "Speech runtime",
      "通过 Node 接口与 ONNX Runtime 运行本地识别。运行时准备和文件校验参考了 DeepSeek Harness 的语音模块，派天启独立实现适配。",
      "Local recognition uses the Node interface and ONNX Runtime. DeepSeek Harness informed the local runtime setup and file verification.",
      [["ONNX Runtime", upstream + "microsoft/onnxruntime"], ["DeepSeek Harness", upstream + "deepseek-ai/deepseek-harness/tree/master/packages/experimental/speech-to-text-sensevoice"]]],
    ["Windows-MCP", "CursorTouch/Windows-MCP", "电脑操作服务", "Computer control",
      "Windows-MCP 提供独立服务。派天启提供本地授权提示和权限策略适配。",
      "Windows-MCP provides a separate service. Pai Tianqi supplies the local consent prompt and permission policy adapter.",
      [["computer-use-consent.ts", tianqi + "packages/windows-mcp/computer-use-consent.ts"]]],
    ["Pi Agent Desktop", "Chasen-Liao/pi-agent-desktop", "界面参考", "UI reference",
      "对照服务商用量展示与桌面交互，研究会话导出时工具输出的排版。",
      "A reference for provider usage displays, desktop interaction and formatting tool output in exported sessions.",
      [["session-export.ts", "blob/b013ae0c507e8d696c5ca58ae286b3352738c1ea/lib/session-export.ts#L45-L95"]]],
    ["PI-Desktop", "vastsa/PI-Desktop", "界面与统计参考", "UI and usage reference",
      "参考项目会话、插件面板与文件预览，对照按原生操作标识合并用量的方式。",
      "A reference for project sessions, plug-in panels, file previews and merging usage by native operation ID.",
      [["usage.rs", "blob/22c68e487e21a8dfba50134f70c0ff62bb789d9e/crates/host-core/src/sessions/usage.rs#L124-L138"]]],
    ["pi-desktop", "DLYZZT/pi-desktop", "桌面流程参考", "Desktop reference",
      "参考 Windows 安装、终端交互、文件预览与工具执行记录的组织方式。",
      "A reference for Windows installation, terminal interaction, file previews and tool history.",
      [["v0.7.0", "releases/tag/v0.7.0"], ["#72", "pull/72"]]],
    ["Hermes Agent", "NousResearch/hermes-agent", "协作参考", "Workflow reference",
      "参考技能与模型管理、MoA 角色分工、讨论历史和中断状态。派天启由自己的 Pi 扩展执行这些流程。",
      "A reference for skill and model management, MoA roles, discussion history and interrupted runs. The local Pi extension runs these workflows.",
      [["moa_loop.py", "blob/main/agent/moa_loop.py"], ["group-chat.ts", "blob/main/apps/desktop/src/plugins/hermes-bots/group-chat.ts"]]],
    ["pi-boss", "skyfallsin/pi-boss", "委派参考", "Delegation reference",
      "参考 Pi TUI 与 tmux 中的任务分派和父子会话归属。Windows 版 Boss 由随包扩展提供，无需另装该插件。",
      "A reference for delegation and parent sessions in Pi TUI with tmux. Windows Boss comes with the bundled extension and does not require this plug-in.",
      [["boss.ts", "blob/303f7d1291ed9dc03c09a42e8dae1fbc163df1c7/extensions/boss.ts#L63-L85"]]],
    ["Orca", "stablyai/orca", "恢复机制参考", "Recovery reference",
      "研究任务投递、接收回执、重启恢复和回退后如何拒绝过期任务。",
      "A reference for task delivery, receipts, restart recovery and rejecting stale work after rollback.",
      [["send / wait", "blob/beb0f7612d9429ace7cb2e34ecc24f9e64e2ee74/src/main/runtime/agent-conversations/agent-conversation-send-wait.test.ts#L438-L462"]]],
    ["T3 Code", "pingdotgg/t3code", "交接参考", "Handoff reference",
      "参考不同助手的独立适配、会话切换、上下文交接与子线程恢复后的显示。",
      "A reference for independent agent adapters, session switching, context handoffs and showing resumed native threads.",
      [["#53965", "pull/53965"], ["handoff.ts", "blob/c9fae59846434d36833bb2e88e3f292c7ab0bb2b/packages/client-runtime/src/handoff.ts#L53-L67"]]],
    ["pi-desktop", "rubengarciajr/pi-desktop", "多模型参考", "MoA reference",
      "研究把历史分发给模型成员、保留各自结果与按评分选择性复询的方式。",
      "A reference for sharing history with models, retaining individual results and selecting members for follow-up based on scores.",
      [["engine.ts", "blob/933e9fa38c4e63d74acb7ebf0d3d2f80ae246234/src/main/moa/engine.ts#L64-L157"]]]
  ];
  const reviews = [
    ["退出超时与交接摘要", "Exit timeouts and handoff summaries",
      "继续对照 T3 Code 的外部进程超时处理，以及 Orca 截取交接摘要时保留完整字符的方式。派天启 1.0.34 的退出修复只针对受管资源的上游检查。",
      "Review T3 Code’s external process timeouts and Orca’s treatment of whole characters in shortened handoffs. The exit fix in 1.0.34 only covers managed resource checks.",
      [["T3 Code", "pingdotgg/t3code/commit/e9eb84cf3f13db00f561a56f9357ffc31bfbaef4"], ["Orca", "stablyai/orca/commit/6ae52ecda2212ce629c5a3acc152734cf39b07fd"]]],
    ["官方 Pi 与 PiDeck", "Official Pi and PiDeck",
      "检查重试或压缩后如何判断整轮结束，等待超时是否会误增派工。继续验证超大历史分页与共享目录刷新后的权限。参照 PiDeck #700 在 1.0.34 测试合成长会话时发现了工具计数偏低，未复现自动跳底。1.0.35 修正了工具计数，滚动问题仍需更多样本。",
      "Check final state after retries or compaction, spurious dispatches after wait timeouts, very large history pages and permissions after shared-directory refresh. Our synthetic chat based on PiDeck #700 exposed an undercount in 1.0.34, without reproducing the jump to the bottom. Version 1.0.35 corrects the count. Scrolling needs more testing.",
      [["Pi RPC", "earendil-works/pi/blob/23b38e60d3506a7fefc2b31db65e680f4d7a8350/packages/coding-agent/docs/rpc.md#L58-L69"], ["PiDeck #703", "ayuayue/PiDeck/pull/703"], ["#700", "ayuayue/PiDeck/issues/700"], ["nsgo", "ayuayue/PiDeck/blob/58559df86e7f50c658e84e36e96bab87d767f066/internal/workbench/session_refresh_test.go"]]],
    ["Boss 跨工具恢复", "Boss across tools",
      "外部 CLI 刚接收任务就断电时，重试能否找回原收据并避免重复执行？恢复后还要核对交接结果和用量是否只出现一次。",
      "After a power loss just as an external CLI accepts work, can a retry recover the receipt without running twice? Check for duplicate handoffs and usage after recovery.",
      [["Orca", "stablyai/orca/blob/beb0f7612d9429ace7cb2e34ecc24f9e64e2ee74/src/main/runtime/agent-conversations/agent-conversation-send-wait.test.ts#L438-L462"], ["T3 Code #44962", "pingdotgg/t3code/pull/44962"], ["vastsa #2877", "vastsa/PI-Desktop/pull/2877"]]],
    ["会话导出与压缩", "Session export and compaction",
      "用带长代码围栏的工具输出复核 Markdown 导出，检查压缩后是否混入旧回合。研究仅在工具摘要变化时追加历史的方案。",
      "Test Markdown export with long code fences, check for stale turns after compaction and evaluate appending tool summaries only when they change.",
      [["Chasen-Liao #71", "Chasen-Liao/pi-agent-desktop/pull/71"], ["Hermes #168423", "NousResearch/hermes-agent/issues/168423"], ["DLYZZT #72", "DLYZZT/pi-desktop/pull/72"]]],
    ["MoA 部分失败", "Partial MoA failures",
      "验证单个成员失败后能否保留其他成员的结果，以及能否只重试失败角色。按评分复询仍在研究。",
      "Check whether successful results survive one member’s failure and whether only failed roles can be retried. Score-based follow-up remains under study.",
      [["MoA", "rubengarciajr/pi-desktop/blob/933e9fa38c4e63d74acb7ebf0d3d2f80ae246234/src/main/moa/engine.ts#L126-L157"]]],
    ["长期缓存与实际费用", "Long-term caching and costs",
      "需要在真实账号下对照供应商的缓存命中记录、工具调用与账单。界面用量和本地字节数不能直接推算节省金额。",
      "Compare provider cache hits, tool calls and bills using real accounts. UI usage and local byte counts cannot establish actual savings.",
      [["Pi #12763", "earendil-works/pi/pull/12763"], ["Pi #12965", "earendil-works/pi/issues/12965"]]]
  ];

  function bilingual(tag, chinese, english) {
    const element = document.createElement(tag);
    element.textContent = chinese;
    element.dataset.sourceEnglish = english;
    return element;
  }
  function addLinks(card, links, base) {
    const group = document.createElement("div");
    group.className = "source-links";
    for (const [label, path] of links) {
      const link = document.createElement("a");
      link.href = new URL(path, base).href;
      link.textContent = label;
      link.dir = "ltr";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      group.append(link);
    }
    card.append(group);
  }
  for (const root of document.querySelectorAll("[data-upstream-list]")) {
    for (const [name, repository, kind, kindEn, chinese, english, links] of sources) {
      const card = document.createElement("li");
      card.className = "source-card";
      const heading = document.createElement("h3");
      heading.textContent = name;
      heading.dir = "ltr";
      const type = bilingual("span", kind, kindEn);
      type.className = "source-kind";
      card.append(type, heading, bilingual("p", chinese, english));
      const repo = upstream + repository;
      addLinks(card, [[repository, repo], ...links], repo + "/");
      root.append(card);
    }
  }
  for (const root of document.querySelectorAll("[data-review-list]")) {
    for (const [title, titleEn, chinese, english, links] of reviews) {
      const row = document.createElement("li");
      row.append(bilingual("h3", title, titleEn), bilingual("p", chinese, english));
      addLinks(row, links, upstream);
      root.append(row);
    }
  }
  // Long technical notes follow the site's existing Chinese / English convention.
  const details = [...document.querySelectorAll("[data-source-english]")].map(element => [element, element.textContent]);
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
    document.title = `${credits ? copy.acknowledgements : copy.title} · 派天启`;
    document.querySelector('meta[name="description"]').content = credits ? copy.creditsIntro : copy.description;
    for (const download of document.querySelectorAll("[data-download]")) download.textContent = downloadUrl ? copy.downloadAction : copy.secondary;
    const state = document.querySelector("#download-state");
    if (state) { state.hidden = Boolean(downloadUrl); state.textContent = downloadUrl ? "" : copy.pendingDownload; }
    const chinese = item.code.startsWith("zh");
    for (const [description, original] of details) {
      description.textContent = chinese ? original : description.dataset.sourceEnglish;
      description.lang = chinese ? "zh-CN" : "en";
      description.dir = "ltr";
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
  const proposedPortable = publishedUrl(product.portableUrl);
  const audited = product.publicDownloadVerified === true && proposedDownload
    && /^https:\/\/github\.com\/deveuper\/Tianqi\/releases\/download\/v(\d+\.\d+\.\d+)\/Pai-Tianqi-\1-win-x64-Setup\.exe$/.test(proposedDownload)
    && proposedPortable === proposedDownload.replace("-Setup.exe", ".zip");
  const downloadUrl = audited ? proposedDownload : undefined;
  const releasePage = publishedUrl(product.releasesUrl) || "https://github.com/deveuper/Tianqi/releases/latest";
  for (const download of document.querySelectorAll("[data-download]")) download.href = downloadUrl || releasePage;
  const portable = document.querySelector("#portable-link");
  if (portable) portable.href = audited ? proposedPortable : releasePage;
  if (audited) {
    for (const [id, url] of [["setup-hash", proposedDownload], ["portable-hash", proposedPortable]]) {
      const link = document.getElementById(id);
      if (link) {
        link.href = url + ".sha256";
        link.hidden = false;
      }
    }
  }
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
