/**
 * 文档站索引：分类、文档项，以及「模块名 -> 文档」的预览映射。
 *
 * 文档路径形如 `comps/chat-thread`，模块名取路径最后一段（`chat-thread`），
 * 预览页地址因此是 `/<模块名>`，不带 guide / ele / comps / template 前缀。
 */

export type DocItem = {
  key: string;
  title: string;
  /** 相对 docs/ 的路径，不含 .md */
  path: string;
  /** 侧栏子分类，如 layout / chat */
  group?: string;
};

export type DocGroup = {
  key: string;
  title: string;
  items: DocItem[];
};

export const DOC_GROUPS: DocGroup[] = [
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
      // Layout
      { key: "page", title: "page 页面骨架", path: "comps/page", group: "layout" },
      { key: "header", title: "header 页头", path: "comps/header", group: "layout" },
      { key: "footer", title: "footer 页脚", path: "comps/footer", group: "layout" },
      { key: "main", title: "main 主内容", path: "comps/main", group: "layout" },
      { key: "layout", title: "layout 布局", path: "comps/layout", group: "layout" },
      { key: "frame-manager", title: "frame-manager 框架", path: "comps/frame-manager", group: "layout" },
      { key: "module", title: "module 步骤", path: "comps/module", group: "layout" },
      // Navigation
      { key: "nav", title: "nav 导航", path: "comps/nav", group: "navigation" },
      { key: "menus", title: "menus 菜单", path: "comps/menus", group: "navigation" },
      { key: "pagination", title: "pagination 分页", path: "comps/pagination", group: "navigation" },
      { key: "open-folder", title: "open-folder 目录", path: "comps/open-folder", group: "navigation" },
      // Data display
      { key: "card", title: "card 卡片", path: "comps/card", group: "data-display" },
      { key: "material-card", title: "material-card 素材卡片", path: "comps/material-card", group: "data-display" },
      { key: "workspace-design-card", title: "workspace-design-card 设计文件卡", path: "comps/workspace-design-card", group: "data-display" },
      { key: "plugin-card", title: "plugin-card 插件卡片", path: "comps/plugin-card", group: "data-display" },
      { key: "table", title: "table 表格", path: "comps/table", group: "data-display" },
      { key: "statistic", title: "statistic 统计", path: "comps/statistic", group: "data-display" },
      { key: "accordion", title: "accordion 折叠", path: "comps/accordion", group: "data-display" },
      // Forms
      { key: "form", title: "form 表单", path: "comps/form", group: "forms" },
      { key: "field", title: "field 表单字段", path: "comps/field", group: "forms" },
      { key: "dropdown", title: "dropdown 下拉", path: "comps/dropdown", group: "forms" },
      { key: "select", title: "select 选择", path: "comps/select", group: "forms" },
      { key: "markdown-editor", title: "markdown-editor Markdown 编辑", path: "comps/markdown-editor", group: "forms" },
      // Feedback
      { key: "dialog", title: "dialog 对话框", path: "comps/dialog", group: "feedback" },
      { key: "drawer", title: "drawer 抽屉", path: "comps/drawer", group: "feedback" },
      { key: "message", title: "message 提示", path: "comps/message", group: "feedback" },
      // Chat
      { key: "chat", title: "chat 聊天", path: "comps/chat", group: "chat" },
      { key: "chat-thread", title: "chat-thread 线程", path: "comps/chat-thread", group: "chat" },
      { key: "chat-thread-header", title: "chat-thread-header 线程头部", path: "comps/chat-thread-header", group: "chat" },
      { key: "chat-thread-list", title: "chat-thread-list 会话列表", path: "comps/chat-thread-list", group: "chat" },
      { key: "chat-thread-list-item", title: "chat-thread-list-item 会话项", path: "comps/chat-thread-list-item", group: "chat" },
      { key: "chat-welcome", title: "chat-welcome 欢迎页", path: "comps/chat-welcome", group: "chat" },
      { key: "chat-message", title: "chat-message 消息", path: "comps/chat-message", group: "chat" },
      { key: "chat-message-part", title: "chat-message-part 消息片段", path: "comps/chat-message-part", group: "chat" },
      { key: "chat-image", title: "chat-image 图片", path: "comps/chat-image", group: "chat" },
      { key: "chat-video", title: "chat-video 视频", path: "comps/chat-video", group: "chat" },
      { key: "chat-confirm", title: "chat-confirm 对话内确认", path: "comps/chat-confirm", group: "chat" },
      { key: "chat-action-bar", title: "chat-action-bar 操作栏", path: "comps/chat-action-bar", group: "chat" },
      { key: "chat-branch-picker", title: "chat-branch-picker 分支", path: "comps/chat-branch-picker", group: "chat" },
      { key: "chat-attachment", title: "chat-attachment 附件", path: "comps/chat-attachment", group: "chat" },
      { key: "chat-edit-composer", title: "chat-edit-composer 编辑消息", path: "comps/chat-edit-composer", group: "chat" },
      { key: "chat-error", title: "chat-error 错误", path: "comps/chat-error", group: "chat" },
      { key: "chat-loading", title: "chat-loading 加载", path: "comps/chat-loading", group: "chat" },
      { key: "chat-reasoning", title: "chat-reasoning 推理", path: "comps/chat-reasoning", group: "chat" },
      { key: "chat-tool-call", title: "chat-tool-call 工具调用", path: "comps/chat-tool-call", group: "chat" },
      { key: "chat-sources", title: "chat-sources 引用来源", path: "comps/chat-sources", group: "chat" },
      { key: "chat-composer", title: "chat-composer 输入区", path: "comps/chat-composer", group: "chat" },
      { key: "chat-model-selector", title: "chat-model-selector 模型", path: "comps/chat-model-selector", group: "chat" },
      { key: "chat-suggestions", title: "chat-suggestions 建议", path: "comps/chat-suggestions", group: "chat" },
      { key: "chat-input", title: "chat-input 输入", path: "comps/chat-input", group: "chat" },
      { key: "chat-tools", title: "chat-tools 工具索引", path: "comps/chat-tools", group: "chat" },
      // Utils
      { key: "formate", title: "formate 格式化", path: "comps/formate", group: "utils" },
      { key: "utils", title: "utils 工具", path: "comps/utils", group: "utils" },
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
      { key: "skills", title: "skills 技能列表", path: "template/skills" },
      { key: "taskflows", title: "taskflows 任务流编辑", path: "template/taskflows" },
    ],
  },
];

