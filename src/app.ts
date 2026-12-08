import type { PagesRouterInfo } from "@funxdata/pages/routtype";
import type { Tpl } from "@funxdata/pages/tplstype";
import { registerTemplates } from "./templates.ts";

/**
 * 文档站入口：加载 docs 目录下的 Markdown，按 guide / ele / comps / template 分类展示。
 *
 * 路由由 `@funxdata/pages` 的 `GlobalPagesRouter` 管理：
 * 每个模块注册一个路由，`hook` 负责渲染文档。
 */

type DocItem = {
  key: string;
  title: string;
  /** 相对 docs/ 的路径，不含 .md */
  path: string;
};

type DocGroup = {
  key: string;
  title: string;
  items: DocItem[];
};

const DOC_GROUPS: DocGroup[] = [
  {
    key: "guide",
    title: "Guide 指南",
    items: [
      { key: "index", title: "文档入口", path: "guide/index" },
      { key: "architecture", title: "三层结构", path: "guide/architecture" },
      { key: "standards", title: "项目规范", path: "guide/standards" },
      { key: "layout", title: "布局体系", path: "guide/layout" },
      { key: "style-binding", title: "样式契约", path: "guide/style-binding" },
      { key: "publishing", title: "发布流程", path: "guide/publishing" },
    ],
  },
  {
    key: "ele",
    title: "Ele 元素",
    items: [
      { key: "link", title: "Link / button", path: "ele/link" },
      { key: "icon", title: "icon 图标", path: "ele/icon" },
      { key: "label", title: "label 表单标签", path: "ele/label" },
      { key: "images", title: "images 图片预览", path: "ele/images" },
      { key: "avatar", title: "avatar 头像", path: "ele/avatar" },
      { key: "loading", title: "loading 加载", path: "ele/loading" },
      { key: "model3d", title: "model3d 3D", path: "ele/model3d" },
      { key: "progress", title: "progress 进度", path: "ele/progress" },
      { key: "tooltip", title: "tooltip 提示", path: "ele/tooltip" },
      { key: "video", title: "video 视频", path: "ele/video" },
      { key: "rate", title: "rate 评分", path: "ele/rate" },
    ],
  },
  {
    key: "comps",
    title: "Comps 组件",
    items: [
      { key: "page", title: "page 页面骨架", path: "comps/page" },
      { key: "nav", title: "nav 导航", path: "comps/nav" },
      { key: "card", title: "card 卡片", path: "comps/card" },
      { key: "form", title: "form 表单", path: "comps/form" },
      { key: "dialog", title: "dialog 对话框", path: "comps/dialog" },
      { key: "layout", title: "layout 布局", path: "comps/layout" },
      { key: "chat", title: "chat 聊天", path: "comps/chat" },
      { key: "chat-input", title: "chat-input 输入", path: "comps/chat-input" },
      { key: "pagination", title: "pagination 分页", path: "comps/pagination" },
      { key: "select", title: "select 选择", path: "comps/select" },
      { key: "message", title: "message 提示", path: "comps/message" },
      { key: "formate", title: "formate 格式化", path: "comps/formate" },
      { key: "utils", title: "utils 工具", path: "comps/utils" },
      { key: "accordion", title: "accordion 折叠", path: "comps/accordion" },
      { key: "drawer", title: "drawer 抽屉", path: "comps/drawer" },
      { key: "dropdown", title: "dropdown 下拉", path: "comps/dropdown" },
      { key: "footer", title: "footer 页脚", path: "comps/footer" },
      { key: "frame-manager", title: "frame-manager 框架", path: "comps/frame-manager" },
      { key: "header", title: "header 页头", path: "comps/header" },
      { key: "main", title: "main 主内容", path: "comps/main" },
      { key: "menus", title: "menus 菜单", path: "comps/menus" },
      { key: "module", title: "module 步骤", path: "comps/module" },
      { key: "open-folder", title: "open-folder 目录", path: "comps/open-folder" },
      { key: "table", title: "table 表格", path: "comps/table" },
      { key: "field", title: "field 表单字段", path: "comps/field" },
      { key: "statistic", title: "statistic 统计", path: "comps/statistic" },
    ],
  },
  {
    key: "template",
    title: "Template 页面",
    items: [
      { key: "app", title: "app 应用壳", path: "template/app" },
      { key: "material", title: "material 素材", path: "template/material" },
      { key: "project", title: "project 项目", path: "template/project" },
      { key: "workspace", title: "workspace 工作区", path: "template/workspace" },
      { key: "setting", title: "setting 设置", path: "template/setting" },
      { key: "docs", title: "docs 文档页", path: "template/docs" },
      { key: "chat", title: "chat 聊天页", path: "template/chat" },
      { key: "list", title: "list 列表页", path: "template/list" },
      { key: "form", title: "form 表单页", path: "template/form" },
      { key: "dashboard", title: "dashboard 工作台", path: "template/dashboard" },
      { key: "result", title: "result 结果页", path: "template/result" },
      { key: "exception", title: "exception 异常页", path: "template/exception" },
      { key: "detail", title: "detail 详情页", path: "template/detail" },
    ],
  },
];

