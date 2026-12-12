import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = new URL("./", import.meta.url);
const read = name => readFileSync(new URL(name, root), "utf8");
const sandbox = { window: {} };
vm.runInNewContext(read("locales.js"), sandbox);
const { keys, languages } = sandbox.window.PI_DEVEAGENT_LOCALES;
assert.equal(languages.length, 15);
assert.equal(new Set(keys).size, keys.length);
for (const language of languages) {
  assert.equal(language.text.length, keys.length, language.code);
  assert.ok(language.text.every(text => typeof text === "string" && text.trim()), language.code);
  assert.ok(!language.text[keys.indexOf("creditsBoundary")].includes("DSH"), language.code);
}
assert.equal(languages[0].text[keys.indexOf("appearanceTitle")], "不同的颜色配置");
for (const page of ["index.html", "references.html", "acknowledgements.html"]) {
  for (const [, key] of read(page).matchAll(/data-i18n(?:-aria)?="([^"]+)"/g)) {
    assert.ok(keys.includes(key), `${page}: ${key}`);
  }
}
const html = read("index.html");
const previews = [...html.matchAll(/data-preview-choice="([^"]+)"/g)].map(match => match[1]);
assert.equal(previews.length, 12);
assert.equal(new Set(previews).size, previews.length);
assert.ok(!html.includes("data-theme-choice"));
assert.ok(!html.includes("网站配色预览"));
for (const image of previews.map(name => `assets/${name}.png`)) {
  assert.ok(existsSync(fileURLToPath(new URL(image, root))), `Missing real capture: ${image}`);
}
assert.ok(read("styles.css").includes("prefers-reduced-motion:reduce"));
assert.ok(!html.includes("product-tour.gif") && !read("app.js").includes("product-tour.gif"));
assert.ok(!html.includes("motion-play"));
assert.ok(html.indexOf('id="architecture"') < html.indexOf('id="features"'));
assert.equal([...html.matchAll(/<article><span class="feature-symbol"/g)].length, 8);
for (const key of ["computerTitle", "memoryTitle", "localTitle", "lightweightTitle", "coreBody", "workbenchBody", "ecosystemBody"]) assert.ok(html.includes(`data-i18n="${key}"`));
vm.runInNewContext(read("product.js"), sandbox);
const product = sandbox.window.PI_DEVEAGENT_PRODUCT;
const version = "1.0.35";
const assets = `https://github.com/deveuper/Tianqi/releases/download/v${version}/Pai-Tianqi-${version}-win-x64`;
assert.equal(product.downloadUrl, assets + "-Setup.exe");
assert.equal(product.portableUrl, assets + ".zip");
assert.equal(read("references.html"), read("acknowledgements.html"));
for (const page of [html, read("references.html")]) {
  for (const file of ["styles.css", "product.js", "locales.js", "app.js"]) {
    assert.ok(page.includes(`${file}?v=${version}"`), file);
  }
  assert.ok(page.includes("data-upstream-list"));
}
assert.ok(read("references.html").includes('id="review"'));
for (const id of ["release", "download", "setup-hash", "portable-link", "portable-hash", "upstream"]) {
  assert.ok(html.includes(`id="${id}"`), id);
}
assert.ok(html.indexOf('id="upstream"') > html.indexOf('id="download"'));
const notes = [...html.matchAll(/href="((?:\.\.\/release-notes\/|releases\/)[\w.-]+)\.html"/g)];
assert.ok(notes.length >= 9);
assert.ok(notes.some(([, note]) => note.endsWith("pai-tianqi-1.0.34")));
assert.ok(notes.some(([, note]) => note.endsWith("pai-tianqi-1.0.33")));
assert.ok(notes[0][1].endsWith("pai-tianqi-" + version));
const currentNotes = read(notes[0][1] + ".md");
for (const term of ["工具计数与环境切换", "调用次数", "WSL", "未复现自动跳到底部", "Gemini", "尚未检测", "已跳过", "未签名"]) {
  assert.ok(currentNotes.includes(term), term);
}
const priorNotes = read("../release-notes/pai-tianqi-1.0.34.md");
for (const field of ["max_completion_tokens", "input_token_limit", "output_token_limit"]) {
  assert.ok(priorNotes.includes(field), field);
}
for (const [, note] of notes) assert.ok(read(note + ".md").length, note);
const { announcements } = JSON.parse(read("announcements.json"));
assert.equal(announcements[0].id, "deve-release-" + version.replaceAll(".", "-"));
assert.ok(announcements[0].body.includes("https://github.com/deveuper/Tianqi/releases/tag/v" + version));
assert.ok(announcements[0].body.includes("未签名"));
assert.ok(announcements.some(entry => entry.id === "deve-release-1-0-32"));
assert.ok(announcements.some(entry => entry.id === "deve-release-1-0-33"));
assert.equal(announcements[1].id, "deve-release-1-0-34");
for (const text of [html, currentNotes, announcements[0].body]) {
  for (const term of ["受管 Windows 版", "拒绝保存", "清空旧值", "切换 WSL 环境", "支持自定义路径的非受管版"]) {
    assert.ok(text.includes(term), term);
  }
}
assert.ok(html.includes("Managed Windows builds") && html.includes("unmanaged builds that support custom paths"));
assert.ok(currentNotes.startsWith("# " + announcements[0].title));
assert.ok(Date.parse(announcements[0].publishedAt) < Date.parse(announcements[0].effectiveUntil));
assert.equal(new Set(announcements.map(entry => entry.id)).size, announcements.length);
console.log(`Website checks passed for ${version}: 15 languages, 12 previews, 8 capabilities, ${notes.length} release notes, package URLs, credits and announcements.`);
