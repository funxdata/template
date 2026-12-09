import type { Tpl } from "@funxdata/pages/tplstype";

/**
 * 示例渲染与交互绑定：文档站内联预览和 `/<module>` 模块预览页共用。
 *
 * 模板输出的 HTML 本身不带行为，这里补齐演示所需的点击/展开，
 * 让「组合、拼装」后的模块在浏览器里可以真正点一遍。
 */

const DEMO_VIDEO =
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

/** 为示例中的本地占位图片/视频填充可访问的演示资源。 */
export const fillDemoMedia = (root: HTMLElement): void => {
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

/**
 * 渲染示例里的 `[data-tpl]` 占位。
 *
 * 占位格式：`<div data-tpl="tpl_xxx" data-data='{"...":"..."}'></div>`，
 * 命中后替换为模板渲染结果，用于在示例中直接组合真实组件。
 */
export const renderTemplates = async (root: HTMLElement, tpl?: Tpl): Promise<void> => {
  if (!tpl) return;

  const placeholders = Array.from(root.querySelectorAll<HTMLElement>("[data-tpl]"));
  for (const placeholder of placeholders) {
    const name = placeholder.dataset.tpl;
    if (!name) continue;
    try {
      const data = JSON.parse(placeholder.dataset.data || "{}");
      placeholder.outerHTML = await tpl.renderAsync(name, data);
    } catch (error) {
      console.warn("[preview] template render failed", name, error);
      placeholder.textContent = `模板渲染失败：${name}`;
    }
  }
};

/** 绑定预览内的基础交互，让文档示例可以点击操作。 */
export const bindPreview = (
  root: HTMLElement,
  options: { allowLinks?: boolean } = {},
): void => {
  // 内联示例里的链接不触发文档站路由；预览页允许整页模板跳转到其他模块
  if (!options.allowLinks) {
    root.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
      link.addEventListener("click", (event) => event.preventDefault());
    });
  }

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

  // 聊天操作反馈
  root.querySelectorAll<HTMLElement>("[data-chat-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.chatAction;
      if (action === "like" || action === "dislike") {
        button.classList.toggle("select");
        button.style.color = button.classList.contains("select")
          ? (action === "like" ? "#00a86b" : "#e40014")
          : "";
      }
      if (action === "copy") {
        const message = button.closest(".tpl-chat-message");
        if (message && navigator.clipboard) {
          void navigator.clipboard.writeText(message.textContent || "");
        }
      }
      if (action === "branch-prev" || action === "branch-next") {
        const picker = button.closest(".tpl-chat-branch-picker");
        const label = picker?.querySelector("span");
        if (label) {
          const parts = (label.textContent || "").split("/").map((s) => Number(s.trim()));
          const index = parts[0] || 1;
          const count = parts[1] || 1;
          const next = action === "branch-prev"
            ? Math.max(1, index - 1)
            : Math.min(count, index + 1);
          label.textContent = `${next} / ${count}`;
        }
      }
      if (action === "send" || action === "stop") {
        button.textContent = action === "send" ? "停止" : "发送";
        button.dataset.chatAction = action === "send" ? "stop" : "send";
      }
    });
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