/** 旧演示地址 -> 文档路径 */
const ALIASES: Record<string, string> = {
  material: "template/material",
  project: "template/project",
  workspace: "template/workspace",
  setting: "template/setting",
  docs: "guide/index",
};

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
const navHtml = (active: string): string => {
  const group = DOC_GROUPS.find((item) =>
    item.items.some((doc) => doc.path === active)
  ) ?? DOC_GROUPS[0];

  return `
    <div class="doc-aside-group">
      <p class="doc-aside-group-title">${group.title}</p>
      <ul class="doc-aside-list">
        ${group.items.map((item) => `
          <li>
            <a class="doc-aside-link ${item.path === active ? "is-active" : ""}"
               href="/${item.path}"
               ${item.path === active ? 'aria-current="page"' : ""}>${item.title}</a>
          </li>`).join("")}
      </ul>
    </div>`;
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
                       class="${activeGroup ? "is-active" : ""}">${group.key}</a>`;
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

/** 全屏浮层类组件的根类名，预览时放进固定高度的展示框。 */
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

/** 为正文中的 html 代码块插入「预览」按钮和默认隐藏的预览容器。 */
const attachPreviews = (root: HTMLElement): void => {
  for (const code of root.querySelectorAll<HTMLElement>("pre > code.language-html")) {
    const pre = code.parentElement;
    if (!pre) continue;

    const preview = document.createElement("div");
    preview.className = "doc-preview";
    preview.hidden = true;
    preview.innerHTML = code.textContent ?? "";

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "vg-btn btn-size-sm";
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

const docPaths = new Set(DOC_GROUPS.flatMap((group) =>
  group.items.map((item) => item.path)
));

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

const DEMO_VIDEO = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

/** 为示例中的本地占位图片/视频填充可访问的演示资源。 */
const fillDemoMedia = (root: HTMLElement): void => {
  root.querySelectorAll<HTMLImageElement>("img").forEach((img, index) => {
    const src = img.getAttribute("src") || "";
    if (!src || (src.startsWith("/") && !src.startsWith("//"))) {
      img.src = `https://picsum.photos/seed/funxdata-${index + 1}/800/600`;
    }
  });

  root.querySelectorAll<HTMLVideoElement>("video").forEach((video) => {
    const source = video.querySelector("source");
    const src = source?.getAttribute("src") || "";
    if (source && (!src || src.startsWith("/"))) {
      source.src = DEMO_VIDEO;
      video.load();
    }
    const poster = video.getAttribute("poster") || "";
    if (!poster || poster.startsWith("/")) {
      video.poster = "https://picsum.photos/seed/funxdata-video/800/450";
    }
  });
};

