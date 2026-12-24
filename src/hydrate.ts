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
    // 外网图片不可用时用透明占位，避免卡片出现破图图标
    img.addEventListener("error", () => {
      img.src =
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3C/svg%3E";
    }, { once: true });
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

/** 生成一个聊天操作按钮（动态追加的消息用）。 */
const chatButton = (action: string, label: string, icon: string): HTMLButtonElement => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "vg-btn btn-icons btn-size-sm";
  button.dataset.chatAction = action;
  button.setAttribute("aria-label", label);
  const iconEl = document.createElement("i");
  iconEl.className = `vg-icon ${icon}`;
  iconEl.setAttribute("aria-hidden", "true");
  button.append(iconEl);
  return button;
};

/**
 * 聊天模板交互。
 *
 * 统一走事件委托，动态追加的消息、附件也能直接响应。交互只做演示：
 * 发送后模拟一条助手回复，业务侧接入时替换 `send()` 里的定时器即可。
 */
const bindChat = (root: HTMLElement): void => {
  const composer = root.querySelector<HTMLElement>("[data-chat-composer]");
  const input = composer?.querySelector<HTMLTextAreaElement>("[data-chat-input]");
  const messages = root.querySelector<HTMLElement>("[data-chat-messages]");
  const threadItems = root.querySelector<HTMLElement>("[data-chat-thread-items]");
  const threadTitle = root.querySelector<HTMLElement>("[data-chat-thread-title]");
  // 只要这块区域里出现聊天钩子就绑定，操作栏、附件这类独立示例也能交互
  if (!root.querySelector("[data-chat-action], [data-chat-suggestion], [data-model], [data-thread-id]")) {
    return;
  }

  const scrollToEnd = () => {
    if (messages) messages.scrollTop = messages.scrollHeight;
  };

  const autoGrow = () => {
    if (!input) return;
    const max = Number(input.dataset.chatMaxHeight || 220) || 220;
    // 全局样式把 .vg-textarea-value 设成 flex:1，会按 flex 分配高度、忽略显式 height；
    // 这里改成 0 0 auto，让 textarea 的高度由内容决定，同时用内联 max-height 覆盖 10rem 上限。
    input.style.flex = "0 0 auto";
    input.style.maxHeight = `${max}px`;
    input.style.height = "auto";
    input.style.height = `${Math.min(input.scrollHeight, max)}px`;
    input.style.overflowY = input.scrollHeight > max ? "auto" : "hidden";
  };

  const sendButton = (): HTMLButtonElement | null =>
    composer?.querySelector<HTMLButtonElement>(
      '[data-chat-action="send"], [data-chat-action="stop"]',
    ) ?? null;

  const setSendState = () => {
    const button = sendButton();
    if (!button || !input) return;
    const idle = button.dataset.chatAction === "send";
    const disabled = idle && !input.value.trim();
    button.disabled = disabled;
    button.setAttribute("aria-disabled", String(disabled));
  };

  const setStreaming = (streaming: boolean) => {
    const button = sendButton();
    if (!button) return;
    button.dataset.chatAction = streaming ? "stop" : "send";
    button.textContent = streaming ? "停止" : "发送";
    button.setAttribute("aria-label", streaming ? "停止生成" : "发送消息");
    if (streaming) button.disabled = false;
    else setSendState();
  };

  const headNode = (role: "user" | "assistant"): HTMLElement => {
    const head = document.createElement("div");
    head.className = "flex items-center gap-2";
    const avatar = document.createElement("span");
    avatar.className = "vg-avatar avatar-size-sm";
    const bg = document.createElement("span");
    bg.className = "vg-avatar-bg";
    bg.textContent = role === "user" ? "U" : "AI";
    avatar.append(bg);
    const name = document.createElement("span");
    name.className = "text-sm font-medium";
    name.textContent = role === "user" ? "你" : "助手";
    head.append(avatar, name);
    return head;
  };

  const appendMessage = (role: "user" | "assistant", text: string): void => {
    if (!messages) return;
    messages.querySelector(".tpl-chat-welcome")?.remove();

    const row = document.createElement("div");
    row.className = role === "user" ? "flex justify-end" : "flex justify-start";

    const article = document.createElement("article");
    article.className = "tpl-chat-message flex flex-col gap-2";
    article.dataset.role = role;

    const bubble = document.createElement("div");
    bubble.className = role === "user"
      ? "tpl-chat-bubble p-3 rounded-xl bg-gray-50"
      : "tpl-chat-bubble p-3 rounded-xl bg-background border";
    bubble.dataset.chatBubble = "1";
    const paragraph = document.createElement("p");
    paragraph.className = "text-sm";
    paragraph.textContent = text;
    bubble.append(paragraph);

    article.append(headNode(role), bubble);

    if (role === "assistant") {
      const bar = document.createElement("div");
      bar.className = "tpl-chat-action-bar flex items-center gap-2";
      const like = chatButton("like", "有帮助", "icon-thumb-up");
      const dislike = chatButton("dislike", "没帮助", "icon-thumb-down");
      like.setAttribute("aria-pressed", "false");
      dislike.setAttribute("aria-pressed", "false");
      bar.append(
        chatButton("copy", "复制", "icon-copy"),
        chatButton("regenerate", "重新生成", "icon-anew"),
        like,
        dislike,
        chatButton("more", "更多", "icon-dots"),
      );
      article.append(bar);
    }

    row.append(article);
    messages.append(row);
    scrollToEnd();
  };

  const appendLoading = (): HTMLElement | null => {
    if (!messages) return null;
    const node = document.createElement("div");
    node.className = "tpl-chat-loading flex items-center gap-2 p-2 text-sm text-muted-foreground";
    node.dataset.chatLoading = "1";
    const icon = document.createElement("i");
    icon.className = "vg-icon icon-tip icon-spin";
    icon.setAttribute("aria-hidden", "true");
    const text = document.createElement("span");
    text.textContent = "正在思考…";
    node.append(icon, text);
    messages.append(node);
    scrollToEnd();
    return node;
  };

  const removeLoading = () => {
    messages?.querySelectorAll("[data-chat-loading]").forEach((node) => node.remove());
  };

  const send = () => {
    if (!input) return;
    const text = input.value.trim();
    if (!text) return;
    appendMessage("user", text);
    input.value = "";
    autoGrow();
    setStreaming(true);
    // 发送后保留焦点，方便连续输入
    input.focus();
    const loading = appendLoading();
    globalThis.setTimeout(() => {
      loading?.remove();
      appendMessage("assistant", "（演示）消息已发送，接入业务时把这里换成流式返回即可。");
      setStreaming(false);
    }, 1200);
  };

  const activateThread = (item: HTMLElement, clearMessages = false) => {
    for (const node of threadItems?.querySelectorAll<HTMLElement>("[data-thread-id]") ?? []) {
      node.classList.remove("is-active");
      node.removeAttribute("aria-current");
    }
    item.classList.add("is-active");
    item.setAttribute("aria-current", "page");
    const label = item.querySelector<HTMLElement>(".text-sm") ?? item;
    if (threadTitle) threadTitle.textContent = (label.textContent || "").trim();
    if (!clearMessages || !messages) return;
    messages.innerHTML = `<div class="tpl-chat-welcome flex flex-col items-center justify-center gap-2 p-4 text-center">
      <i class="vg-icon icon-tip font-size-24" aria-hidden="true"></i>
      <p class="font-medium">开始新的对话</p>
      <p class="text-sm text-muted-foreground">输入消息开始，或从建议里选一个。</p>
    </div>`;
  };

  const createThread = () => {
    if (!threadItems) return;
    const item = document.createElement("button");
    item.type = "button";
    item.className = "tpl-chat-thread-item flex items-center justify-between p-2 rounded-lg text-left w-100%";
    item.dataset.threadId = `thread-${Date.now()}`;
    const title = document.createElement("span");
    title.className = "text-sm text-overflow";
    title.textContent = "新对话";
    const time = document.createElement("span");
    time.className = "font-size-12 text-muted-foreground";
    time.textContent = "刚刚";
    item.append(title, time);
    threadItems.prepend(item);
    activateThread(item, true);
  };

  const chooseModel = (item: HTMLElement) => {
    const dropdown = item.closest<HTMLElement>(".vg-dropdowns-modules");
    if (!dropdown) return;
    const label = dropdown.querySelector<HTMLElement>(".vg-dropdowns-title .vg-btn span") ??
      dropdown.querySelector<HTMLElement>(".vg-dropdowns-title .vg-btn");
    const name = item.querySelector("span")?.textContent?.trim() ?? "";
    if (label && name) label.textContent = name;
    dropdown.querySelector<HTMLElement>(".vg-dropdowns-content")?.classList.add("hide");
    dropdown.querySelector<HTMLElement>(".vg-dropdowns-title")
      ?.setAttribute("aria-expanded", "false");
  };

  const addAttachment = () => {
    if (!composer) return;
    let list = composer.querySelector<HTMLElement>("[data-chat-attachments]");
    if (!list) {
      list = document.createElement("div");
      list.className = "flex flex-wrap gap-2";
      list.dataset.chatAttachments = "1";
      composer.querySelector("textarea")?.before(list);
    }
    const node = document.createElement("div");
    node.className = "tpl-chat-attachment flex items-center gap-2 p-2 border rounded-lg";
    node.dataset.attachment = "1";
    const icon = document.createElement("i");
    icon.className = "vg-icon icon-file-info";
    icon.setAttribute("aria-hidden", "true");
    const name = document.createElement("span");
    name.className = "text-sm";
    name.textContent = `附件-${list.children.length + 1}.png`;
    node.append(icon, name, chatButton("remove-attachment", "移除附件", "icon-close"));
    list.append(node);
  };

  const toggleTool = (button: HTMLElement) => {
    const body = button.closest<HTMLElement>("[data-tool-call]")
      ?.querySelector<HTMLElement>("[data-tool-body]");
    if (!body) return;
    const open = body.hidden;
    body.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.classList.toggle("is-collapsed", !open);
  };

  const editMessage = (button: HTMLElement) => {
    const message = button.closest<HTMLElement>(".tpl-chat-message");
    if (!message || message.querySelector("[data-chat-edit-composer]")) return;
    const bubble = message.querySelector<HTMLElement>("[data-chat-bubble]");
    const value = bubble?.querySelector("p")?.textContent ?? bubble?.textContent ?? "";

    const editor = document.createElement("div");
    editor.className = "tpl-chat-edit-composer flex flex-col gap-2 p-2 border rounded-lg";
    editor.dataset.chatEditComposer = "1";
    editor.innerHTML = `<textarea class="vg-textarea-value" rows="3" aria-label="编辑消息" data-chat-edit-input></textarea>
      <div class="flex justify-end gap-2">
        <button class="vg-btn btn-size-sm" type="button" data-chat-action="cancel-edit">取消</button>
        <button class="vg-btn btn-type-brand btn-size-sm" type="button" data-chat-action="save-edit">保存</button>
      </div>`;

    const textarea = editor.querySelector<HTMLTextAreaElement>("textarea");
    if (textarea) {
      textarea.value = value;
      textarea.style.height = "auto";
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
    (bubble ?? message).after(editor);
    textarea?.focus();
  };

  const finishEdit = (button: HTMLElement, save: boolean) => {
    const editor = button.closest<HTMLElement>("[data-chat-edit-composer]");
    if (!editor) return;
    const bubble = editor.closest<HTMLElement>(".tpl-chat-message")
      ?.querySelector<HTMLElement>("[data-chat-bubble]");
    const value = editor.querySelector<HTMLTextAreaElement>("textarea")?.value ?? "";
    if (save && bubble) {
      const paragraph = bubble.querySelector("p");
      if (paragraph) paragraph.textContent = value;
      else bubble.textContent = value;
    }
    editor.remove();
  };

  const retry = (button: HTMLElement) => {
    const error = button.closest<HTMLElement>(".tpl-chat-error");
    const loading = appendLoading();
    if (!error) return;
    if (loading) error.replaceWith(loading);
    else error.remove();
    globalThis.setTimeout(() => loading?.remove(), 1200);
  };

  const copyMessage = (button: HTMLElement) => {
    const message = button.closest<HTMLElement>(".tpl-chat-message");
    const text = (message?.querySelector("[data-chat-bubble]")?.textContent ??
      message?.textContent ?? "").trim();
    const original = button.getAttribute("aria-label") || "复制";
    const done = () => {
      button.setAttribute("aria-label", "已复制");
      globalThis.setTimeout(() => button.setAttribute("aria-label", original), 1200);
    };
    if (navigator.clipboard?.writeText) void navigator.clipboard.writeText(text).then(done, done);
    else done();
  };

  const toggleReaction = (button: HTMLElement, like: boolean) => {
    const bar = button.closest<HTMLElement>(".tpl-chat-action-bar");
    const other = bar?.querySelector<HTMLElement>(
      `[data-chat-action="${like ? "dislike" : "like"}"]`,
    );
    const active = !button.classList.contains("is-active");
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.style.color = active ? (like ? "#00a86b" : "#e40014") : "";
    if (!active || !other) return;
    other.classList.remove("is-active");
    other.setAttribute("aria-pressed", "false");
    other.style.color = "";
  };

  const moveBranch = (button: HTMLElement, step: number) => {
    const label = button.closest<HTMLElement>(".tpl-chat-branch-picker")?.querySelector("span");
    if (!label) return;
    const [index = 1, count = 1] = (label.textContent || "")
      .split("/")
      .map((value) => Number(value.trim()));
    label.textContent = `${Math.min(Math.max(index + step, 1), count || 1)} / ${count || 1}`;
  };

  const toggleExpanded = (button: HTMLElement) => {
    const open = button.getAttribute("aria-expanded") !== "true";
    button.setAttribute("aria-expanded", String(open));
  };

  root.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (!target) return;

    const model = target.closest<HTMLElement>("[data-model]");
    if (model && root.contains(model)) {
      chooseModel(model);
      return;
    }

    const thread = target.closest<HTMLElement>("[data-thread-id]");
    if (thread && threadItems?.contains(thread)) {
      activateThread(thread);
      return;
    }

    const button = target.closest<HTMLElement>("[data-chat-action]");
    if (!button) return;

    switch (button.dataset.chatAction) {
      case "send":
        send();
        break;
      case "stop":
        removeLoading();
        setStreaming(false);
        input?.focus();
        break;
      case "suggestion":
        if (!input) break;
        input.value = button.dataset.chatSuggestion || "";
        autoGrow();
        setSendState();
        input.focus();
        break;
      case "like":
        toggleReaction(button, true);
        break;
      case "dislike":
        toggleReaction(button, false);
        break;
      case "copy":
        copyMessage(button);
        break;
      case "regenerate": {
        const loading = appendLoading();
        globalThis.setTimeout(() => loading?.remove(), 1200);
        break;
      }
      case "branch-prev":
        moveBranch(button, -1);
        break;
      case "branch-next":
        moveBranch(button, 1);
        break;
      case "more":
      case "thread-more":
      case "thread-settings":
        toggleExpanded(button);
        break;
      case "voice": {
        const active = button.getAttribute("aria-pressed") !== "true";
        button.setAttribute("aria-pressed", String(active));
        button.classList.toggle("is-active", active);
        break;
      }
      case "attach":
        addAttachment();
        break;
      case "remove-attachment":
        button.closest("[data-attachment]")?.remove();
        break;
      case "toggle-tool":
        toggleTool(button);
        break;
      case "confirm-approve":
      case "confirm-deny": {
        const card = button.closest<HTMLElement>("[data-chat-confirm]");
        if (!card) break;
        const approved = button.dataset.chatAction === "confirm-approve";
        card.dataset.status = approved ? "approved" : "denied";
        const actions = card.querySelector<HTMLElement>(".tpl-chat-confirm-actions");
        if (actions) {
          const status = document.createElement("span");
          status.className = "tpl-chat-confirm-status";
          status.dataset.chatConfirmStatus = "1";
          status.textContent = approved ? "已允许" : "已拒绝";
          actions.replaceChildren(status);
        }
        break;
      }
      case "edit":
        editMessage(button);
        break;
      case "save-edit":
        finishEdit(button, true);
        break;
      case "cancel-edit":
        finishEdit(button, false);
        break;
      case "retry":
        retry(button);
        break;
      case "new-thread":
        createThread();
        break;
      default:
        break;
    }
  });

  if (input) {
    input.addEventListener("input", () => {
      autoGrow();
      // 换行、粘贴后行高可能再变，下一帧再量一次
      globalThis.requestAnimationFrame(autoGrow);
      setSendState();
    });
    input.addEventListener("compositionend", autoGrow);
    input.addEventListener("keydown", (event) => {
      if (event.isComposing) return;
      // Esc 清空输入并复原高度
      if (event.key === "Escape") {
        event.preventDefault();
        input.value = "";
        autoGrow();
        setSendState();
        return;
      }
      if (event.key !== "Enter") return;
      // Ctrl / Cmd + Enter 始终发送；Enter 是否发送由 data-chat-enter 决定
      const metaSend = event.ctrlKey || event.metaKey;
      if (!metaSend && (event.shiftKey || input.dataset.chatEnter === "newline")) return;
      event.preventDefault();
      send();
    });
    autoGrow();
    setSendState();
  }

  const search = root.querySelector<HTMLInputElement>("[data-chat-search]");
  search?.addEventListener("input", () => {
    const keyword = search.value.trim().toLowerCase();
    for (const item of threadItems?.querySelectorAll<HTMLElement>("[data-thread-id]") ?? []) {
      item.hidden = Boolean(keyword) && !(item.textContent || "").toLowerCase().includes(keyword);
    }
  });
};

