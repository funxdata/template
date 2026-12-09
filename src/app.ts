import type { PagesRouterInfo } from "@funxdata/pages/routtype";
import type { Tpl } from "@funxdata/pages/tplstype";
import { registerTemplates } from "./templates.ts";
import {
  DOC_GROUPS,
  docPaths,
  moduleName,
  PREVIEW_MODULES,
  type DocItem,
} from "./docs-index.ts";
import { bindPreview, fillDemoMedia, renderTemplates } from "./hydrate.ts";
import { renderPreview } from "./preview.ts";

/**
 * 文档站入口：加载 docs 目录下的 Markdown，按 guide / ele / comps / template 分类展示。
 *
 * 路由由 `@funxdata/pages` 的 `GlobalPagesRouter` 管理：
 * 每个模块注册一个路由，`hook` 负责渲染文档。
 *
 * 每个模块另有独立的预览页 `/<模块名>`（如 `/chat`、`/accordion`），
 * 由 `src/preview.ts` 渲染，文档里 html 代码块上方的「预览」按钮直接跳过去。
 */

/** 旧演示地址 -> 文档路径 */
const ALIASES: Record<string, string> = {
  material: "template/material",
  project: "template/project",
  workspace: "template/workspace",
  setting: "template/setting",
  docs: "guide/index",
};

/** 预览模块路由的 script 占位，见 src/preview-page.ts。 */
const PREVIEW_SCRIPT = "/src/preview-page.ts";

const app = document.getElementById("app") as HTMLElement;
// deno-lint-ignore no-explicit-any
const marked = (globalThis as Record<string, any>).marked;
const router = (globalThis as Record<string, unknown>)["GlobalPagesRouter"] as
  | PagesRouterInfo
  | undefined;

const TplToHtml = (globalThis as Record<string, unknown>)["TplToHtml"] as
  | Tpl
  | undefined;

if (TplToHtml) {
  try {
    registerTemplates(TplToHtml);
  } catch (error) {
    console.warn("[docs] template register failed", error);
  }
}

/** 侧栏只展示当前路由所属分类。 */
const categoryTitles: Record<string, string> = {
  layout: "Layout 布局",
  navigation: "Navigation 导航",
  "data-display": "Data display 数据展示",
  forms: "Forms 表单",
  feedback: "Feedback 反馈",
  chat: "Chat 聊天",
  utils: "Utils 工具",
};

const linkHtml = (item: DocItem, active: string): string => `
  <li>
    <a class="doc-aside-link ${item.path === active ? "is-active" : ""}"
       href="/${item.path}"
       ${item.path === active ? 'aria-current="page"' : ""}>${item.title}</a>
  </li>`;

const navHtml = (active: string): string => {
  const group = DOC_GROUPS.find((item) =>
    item.items.some((doc) => doc.path === active)
  ) ?? DOC_GROUPS[0];

  if (!group.items.some((item) => item.group)) {
    return `
      <div class="doc-aside-group">
        <p class="doc-aside-group-title">${group.title}</p>
        <ul class="doc-aside-list">
          ${group.items.map((item) => linkHtml(item, active)).join("")}
        </ul>
      </div>`;
  }

  const categories: Array<{ key: string; title: string; items: DocItem[] }> = [];
  for (const item of group.items) {
    const key = item.group || "other";
    let category = categories.find((entry) => entry.key === key);
    if (!category) {
      category = { key, title: categoryTitles[key] || key, items: [] };
      categories.push(category);
    }
    category.items.push(item);
  }

  return `
    ${categories.map((category) => `
      <details class="doc-aside-group"${category.items.some((item) => item.path === active) ? " open" : ""}>
        <summary class="doc-aside-group-title">${category.title}</summary>
        <ul class="doc-aside-list">
          ${category.items.map((item) => linkHtml(item, active)).join("")}
        </ul>
      </details>`).join("")}
  `;
};