/** 绑定预览内的基础交互，让文档示例可以点击操作。 */
const bindPreview = (root: HTMLElement): void => {
  // 示例链接不触发文档站路由
  root.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
    link.addEventListener("click", (event) => event.preventDefault());
  });

  // 手风琴：初始按 select 展开，点击标题切换
  root.querySelectorAll<HTMLElement>(".vg-accordion-li").forEach((item) => {
    const content = item.querySelector<HTMLElement>(".vg-accordion-content");
    if (content) content.hidden = !item.classList.contains("select");
  });
  root.querySelectorAll<HTMLElement>(".vg-accordion-title").forEach((title) => {
    title.addEventListener("click", () => {
      const item = title.closest<HTMLElement>(".vg-accordion-li");
      if (!item) return;
      const open = item.classList.toggle("select");
      title.setAttribute("aria-expanded", open ? "true" : "false");
      const content = item.querySelector<HTMLElement>(".vg-accordion-content");
      if (content) content.hidden = !open;
    });
  });

  // 下拉菜单 / 自定义 select
  root.querySelectorAll<HTMLElement>(".vg-dropdown-title").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const dropdown = trigger.closest<HTMLElement>(".vg-dropdown");
      const content = dropdown?.querySelector<HTMLElement>(".vg-dropdown-content");
      if (!content) return;
      const open = content.classList.toggle("hide") === false;
      trigger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  // 旧项目表格/表单使用的 vg-dropdowns 结构
  root.querySelectorAll<HTMLElement>(".vg-dropdowns-title").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const content = trigger
        .closest<HTMLElement>(".vg-dropdowns-modules, .vg-dropdowns")
        ?.querySelector<HTMLElement>(".vg-dropdowns-content");
      if (content) content.classList.toggle("hide");
    });
  });

  // 标签页
  root.querySelectorAll<HTMLElement>(".vg-tabs a, .vg-tabs button").forEach((tab) => {
    tab.addEventListener("click", () => {
      const parent = tab.closest<HTMLElement>(".vg-tabs");
      if (!parent) return;
      parent.querySelectorAll(".select").forEach((el) => el.classList.remove("select"));
      tab.classList.add("select");
    });
  });

  // 菜单
  root.querySelectorAll<HTMLElement>(".vg-menus-li").forEach((item) => {
    item.addEventListener("click", () => {
      const parent = item.closest<HTMLElement>(".vg-menus");
      if (!parent) return;
      parent.querySelectorAll(".select").forEach((el) => el.classList.remove("select"));
      item.classList.add("select");
    });
  });

  // 抽屉关闭
  root.querySelectorAll<HTMLElement>("[data-drawer-close]").forEach((button) => {
    button.addEventListener("click", () => {
      const layer = button.closest<HTMLElement>(".vg-drawers-container");
      if (layer) layer.hidden = true;
    });
  });

  // 对话框关闭
  root.querySelectorAll<HTMLElement>(".vg-dialog-box").forEach((box) => {
    box.querySelectorAll<HTMLElement>(".vg-dialog-header .vg-icon, .vg-dialog-footer .vg-btn")
      .forEach((button) => {
        button.addEventListener("click", () => {
          box.hidden = true;
        });
      });
  });

  // 图片预览：关闭与缩放
  root.querySelectorAll<HTMLElement>(".vg-image-preview").forEach((layer) => {
    layer.querySelectorAll<HTMLElement>("[data-image-action]").forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.imageAction;
        if (action === "close") {
          layer.hidden = true;
          const preview = layer.closest<HTMLElement>(".doc-preview");
          preview?.classList.remove("doc-preview-stage");
          return;
        }
        const img = layer.querySelector<HTMLImageElement>(".vg-image-preview-img img");
        if (!img) return;
        const current = Number(img.dataset.zoom || "1");
        if (action === "zoom-in" || action === "zoom-out") {
          const next = action === "zoom-in"
            ? Math.min(current + 0.2, 3)
            : Math.max(current - 0.2, 0.4);
          img.dataset.zoom = String(next);
          img.style.transform = `scale(${next})`;
        }
      });
    });
  });

  // 提示条点击关闭
  root.querySelectorAll<HTMLElement>(".vg-message").forEach((message) => {
    message.style.cursor = "pointer";
    message.addEventListener("click", () => message.remove());
  });

  // 评分
  root.querySelectorAll<HTMLElement>(".vg-rate").forEach((rate) => {
    const items = Array.from(rate.querySelectorAll<HTMLElement>(".vg-rate-item"));
    const update = (value: number) => {
      rate.setAttribute("aria-valuenow", String(value));
      items.forEach((item, index) => {
        const active = index < value;
        item.classList.toggle("select", active);
        item.style.color = active ? "#f7ba2a" : "";
      });
      const text = rate.querySelector<HTMLElement>(".vg-rate-text");
      if (text) text.textContent = `${value} 分`;
    };
    items.forEach((item) => {
      item.addEventListener("click", () => update(Number(item.dataset.value || "0")));
    });
    update(Number(rate.getAttribute("aria-valuenow") || "0"));
  });

  // 分页按钮
  root.querySelectorAll<HTMLElement>(".vg-paginations-btn").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.hasAttribute("disabled")) return;
      const input = button.closest(".vg-paginations")?.querySelector<HTMLInputElement>("input");
      if (!input) return;
      const step = button.querySelector(".icon-left") ? -1 : 1;
      input.value = String(Math.max(1, Number(input.value || "1") + step));
    });
  });

  // 预览页头遮罩
  root.querySelectorAll<HTMLElement>(".vg-headers-preview-overlay").forEach((overlay) => {
    overlay.addEventListener("click", () => {
      const container = overlay.closest<HTMLElement>(".vg-headers-preview-container");
      if (container) container.classList.remove("select");
    });
  });
};

/** 渲染 data-tpl 占位，并启用媒体填充与交互。 */
const hydrate = async (root: HTMLElement): Promise<void> => {
  for (const preview of root.querySelectorAll<HTMLElement>(".doc-preview")) {
    if (TplToHtml) {
      const placeholders = Array.from(preview.querySelectorAll<HTMLElement>("[data-tpl]"));
      for (const placeholder of placeholders) {
        const name = placeholder.dataset.tpl;
        if (!name) continue;
        try {
          const data = JSON.parse(placeholder.dataset.data || "{}");
          placeholder.outerHTML = await TplToHtml.renderAsync(name, data);
        } catch (error) {
          console.warn("[docs] template render failed", name, error);
          placeholder.textContent = `模板渲染失败：${name}`;
        }
      }
    }

    fillDemoMedia(preview);
    bindPreview(preview);
  }
};

let loadToken = 0;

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
    attachPreviews(body);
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
