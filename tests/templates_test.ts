import { assert, assertThrows } from "@std/assert";
import type { Tpl } from "@funxdata/pages/tplstype";
import {
  registerTemplateSet,
  registerTemplates,
  templates,
} from "../comps/registry.ts";

// @funxdata/pages 0.0.24 的 tpls 入口未导出运行时类，测试时直接加载核心模块。
// 用拼接字符串避免 Deno 对 HTTPS specifier 做静态类型解析。
const coreModuleUrl = "https://jsr.io/@funxdata/pages/0.0.24/tpls/" + "core.ts";
const { Tpl: TplClass } = await import(coreModuleUrl) as {
  Tpl: new () => Tpl;
};

const tpl: Tpl = new TplClass();
// 只使用内存注册表：清空文件解析钩子，include 才会查 templatesSync / templatesAsync。
tpl.resolvePath = undefined;
tpl.readFile = undefined;
registerTemplates(tpl);

/** 所有模板共用的最小数据，具体模板按需覆盖。 */
const base: Record<string, unknown> = {
  title: "标题",
  subtitle: "副标题",
  description: "描述",
  message: "消息",
  text: "文本",
  name: "名称",
  label: "标签",
  content: "<p>内容</p>",
  value: "值",
  src: "",
  alt: "",
  href: "#",
  id: "id",
  key: "key",
  icon: "icon-tip",
  type: "text",
  variant: "info",
  size: "md",
  items: [],
  actions: [],
  toolbarActions: [],
  filters: [],
  sections: [],
  groups: [],
  tabs: [],
  threads: [],
  messages: [],
  fields: [],
  columns: [],
  rows: [],
  links: [],
  images: [],
  options: [],
  attachments: [],
  parts: [],
  suggestions: [],
  steps: [],
  nav: [],
  path: [],
  tracks: [],
  texts: [],
  stats: [],
  quickActions: [],
  activities: [],
  sources: [],
  branches: [],
  discardedReplies: 0,
  search: { id: "q" },
  empty: { title: "空" },
  slots: {},
  attrs: {},
  className: "",
  pageAttrs: {},
  bodyAttrs: {},
  toolbarAttrs: {},
  gridAttrs: {},
  gridClassName: "",
  actionsLayout: "dropdown",
  open: false,
  disabled: false,
  active: false,
  streaming: false,
  showThreadList: true,
  current: "",
  code: 0,
  status: "",
  max: 100,
  num: 1,
  amount: 1,
  total: 1,
};