/** taskflows 画布演示：节点自动布局、连线绘制、节点选中与节点配置面板切换。 */
const bindTaskflows = (root: HTMLElement): void => {
  const NODE_WIDTH = 168;

  root.querySelectorAll<HTMLElement>("[data-taskflow-editor]").forEach((editor) => {
    const canvas = editor.querySelector<HTMLElement>("[data-taskflow-canvas]");
    if (!canvas) return;
    const nodes = Array.from(editor.querySelectorAll<HTMLElement>("[data-taskflow-node]"));
    const panels = Array.from(editor.querySelectorAll<HTMLElement>("[data-taskflow-panel-step]"));
    if (!nodes.length) return;

    // 紧凑布局：画布在上，节点配置面板在下、字段横向排成一排
    editor.style.display = "flex";
    editor.style.flexDirection = "column";
    editor.style.gap = "10px";
    editor.querySelectorAll<HTMLElement>(".tpl-taskflow-canvas-panel, .tpl-taskflow-panel")
      .forEach((section) => {
        section.style.padding = "10px";
        section.style.gap = "8px";
      });
    const page = editor.closest<HTMLElement>(".tpl-page");
    page?.querySelectorAll<HTMLElement>(".tpl-page-title").forEach((el) => {
      el.style.fontSize = "16px";
    });
    page?.querySelectorAll<HTMLElement>(".tpl-page-subtitle").forEach((el) => {
      el.style.fontSize = "12px";
    });

    // 演示布局：绝对定位节点；有 data-x / data-y 时按数据定位，否则按顺序横排
    canvas.style.position = "relative";
    canvas.style.overflow = "auto";
    const positions = new Map<string, { x: number; y: number }>();
    let maxX = 0;
    let maxY = 0;

    nodes.forEach((node, index) => {
      const key = node.dataset.taskflowNode || "";
      const rawX = node.dataset.x;
      const rawY = node.dataset.y;
      const x = rawX !== undefined && rawX !== "" && Number.isFinite(Number(rawX))
        ? Number(rawX)
        : 16 + index * (NODE_WIDTH + 32);
      const y = rawY !== undefined && rawY !== "" && Number.isFinite(Number(rawY))
        ? Number(rawY)
        : 64;
      positions.set(key, { x, y });

      node.style.position = "absolute";
      node.style.left = `${x}px`;
      node.style.top = `${y}px`;
      node.style.width = `${NODE_WIDTH}px`;
      node.style.display = "flex";
      node.style.flexDirection = "column";
      node.style.gap = "2px";
      node.style.padding = "8px";
      node.style.background = "#fff";
      node.style.border = "1px solid var(--border-color-200, #d1d9e0)";
      node.style.borderRadius = "8px";
      node.style.boxShadow = "0 1px 4px rgba(0, 0, 0, .06)";
      node.style.cursor = "pointer";
      node.style.zIndex = "1";

      node.querySelectorAll<HTMLElement>("p").forEach((p) => {
        p.style.margin = "0";
      });
      node.querySelectorAll<HTMLElement>(".font-size-12").forEach((el) => {
        el.style.fontSize = "11px";
      });
      const nodeName = node.querySelector<HTMLElement>('[data-role="node-name"]');
      if (nodeName) nodeName.style.fontSize = "12px";
      const nodeDesc = node.querySelector<HTMLElement>('[data-role="node-desc"]');
      if (nodeDesc) nodeDesc.style.fontSize = "11px";
      node.querySelectorAll<HTMLElement>('button[data-action="delete-taskflow-step"]')
        .forEach((button) => {
          button.style.height = "1.25rem";
          button.style.width = "1.25rem";
          button.style.padding = "0";
        });
      node.querySelectorAll<HTMLElement>(".tpl-taskflow-port").forEach((port) => {
        port.style.position = "absolute";
        port.style.top = "50%";
        port.style.width = "8px";
        port.style.height = "8px";
        port.style.borderRadius = "50%";
        port.style.background = "#fff";
        port.style.border = "2px solid var(--theme-brand, #00bd81)";
        port.style.transform = "translateY(-50%)";
        if (port.dataset.port === "in") port.style.left = "-5px";
        else port.style.right = "-5px";
      });

      maxX = Math.max(maxX, x + NODE_WIDTH);
      maxY = Math.max(maxY, y + node.offsetHeight);
    });
    canvas.style.minHeight = `${Math.max(200, maxY + 40)}px`;

    // 连线：读取模板输出的 edge 列表，缺省按节点顺序串联
    const svg = canvas.querySelector<SVGSVGElement>("[data-taskflow-edges]");
    if (svg) {
      svg.style.position = "absolute";
      svg.style.left = "0";
      svg.style.top = "0";
      svg.style.pointerEvents = "none";
      svg.style.zIndex = "0";
      svg.setAttribute("width", String(Math.max(maxX + 24, 200)));
      svg.setAttribute("height", String(Math.max(maxY + 24, 200)));

      let edges = Array.from(editor.querySelectorAll<HTMLElement>("[data-taskflow-edge]")).map((edge) => ({
        source: edge.dataset.source || "",
        target: edge.dataset.target || "",
      }));
      if (!edges.length) {
        const keys = nodes.map((node) => node.dataset.taskflowNode || "");
        edges = keys.slice(1).map((key, index) => ({ source: keys[index], target: key }));
      }

      for (const edge of edges) {
        const source = nodes.find((node) => node.dataset.taskflowNode === edge.source);
        const target = nodes.find((node) => node.dataset.taskflowNode === edge.target);
        const sourcePos = positions.get(edge.source);
        const targetPos = positions.get(edge.target);
        if (!source || !target || !sourcePos || !targetPos) continue;
        const x1 = sourcePos.x + source.offsetWidth;
        const y1 = sourcePos.y + source.offsetHeight / 2;
        const x2 = targetPos.x;
        const y2 = targetPos.y + target.offsetHeight / 2;
        const dx = Math.max(28, Math.abs(x2 - x1) / 2);
        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`);
        path.setAttribute("class", "tpl-taskflow-edge");
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "#00bd81");
        path.setAttribute("stroke-width", "1.5");
        svg.append(path);
      }
    }

    const select = (key: string) => {
      nodes.forEach((node) => {
        const active = node.dataset.taskflowNode === key;
        node.classList.toggle("select", active);
        node.style.borderColor = active
          ? "var(--theme-brand, #00bd81)"
          : "var(--border-color-200, #d1d9e0)";
        node.style.boxShadow = active
          ? "0 0 0 2px rgba(0, 189, 129, .18)"
          : "0 2px 8px rgba(0, 0, 0, .06)";
      });
      panels.forEach((panel) => {
        const active = panel.dataset.taskflowPanelStep === key;
        panel.hidden = !active;
        panel.style.display = active ? "flex" : "none";
      });
      canvas.dataset.taskflowSelected = key;
    };

    nodes.forEach((node) => {
      node.addEventListener("click", (event) => {
        if ((event.target as Element | null)?.closest?.("[data-action]")) return;
        select(node.dataset.taskflowNode || "");
      });
    });

    // 节点配置面板：紧凑尺寸，字段尽量横向排成一排
    panels.forEach((panel) => {
      const key = panel.dataset.taskflowPanelStep || "";
      const node = nodes.find((item) => item.dataset.taskflowNode === key);
      if (!node) return;
      panel.style.flexDirection = "column";
      panel.style.gap = "6px";
      panel.style.display = panel.hidden ? "none" : "flex";
      panel.querySelectorAll<HTMLElement>(".tpl-page-section-header").forEach((header) => {
        header.style.gap = "8px";
      });
      panel.querySelectorAll<HTMLElement>(".tpl-page-section-title").forEach((title) => {
        title.style.fontSize = "12px";
      });
      panel.querySelectorAll<HTMLElement>("[data-taskflow-step]").forEach((row) => {
        row.style.gap = "8px";
      });
      panel.querySelectorAll<HTMLElement>(".tpl-taskflow-fields").forEach((fields) => {
        fields.style.display = "flex";
        fields.style.flexWrap = "wrap";
        fields.style.alignItems = "flex-start";
        fields.style.gap = "12px";
        const isContent = fields.dataset.taskflowFields === "content";
        fields.querySelectorAll<HTMLElement>(":scope > *").forEach((field) => {
          const isUseAI = field.dataset.taskflowField === "useAI";
          field.style.flex = isContent ? "1 1 100%" : (isUseAI ? "0 0 auto" : "1 1 120px");
          field.style.minWidth = isContent ? "0" : (isUseAI ? "auto" : "110px");
          field.style.gap = "4px";
        });
      });
      panel.querySelectorAll<HTMLElement>(".tpl-input-label").forEach((label) => {
        label.style.fontSize = "12px";
      });
      panel.querySelectorAll<HTMLInputElement | HTMLSelectElement>(".tpl-input").forEach((control) => {
        control.style.height = "28px";
        control.style.fontSize = "12px";
        control.style.padding = "0 8px";
      });
      panel.querySelectorAll<HTMLInputElement>('input[type="checkbox"]').forEach((checkbox) => {
        checkbox.style.width = "14px";
        checkbox.style.height = "14px";
        checkbox.style.margin = "0";
      });
      panel.querySelectorAll<HTMLElement>('[data-markdown-editor]').forEach((editorEl) => {
        editorEl.style.gap = "4px";
      });
      panel.querySelectorAll<HTMLElement>(".tpl-tabs-item").forEach((tab) => {
        tab.style.fontSize = "12px";
        tab.style.padding = "3px 6px";
      });
      panel.querySelectorAll<HTMLTextAreaElement>("textarea").forEach((textarea) => {
        textarea.style.fontSize = "12px";
      });
      panel.querySelectorAll<HTMLElement>(".vg-textarea").forEach((area) => {
        area.style.padding = "4px";
      });

      const updateDesc = () => {
        const method = panel.querySelector<HTMLSelectElement>('[data-step-field="method"]')?.value || "";
        const useAI = panel.querySelector<HTMLInputElement>('[data-step-field="useAI"]')?.checked || false;
        const desc = node.querySelector<HTMLElement>('[data-role="node-desc"]');
        if (desc) {
          desc.textContent = [method, useAI ? "AI" : ""].filter(Boolean).join(" · ") || "—";
        }
      };
      panel.querySelectorAll<HTMLInputElement>('[data-step-field="plugin"]').forEach((input) => {
        input.addEventListener("input", () => {
          const name = node.querySelector<HTMLElement>('[data-role="node-name"]');
          if (name) name.textContent = input.value || "未选择插件";
        });
      });
      panel.querySelectorAll<HTMLSelectElement>('[data-step-field="method"]').forEach((selectEl) => {
        selectEl.addEventListener("change", updateDesc);
      });
      panel.querySelectorAll<HTMLInputElement>('[data-step-field="useAI"]').forEach((checkbox) => {
        checkbox.addEventListener("change", updateDesc);
      });
    });

    const initial = canvas.dataset.taskflowSelected || nodes[0].dataset.taskflowNode || "";
    select(initial);
  });
};

/** Markdown 编辑模块：编辑/预览切换，输入时用 marked 刷新预览。 */
const bindMarkdownEditor = (root: HTMLElement): void => {
  root.querySelectorAll<HTMLElement>("[data-markdown-editor]").forEach((editor) => {
    const input = editor.querySelector<HTMLTextAreaElement>("[data-md-input]");
    const preview = editor.querySelector<HTMLElement>("[data-md-preview]");
    const panes = Array.from(editor.querySelectorAll<HTMLElement>("[data-md-pane]"));
    if (!input || !preview) return;

    let dirty = false;

    const render = () => {
      const marked = (globalThis as Record<string, unknown>)["marked"] as
        | { parse?: (src: string) => string | Promise<string> }
        | undefined;
      if (!marked?.parse) {
        preview.textContent = input.value;
        return;
      }
      const source = input.value;
      const result = marked.parse(source);
      if (typeof result === "string") preview.innerHTML = result;
      else {
        void result.then((html) => {
          if (input.value === source) preview.innerHTML = html;
        });
      }
    };

    const show = (key: string) => {
      panes.forEach((pane) => {
        pane.hidden = pane.dataset.mdPane !== key;
      });
      if (key === "preview" && (dirty || !preview.innerHTML.trim())) render();
    };

    editor.querySelectorAll<HTMLElement>(".tpl-tabs-item").forEach((tab) => {
      tab.addEventListener("click", () => show(tab.dataset.tab || "edit"));
    });

    input.addEventListener("input", () => {
      dirty = true;
      const previewPane = panes.find((pane) => pane.dataset.mdPane === "preview");
      if (!previewPane || !previewPane.hidden) render();
    });

    const previewPane = panes.find((pane) => pane.dataset.mdPane === "preview");
    if (previewPane && !previewPane.hidden) render();
  });
};

/** 绑定预览内的基础交互，让文档示例可以点击操作。 */
export const bindPreview = (
  root: HTMLElement,
  options: { allowLinks?: boolean } = {},
): void => {
  // 内联示例里的链接不触发文档站路由；预览页允许整页模板跳转到其他模块
  if (!options.allowLinks) {
    root.querySelectorAll<HTMLAnchorElement>("a").forEach((link) => {
      // 新窗口链接（如引用来源）保持可用
      if (link.target === "_blank") return;
      link.addEventListener("click", (event) => event.preventDefault());
    });
  }

  // 手风琴：初始按 select 展开，点击标题切换
  root.querySelectorAll<HTMLElement>(".vg-accordion-li").forEach((item) => {
    const content = item.querySelector<HTMLElement>(".vg-accordion-content");
    if (content) content.hidden = !item.classList.contains("select");
  });
  root.querySelectorAll<HTMLElement>(".vg-accordion-title").forEach((title) => {
    title.addEventListener("click", (event) => {
      // 标题内的操作按钮（如最左侧删除按钮）不触发展开/收起
      if ((event.target as Element | null)?.closest?.("[data-action]")) return;
      const item = title.closest<HTMLElement>(".vg-accordion-li");
      if (!item) return;
      const open = item.classList.toggle("select");
      title.setAttribute("aria-expanded", open ? "true" : "false");
      const content = item.querySelector<HTMLElement>(".vg-accordion-content");
      if (content) content.hidden = !open;
    });
  });

  // Markdown 编辑模块：标签切换与预览渲染
  bindMarkdownEditor(root);

  // taskflows 画布：节点布局、连线、选中与右侧面板联动
  bindTaskflows(root);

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

  // 卡片 / 工具条上的「更多」菜单
  root.querySelectorAll<HTMLElement>('[data-action="menu"]').forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.stopPropagation();
      const content = trigger
        .closest<HTMLElement>(".vg-dropdowns")
        ?.querySelector<HTMLElement>(".vg-dropdowns-content");
      if (!content) return;
      root.querySelectorAll<HTMLElement>(".vg-dropdowns-content").forEach((other) => {
        if (other !== content) other.classList.add("hide");
      });
      content.classList.toggle("hide");
      trigger.setAttribute(
        "aria-expanded",
        content.classList.contains("hide") ? "false" : "true",
      );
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

  // 整页模板的 tpl-tabs（结构与 vg-tabs 不同）
  root.querySelectorAll<HTMLElement>(".tpl-tabs-item").forEach((tab) => {
    tab.addEventListener("click", () => {
      const parent = tab.closest<HTMLElement>(".tpl-tabs");
      if (!parent) return;
      parent.querySelectorAll<HTMLElement>(".tpl-tabs-item").forEach((item) => {
        item.classList.remove("is-active");
        item.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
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

  // 抽屉：原生 dialog 与旧容器两种结构
  const closeDrawer = (layer: HTMLElement) => {
    if (layer instanceof HTMLDialogElement) {
      if (typeof layer.close === "function") layer.close();
      else layer.removeAttribute("open");
      return;
    }
    layer.hidden = true;
  };

  const openDrawer = (dialog: HTMLDialogElement) => {
    const backdrop = dialog.dataset.drawerBackdrop;
    const scroll = dialog.dataset.drawerScroll === "true";
    if (scroll || backdrop === "false") {
      if (typeof dialog.show === "function") dialog.show();
      else dialog.setAttribute("open", "");
    } else if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  };

  root.querySelectorAll<HTMLElement>("dialog.vg-drawers").forEach((dialog) => {
    dialog.addEventListener("click", (event) => {
      if (event.target !== dialog) return;
      const backdrop = dialog.dataset.drawerBackdrop;
      if (backdrop === "static" || backdrop === "false") return;
      closeDrawer(dialog);
    });
    dialog.addEventListener("cancel", (event) => {
      if (dialog.dataset.drawerKeyboard === "false") event.preventDefault();
    });
  });

  root.querySelectorAll<HTMLElement>("[data-drawer-toggle], [data-drawer-target]").forEach(
    (trigger) => {
      if (trigger.matches("[data-drawer-close], .vg-drawers, dialog")) return;
      trigger.addEventListener("click", () => {
        const selector = trigger.dataset.drawerTarget ||
          (trigger.dataset.drawerToggle && trigger.dataset.drawerToggle !== "true"
            ? trigger.dataset.drawerToggle
            : "");
        if (!selector) return;
        const target = document.querySelector<HTMLElement>(selector);
        if (!target) return;
        if (target instanceof HTMLDialogElement) {
          if (target.open) closeDrawer(target);
          else openDrawer(target);
        } else if (target.classList.contains("vg-drawers-container")) {
          target.hidden = !target.hidden;
        }
      });
    },
  );

  root.querySelectorAll<HTMLElement>("[data-drawer-close]").forEach((button) => {
    button.addEventListener("click", () => {
      const dialog = button.closest<HTMLDialogElement>("dialog.vg-drawers");
      if (dialog) {
        closeDrawer(dialog);
        return;
      }
      const layer = button.closest<HTMLElement>(".vg-drawers-container");
      if (layer) closeDrawer(layer);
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

  // 聊天模板交互：发送/停止、线程、模型、建议、附件、工具折叠、编辑、重试
  bindChat(root);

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

  // 列表页搜索：按卡片名称过滤
  root.querySelectorAll<HTMLInputElement>(".tpl-search input").forEach((input) => {
    input.addEventListener("input", () => {
      const keyword = input.value.trim().toLowerCase();
      root.querySelectorAll<HTMLElement>(".tpl-card").forEach((card) => {
        const name = card.querySelector<HTMLElement>(".tpl-card-name")?.textContent ?? "";
        card.hidden = Boolean(keyword) && !name.toLowerCase().includes(keyword);
      });
    });
  });

  // 工具条 / 卡片按钮：给一个演示反馈（卡片「更多」菜单本身除外）
  root.querySelectorAll<HTMLElement>("[data-action]").forEach((button) => {
    const action = button.dataset.action;
    if (!action || action === "menu") return;
    button.addEventListener("click", () => {
      button.closest<HTMLElement>(".vg-dropdowns-content")?.classList.add("hide");
      const label = (button.textContent || "").trim() ||
        button.getAttribute("aria-label") || action;
      const message = document.createElement("div");
      message.className = "vg-message";
      message.textContent = `演示：${label}`;
      message.style.cursor = "pointer";
      message.addEventListener("click", () => message.remove());
      document.body.append(message);
      globalThis.setTimeout(() => message.remove(), 2000);
    });
  });

  // 分页输入框：限制在正整数
  root.querySelectorAll<HTMLInputElement>(".vg-paginations input").forEach((input) => {
    input.addEventListener("change", () => {
      input.value = String(Math.max(1, Math.floor(Number(input.value) || 1)));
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