/** 文档所属分类 key（guide / ele / comps / template）。 */
export const docCategory = (docPath: string): string => docPath.split("/")[0] ?? "";

/** 所有可路由的文档路径。 */
export const docPaths = new Set(
  DOC_GROUPS.flatMap((group) => group.items.map((item) => item.path)),
);

/** 文档对应的模块名：取路径最后一段，例如 `comps/chat-thread` -> `chat-thread`。 */
export const moduleName = (docPath: string): string => docPath.split("/").pop() ?? "";

/** 预览模块：只有 `template/*` 的整页模板需要独立预览页。 */
export type PreviewModule = {
  name: string;
  title: string;
  docPath: string;
};

/**
 * 模块名 -> 预览模块。
 *
 * `ele` / `comps` 的示例在文档页内就地展开即可（它们本身就是页面的一部分），
 * 只有 `template/*` 的整页模板需要独立页面预览，因此这里只收录 template 分类。
 * 注意 `comps/chat` 与 `template/chat` 同名时，`/chat` 指向整页模板。
 */
export const PREVIEW_MODULES: Record<string, PreviewModule> = {};

for (const group of DOC_GROUPS) {
  if (group.key !== "template") continue;
  for (const item of group.items) {
    const name = moduleName(item.path);
    if (!name) continue;
    PREVIEW_MODULES[name] = { name, title: item.title, docPath: item.path };
  }
}