const shell = (active: string): string => `
<header class="doc-header">
  <div class="doc-header-inner">
    <div class="doc-header-bar">
      <a class="doc-brand" href="/guide/index">
        <img src="https://uicdn.funxdata.com/assets/logo_piksel.png" alt="funxdata" />
        <span class="doc-brand-badge">GUI</span>
        <span>@funxdata/template</span>
      </a>
      <div class="doc-header-right">
        <nav class="doc-nav">
          ${DOC_GROUPS.map((group) => {
            const activeGroup = active.startsWith(`${group.key}/`);
            return `<a href="/${group.items[0].path}"
                       data-nav="${group.key}"
                       class="nav-li${activeGroup ? " select" : ""}">${group.key}</a>`;
          }).join("")}
        </nav>
        <div class="doc-actions">
          <a href="https://github.com/funxdata/template"
             target="_blank"
             rel="noreferrer"
             class="doc-icon-link"
             aria-label="GitHub">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.463 2 11.97c0 4.404 2.865 8.14 6.839 9.458.5.092.682-.216.682-.48 0-.236-.008-.864-.013-1.695-2.782.602-3.369-1.337-3.369-1.337-.454-1.151-1.11-1.458-1.11-1.458-.908-.618.069-.606.069-.606 1.003.07 1.531 1.027 1.531 1.027.892 1.524 2.341 1.084 2.91.828.092-.643.35-1.083.636-1.332-2.22-.251-4.555-1.107-4.555-4.927 0-1.088.39-1.979 1.029-2.675-.103-.252-.446-1.266.098-2.638 0 0 .84-.268 2.75 1.022A9.607 9.607 0 0 1 12 6.82c.85.004 1.705.114 2.504.336 1.909-1.29 2.747-1.022 2.747-1.022.546 1.372.202 2.386.1 2.638.64.696 1.028 1.587 1.028 2.675 0 3.83-2.339 4.673-4.566 4.92.359.307.678.915.678 1.846 0 1.332-.012 2.407-.012 2.734 0 .267.18.577.688.48 3.97-1.32 6.833-5.054 6.833-9.458C22 6.463 17.522 2 12 2Z"></path></svg>
          </a>
        </div>
      </div>
    </div>
  </div>
</header>

<div class="doc-shell">
  <aside class="doc-aside">
    <div class="doc-aside-groups">${navHtml(active)}</div>
  </aside>
  <main class="doc-main" id="doc-main">
    <div class="doc-content">
      <div class="markdown-body" id="doc-body"><p>加载中…</p></div>
    </div>
  </main>
</div>`;

/** 全屏浮层类组件的根类名，内联预览时放进固定高度的展示框。 */
const OVERLAY_CLASSES = [
  "vg-image-preview",
  "vg-dialog",
  "vg-drawers",
  "vg-open-folder",
  "vg-headers-preview-container",
  "vg-loading",
  "vg-message",
];

const isOverlayDemo = (root: HTMLElement): boolean =>
  Array.from(root.querySelectorAll<HTMLElement>("*")).some((el) =>
    OVERLAY_CLASSES.some((name) => el.classList.contains(name)) ||
    el.style.position === "fixed"
  );

/**
 * 为正文中的 html 代码块插入「预览」按钮。
 *
 * - `template/*` 的整页模板：新开标签页打开 `/<模块名>`，整页预览；
 * - `ele` / `comps`：就地展开示例，它们本身就是页面的一部分，留在当前文档里看效果即可。
 */
const attachPreviews = (root: HTMLElement, docPath: string): void => {
  const category = docPath.split("/")[0];
  const module = category === "template" ? PREVIEW_MODULES[moduleName(docPath)] : undefined;

  for (const code of root.querySelectorAll<HTMLElement>("pre > code.language-html")) {
    const pre = code.parentElement;
    if (!pre) continue;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "vg-btn btn-size-sm";

    if (module) {
      toggle.textContent = `预览 /${module.name}`;
      toggle.title = `新标签页打开 ${location.origin}/${module.name}`;
      toggle.addEventListener("click", () => {
        // deno lint 的 no-window 规则要求走 globalThis
        globalThis.open(new URL(`/${module.name}`, location.origin).toString(), "_blank", "noopener");
      });
      pre.before(toggle);
      continue;
    }

    const preview = document.createElement("div");
    preview.className = "doc-preview";
    preview.hidden = true;
    preview.innerHTML = code.textContent ?? "";

    toggle.textContent = "预览";
    toggle.addEventListener("click", () => {
      const open = preview.hidden;
      preview.hidden = !open;
      toggle.textContent = open ? "收起预览" : "预览";

      const layer = preview.querySelector<HTMLElement>(".vg-image-preview");
      if (open) {
        if (layer) layer.hidden = false;
        if (isOverlayDemo(preview)) preview.classList.add("doc-preview-stage");
      } else {
        if (layer) layer.hidden = true;
        preview.classList.remove("doc-preview-stage");
      }
    });

    pre.before(toggle);
    pre.before(preview);
  }
};

