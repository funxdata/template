import type { Tpl } from "@funxdata/pages/tplstype";
import { PREVIEW_MODULES, type PreviewModule } from "./docs-index.ts";
import { PAGE_PREVIEWS } from "./preview-data.ts";
import { bindPreview, fillDemoMedia } from "./hydrate.ts";

/**
 * 整页模板预览页：`/<模块名>`，例如 `/chat`、`/dashboard`。
 *
 * 只有 `template/*` 的模块有独立预览页：它们本身已经是 ele + comps 的组合，
 * 需要整页才能看出布局与交互，演示数据见 `src/preview-data.ts`。
 * `ele` / `comps` 的示例仍在文档页里就地展开，不跳转。
 */

const app = document.getElementById("app") as HTMLElement;
const TplToHtml = (globalThis as Record<string, unknown>)["TplToHtml"] as
  | Tpl
  | undefined;

const moduleOptions = (active: string): string =>
  Object.values(PREVIEW_MODULES)
    .sort((a, b) => a.name.localeCompare(b.name))
    .map((mod) =>
      `<option value="${mod.name}"${mod.name === active ? " selected" : ""}>${mod.title}</option>`
    )
    .join("");

const previewShell = (mod: PreviewModule, hint: string): string => `
<div class="preview">
  <header class="preview-bar">
    <a class="preview-back" href="/${mod.docPath}">← 文档</a>
    <span class="preview-name">${mod.name}</span>
    <span class="preview-title">${mod.title}</span>
    <span class="preview-url">/${mod.name}</span>
    <select class="preview-jump" data-preview-jump aria-label="切换模块">
      ${moduleOptions(mod.name)}
    </select>
    <span class="preview-hint">${hint}</span>
  </header>
  <main class="preview-stage preview-stage--page" id="preview-stage">
    <p class="preview-loading">加载中…</p>
  </main>
</div>`;

const indexShell = (): string => `
<div class="preview">
  <header class="preview-bar">
    <a class="preview-back" href="/guide/index">← 文档</a>
    <span class="preview-name">页面预览</span>
    <span class="preview-hint">地址格式：<code>http://&lt;host&gt;/&lt;模块名&gt;</code>，例如 /chat、/dashboard</span>
  </header>
  <main class="preview-stage">
    <div class="preview-index">
      ${Object.values(PREVIEW_MODULES)
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((mod) =>
          `<a class="preview-index-item" href="/${mod.name}">
             <span class="preview-index-name">${mod.name}</span>
             <span class="preview-index-title">${mod.title}</span>
           </a>`
        )
        .join("")}
    </div>
  </main>
</div>`;

/** 绑定顶部模块切换。 */
const bindJump = (): void => {
  const select = document.querySelector<HTMLSelectElement>("[data-preview-jump]");
  select?.addEventListener("change", () => {
    if (!select.value) return;
    location.href = `${location.origin}/${select.value}`;
  });
};

/** 渲染整页模板；没有演示数据时给出提示。 */
const renderPage = async (
  stage: HTMLElement,
  name: string,
): Promise<void> => {
  const page = PAGE_PREVIEWS[name];
  if (!page) {
    stage.innerHTML = `<div class="preview-empty">
      <p>模块 <code>${name}</code> 还没有整页演示数据。</p>
      <p>在 <code>src/preview-data.ts</code> 里补充 <code>${name}</code> 的模板名与数据即可。</p>
    </div>`;
    return;
  }

  if (!TplToHtml) {
    stage.innerHTML = `<div class="preview-empty"><p>模板渲染器未加载，请检查 index.html。</p></div>`;
    return;
  }

  try {
    stage.innerHTML = await TplToHtml.renderAsync(page.tpl, page.data);
  } catch (error) {
    stage.innerHTML = `<div class="preview-empty">
      <p>整页模板渲染失败：<code>${page.tpl}</code></p>
      <p>${String(error)}</p>
    </div>`;
    return;
  }

  fillDemoMedia(stage);
  bindPreview(stage, { allowLinks: true });
};

/** 渲染页面预览；`name` 不属于任何页面模块时列出全部入口。 */
export const renderPreview = async (name: string): Promise<void> => {
  const mod = PREVIEW_MODULES[name];
  if (!mod) {
    document.title = "页面预览 · @funxdata/template";
    app.innerHTML = indexShell();
    return;
  }

  document.title = `${mod.name} 预览 · @funxdata/template`;
  app.innerHTML = previewShell(
    mod,
    `整页模板 ${PAGE_PREVIEWS[mod.name]?.tpl || "未配置"} · 数据来自 src/preview-data.ts`,
  );
  bindJump();

  const stage = document.getElementById("preview-stage");
  if (!stage) return;
  await renderPage(stage, mod.name);
};