const overrides: Record<string, Record<string, unknown>> = {
  // 整页模板
  app_tpl: {
    aside: { logo: "/logo.png", home: "#", brand: "brand", items: [], user: {} },
    page: "tpl_page_empty",
    pageData: { empty: { title: "空" } },
  },
  dashboard_tpl: { welcome: "欢迎", stats: [], quickActions: [], activities: [] },
  detail_tpl: { actions: [], items: [] },
  docs_tpl: { sections: [] },
  exception_tpl: { code: 404, actions: [] },
  form_tpl: { sections: [], submitText: "提交", cancelText: "取消" },
  list_tpl: { actions: [], columns: [], rows: [], tabs: [] },
  material_tpl: { items: [], tabs: [] },
  project_tpl: { items: [], addCard: { key: "add", title: "新建" } },
  result_tpl: { status: "success", actions: [] },
  setting_tpl: { items: [], groups: [], tabs: [] },
  workspace_tpl: { files: [], tabs: [], breadcrumbs: [], actions: [] },

  // 动态模板插槽：指向已注册的模板
  tpl_shell: {
    asideTpl: "tpl_page_empty",
    asideData: { empty: { title: "侧栏" } },
    mainTpl: "tpl_page_empty",
    mainData: { empty: { title: "主区" } },
    panelTpl: "tpl_page_empty",
    panelData: { empty: { title: "面板" } },
  },
  tpl_thread: {
    headerTpl: "tpl_page_empty",
    headerData: { empty: { title: "头部" } },
    messages: [],
    composer: { placeholder: "输入" },
  },

  // 卡片与表格
  tpl_media_card: {
    id: "1",
    name: "素材",
    actions: [{ key: "rename", title: "重命名" }],
    actionsLayout: "inline",
  },
  tpl_table: { columns: [], rows: [], showActions: false },
  tpl_table_set: { left: "", pagination: { total: 1, amount: 1, num: 1 } },
  tpl_table_setting: { actions: [] },

  // 表单
  tpl_field: { input: { type: "text", name: "n" } },
  tpl_field_input: { name: "n" },
  tpl_field_select: { name: "n", options: [] },
  tpl_field_textarea: { name: "n" },
  tpl_field_upload: { buttonText: "上传" },
  tpl_form_row: { button: { key: "save", title: "保存" } },
  tpl_form_section: { fields: [] },
  tpl_upload_row: { key: "k" },
  tpl_input: { name: "n" },

  // 布局与导航
  tpl_app_aside: { logo: "/logo.png", items: [], user: {} },
  tpl_breadcrumbs: { items: [{ title: "首页", href: "/" }] },
  tpl_header: { nav: [], actions: [] },
  tpl_header_preview: { logo: "", menu: "", menuOpen: false, name: "" },
  tpl_footer: { links: [], text: "" },
  tpl_frame_manager: { steps: [], actions: [] },
  tpl_module_steps: { steps: [], actions: [] },
  tpl_open_folder: { path: [], actions: [] },
  tpl_menus: { items: [] },
  tpl_tabs: { items: [{ key: "a", title: "A", active: true }] },
  tpl_vg_tabs: { items: [{ key: "a", title: "A", active: true }] },

  // 对话框与反馈
  tpl_dialog_alert: { title: "提示", message: "内容" },
  tpl_dialog_confirm: { title: "确认", message: "内容", danger: true },
  tpl_dialog_form: {
    title: "编辑",
    fields: [{ name: "name", label: "名称", value: "旧名称" }],
  },
  tpl_dialog_input: {
    title: "编辑",
    fields: [{ name: "name", label: "名称", value: "旧名称" }],
  },
  tpl_drawer: { body: "<p>内容</p>", footer: "", open: true, title: "抽屉" },
  tpl_drawer_form: { body: "<p>内容</p>", actions: [], title: "表单" },
  tpl_dropdown: { items: [], menuId: "menu", open: false, trigger: "更多" },

  // 元素
  tpl_accordion: { items: [], key: "acc" },
  tpl_avatar: { src: "/a.png", text: "A" },
  tpl_image_preview: { images: [], index: 0, src: "", pdf: false, sidebar: false },
  tpl_label: { text: "标签" },
  tpl_message: { text: "消息", type: "info" },
  tpl_model3d: { label: "模型" },
  tpl_progress: { value: 50, max: 100, label: "进度" },
  tpl_rate: { value: 3, max: 5, texts: [] },
  tpl_statistic: { value: 1, title: "统计" },
  tpl_tooltip: { content: "提示", id: "tip", position: "top", trigger: "hover" },
  tpl_video: { src: "", poster: "", label: "视频", tracks: [], controls: true },

  // chat
  chat_input: { placeholder: "输入消息", value: "" },
  tpl_chat_thread: {
    threads: [],
    messages: [],
    header: {},
    composer: {},
    welcome: {},
    slots: {},
  },
  tpl_chat_thread_header: { title: "线程", subtitle: "副标题", model: {} },
  tpl_chat_thread_list: { items: [] },
  tpl_chat_thread_list_item: { title: "会话", id: "t1", time: "2m" },
  tpl_chat_message: {
    role: "assistant",
    content: "内容",
    parts: [],
    attachments: [],
    actions: [],
    branches: [],
  },
  tpl_chat_message_part: { type: "text", text: "内容" },
  tpl_chat_composer: {
    placeholder: "输入消息",
    value: "",
    attachments: [],
    model: {},
  },
  tpl_chat_model_selector: { name: "模型", options: [] },
  tpl_chat_suggestions: { items: [] },
  tpl_chat_welcome: { title: "欢迎", description: "开始对话", suggestions: [] },
  tpl_chat_branch_picker: { count: 1, index: 0 },
  tpl_chat_reasoning: { title: "思考", content: "内容", open: false },
  tpl_chat_sources: { sources: [] },
  tpl_chat_tool_call: { name: "工具", args: "", result: "", status: "done" },
  tpl_chat_attachment: { kind: "file", name: "文件", size: "1KB" },
  tpl_chat_edit_composer: { value: "内容", discardedReplies: 0 },
  tpl_chat_error: { message: "失败" },
  tpl_chat_loading: { text: "生成中" },

  // 状态
  tpl_page_loading: { title: "加载中", description: "请稍候" },
  tpl_page_error: {
    title: "加载失败",
    description: "请重试",
    action: { key: "retry", title: "重试" },
  },
  tpl_alert: { variant: "error", title: "提示", message: "内容" },
};

const fixtureFor = (name: string): Record<string, unknown> => ({
  ...base,
  ...(overrides[name] ?? {}),
});

Deno.test("所有模板都能渲染", () => {
  for (const name of Object.keys(templates)) {
    const html = tpl.renderString(
      `<%~ include("${name}", it) %>`,
      fixtureFor(name),
    );
    assert(
      typeof html === "string" && html.trim().length > 0,
      `${name} 渲染为空`,
    );
  }
});

Deno.test("tpl_page 带 pagination 时能渲染分页", () => {
  const html = tpl.renderString(
    `<%~ include("tpl_page", it) %>`,
    {
      ...base,
      title: "页面",
      pagination: { total: 10, amount: 2, num: 1 },
      search: { id: "q" },
    },
  );
  assert(html.includes("tpl-page-toolbar"));
  assert(html.includes("pagination_total"));
});