/** 把文档内的相对 .md 链接转换为文档站路由。 */
const rewriteLinks = (root: HTMLElement, currentPath: string): void => {
  for (const link of root.querySelectorAll<HTMLAnchorElement>('a[href$=".md"]')) {
    const href = link.getAttribute("href") ?? "";
    if (/^https?:/.test(href)) continue;

    const url = new URL(href, `http://local/${currentPath}`);
    const target = url.pathname.replace(/^\/+/, "").replace(/\.md$/, "");
    if (docPaths.has(target)) link.setAttribute("href", `/${target}`);
  }
};

let loadToken = 0;

/** 渲染内联预览里的 `data-tpl` 占位，并启用媒体填充与交互。 */
const hydrate = async (root: HTMLElement): Promise<void> => {
  for (const preview of root.querySelectorAll<HTMLElement>(".doc-preview")) {
    await renderTemplates(preview, TplToHtml);
    fillDemoMedia(preview);
    bindPreview(preview);
  }
};

const load = async (path: string): Promise<void> => {
  const token = ++loadToken;
  const body = document.getElementById("doc-body");
  const main = document.getElementById("doc-main");
  if (!body) return;

  try {
    const res = await fetch(`/docs/${path}.md`);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const md = await res.text();
    const html = await marked.parse(md);
    if (token !== loadToken) return;
    body.innerHTML = html;
    attachPreviews(body, path);
    await hydrate(body);
    rewriteLinks(body, path);
    if (main) main.scrollTop = 0;
  } catch (error) {
    if (token !== loadToken) return;
    body.innerHTML = `<h1>文档加载失败</h1>
      <p><code>docs/${path}.md</code></p>
      <p>${String(error)}</p>`;
  }
};

const docTitle = (path: string): string => {
  for (const group of DOC_GROUPS) {
    const item = group.items.find((doc) => doc.path === path);
    if (item) return item.title;
  }
  return "模板文档";
};

const renderDoc = async (path: string): Promise<void> => {
  document.title = `${docTitle(path)} · @funxdata/template`;
  app.innerHTML = shell(path);
  await load(path);
};

if (!marked) {
  app.innerHTML = `<main class="doc-main doc-main--centered">
    <div class="doc-content"><div class="markdown-body">
      <h1>marked 未加载</h1>
      <p>请检查 index.html 中的 marked 脚本是否可访问。</p>
    </div></div>
  </main>`;
} else if (!router) {
  app.innerHTML = `<main class="doc-main doc-main--centered">
    <div class="doc-content"><div class="markdown-body">
      <h1>路由未加载</h1>
      <p>请检查 index.html 中的 router.js 是否可访问。</p>
    </div></div>
  </main>`;
} else {
  for (const group of DOC_GROUPS) {
    for (const item of group.items) {
      const route = router.on(`/${item.path}`, item.title);
      if (route) route.hook = () => renderDoc(item.path);
    }
  }

  // 整页模板预览页：/<模块名>，例如 /chat、/dashboard
  //
  // GlobalPagesRouter 对一级路径会走 script 分支（loadjs），否则会去找子路由并停住；
  // 这里给一个空模块占位，渲染仍由 hook -> renderPreview 完成。
  for (const module of Object.values(PREVIEW_MODULES)) {
    const route = router.on(`/${module.name}`, `${module.name} 预览`);
    if (!route) continue;
    route.loadjs = PREVIEW_SCRIPT;
    route.hook = () => renderPreview(module.name);
  }

  // 根路径默认进入 guide 首页。
  const home = router.search("/");
  if (home) {
    home.hook = async () => {
      await router.replace("/guide/index");
    };
  }

  // 未匹配的路由回到文档首页。
  const fallback = router.on("/*", "未找到");
  if (fallback) {
    fallback.hook = async () => {
      await router.replace("/guide/index");
    };
  }

  // 旧 hash 地址（#material 等）映射到普通路径。
  const legacy = location.hash.replace(/^#\/?/, "");
  const legacyPath = ALIASES[legacy] ?? legacy;
  if (legacy && docPaths.has(legacyPath)) {
    void router.navigate(`/${legacyPath}`);
  } else {
    router.init();
  }
}