Deno.test("tpl_page_header 带 actions 时能渲染按钮", () => {
  const html = tpl.renderString(
    `<%~ include("tpl_page_header", it) %>`,
    {
      title: "页面",
      actions: [{ key: "upload", title: "上传", variant: "brand" }],
    },
  );
  assert(html.includes('data-action="upload"'));
});

Deno.test("tpl_setting_list 空/非空都能渲染", () => {
  const empty = tpl.renderString(
    `<%~ include("tpl_setting_list", it) %>`,
    { items: [], empty: { title: "空" } },
  );
  assert(empty.includes("tpl-empty"));

  const filled = tpl.renderString(
    `<%~ include("tpl_setting_list", it) %>`,
    { items: [{ key: "name", title: "名称", value: "值" }] },
  );
  assert(filled.includes('data-key="name"'));
});

Deno.test("tpl_media_card 的 inline / dropdown 分支输出不同操作结构", () => {
  const actions = [
    { key: "rename", title: "重命名" },
    { key: "delete", title: "删除", variant: "error" },
  ];

  const inline = tpl.renderString(
    `<%~ include("tpl_media_card", it) %>`,
    { id: "1", name: "素材", actions, actionsLayout: "inline" },
  );
  assert(inline.includes("tpl-card-tools-inline"));
  assert(inline.includes("tpl-card-action"));
  assert(inline.includes('data-action="rename"'));

  const dropdown = tpl.renderString(
    `<%~ include("tpl_media_card", it) %>`,
    { id: "1", name: "素材", actions },
  );
  assert(dropdown.includes("vg-dropdowns"));
  assert(dropdown.includes('data-action="rename"'));
});

Deno.test("tpl_chat_thread 的 slots 默认继承外层 it", () => {
  tpl.loadTemplate(
    "test_slot",
    tpl.compile(`<span class="slot"><%= it.title %>|<%= it.threads.length %></span>`),
  );
  tpl.loadTemplate(
    "test_slot",
    tpl.compile(`<span class="slot"><%= it.title %>|<%= it.threads.length %></span>`),
    { async: true },
  );

  const html = tpl.renderString(
    `<%~ include("tpl_chat_thread", it) %>`,
    {
      title: "页面标题",
      threads: [{ id: "t1", title: "会话" }],
      messages: [],
      slots: {
        threadList: { tpl: "test_slot" },
        header: { tpl: "test_slot" },
        welcome: { tpl: "test_slot" },
        composer: { tpl: "test_slot" },
      },
    },
  );

  assert(html.includes("页面标题|1"));
});

Deno.test("tpl_chat_thread 的 message 插槽默认拿到单条消息", () => {
  tpl.loadTemplate(
    "test_message_slot",
    tpl.compile(`<span class="msg"><%= it.content %></span>`),
  );
  tpl.loadTemplate(
    "test_message_slot",
    tpl.compile(`<span class="msg"><%= it.content %></span>`),
    { async: true },
  );

  const html = tpl.renderString(
    `<%~ include("tpl_chat_thread", it) %>`,
    {
      messages: [{ role: "user", content: "第一条" }],
      slots: { message: { tpl: "test_message_slot" } },
    },
  );

  assert(html.includes("第一条"));
});

Deno.test("tpl_dialog_input 能渲染表单并依赖 tpl_dialog_form", () => {
  const html = tpl.renderString(
    `<%~ include("tpl_dialog_input", it) %>`,
    {
      title: "重命名",
      fields: [{ name: "name", label: "名称", value: "旧名称" }],
    },
  );
  assert(html.includes('data-dialog-action="confirm"'));
  assert(html.includes('name="name"'));
});

Deno.test("registerTemplateSet 只注册入口模板时自动补齐依赖", () => {
  const scoped = new TplClass();
  scoped.resolvePath = undefined;
  scoped.readFile = undefined;
  registerTemplateSet(scoped, ["tpl_page"]);

  const html = scoped.renderString(`<%~ include("tpl_page", it) %>`, {
    title: "页面",
    pagination: { total: 10, amount: 2, num: 1 },
    search: { id: "q" },
  });

  // tpl_page 依赖 tpl_page_header / tpl_page_toolbar / tpl_page_body，
  // toolbar 又依赖 tpl_search / tpl_action / tpl_pagination。
  assert(html.includes("tpl-page-header"));
  assert(html.includes("tpl-page-toolbar"));
  assert(html.includes("pagination_total"));
});

Deno.test("registerTemplateSet 对未定义模板抛出带名字的错误", () => {
  const scoped = new TplClass();
  assertThrows(
    () => registerTemplateSet(scoped, ["not_exists"]),
    Error,
    "模板未定义",
  );
});
