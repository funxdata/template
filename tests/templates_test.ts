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
  skills_tpl: {
    items: [
      {
        key: "no-inline-style",
        name: "规范：模板只输出 class",
        summary: "不写颜色值或内联样式",
        content: "# 规范\n\n- 只输出 class",
        open: true,
      },
    ],
  },
  taskflows_tpl: {
    title: "新客欢迎流程",
    pluginOptions: ["用户注册", "发送欢迎邮件", "数据库查询"],
    methodOptions: ["Webhook", "消息推送", "SQL 查询"],
    steps: [
      {
        key: "trigger-signup",
        plugin: "用户注册",
        method: "Webhook",
        useAI: false,
        position: { x: 16, y: 72 },
        params: "# 输入输出参数\n\n- 输入：user.signup",
      },
      {
        key: "send-welcome",
        plugin: "发送欢迎邮件",
        method: "消息推送",
        useAI: true,
        position: { x: 216, y: 72 },
        params: "输入：email\n\n输出：message_id",
      },
    ],
    edges: [{ source: "trigger-signup", target: "send-welcome" }],
  },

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
  tpl_markdown_editor: {
    name: "content",
    value: "# 标题",
    preview: "<h1>标题</h1>",
    rows: 6,
  },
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
  tpl_chat_image: { src: "/a.png", alt: "图片", title: "图片", caption: "说明" },
  tpl_chat_images: {
    images: [{ src: "/a.png", alt: "图片" }, { src: "/b.png", alt: "图片" }],
  },
  tpl_chat_video: {
    src: "/v.mp4",
    poster: "/p.png",
    title: "视频",
    caption: "说明",
    tracks: [],
  },
  tpl_chat_confirm: {
    title: "允许执行命令",
    description: "助手需要访问工作目录",
    detail: "ls -la",
    detailLabel: "将要执行的命令",
  },
  tpl_chat_edit_composer: { value: "内容", discardedReplies: 0 },
  tpl_chat_error: { message: "失败" },
  tpl_chat_loading: { text: "生成中" },

  // 迁移自 dytescn/ui 的业务模板
  tpl_chat_sidebar_shell: {},
  tpl_chat_header_shell: {},
  tpl_chat_composer_shell: {},
  tpl_chat_message_dispatch: { role: "user", messageId: "m1", content: "内容" },
  tpl_chat_tool_msg: { messageId: "m1", toolTitle: "工具", toolCommand: "ls", toolOutput: "ok" },
  tpl_chat_form: {},
  tpl_chat_user_msg: { messageId: "m1", content: "内容" },
  tpl_chat_assistant_msg: { messageId: "m1", content: "内容" },
  tpl_chat_header_bar: { title: "标题" },
  tpl_chat_slidebar: { groups: [], currentUid: "t1", hasMore: true },
  tpl_chat_slidebar_menu: { is_pinned: false, is_archived: false },
  tpl_device_app: {
    types: [{ value: "all", label: "全部" }],
    activeType: "all",
    search: { id: "device-search", placeholder: "搜索" },
    addAction: { key: "add", title: "添加设备", variant: "brand" },
  },
  tpl_device_card: { lists: [] },
  tpl_device_form: { type_options: [], name: "", device_type: "", status: "1" },
  tpl_material_card: { lists: [] },
  tpl_material_preview: { mode: "image", url: "/a.png", name: "素材", format_text: "png" },
  tpl_plugin_card: { lists: [] },
  tpl_workspace_design_card: { designfiles: [] },
  tpl_workspace_version_list: { versions: [] },
  tpl_workspace_screen_picker_list: { screens: [] },
  tpl_workspace_add_source: {},
  tpl_workspace_dir_rule: { types: [], path: "/tmp", ruleType: "path", pattern: "/tmp" },
  tpl_design_choose: { designsofts: [] },
  tpl_design_soft_list: { designsofts: [] },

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

Deno.test("tpl_chat_message_part 支持图片、多图、视频与对话内确认", () => {
  const image = tpl.renderString(
    `<%~ include("tpl_chat_message_part", it) %>`,
    { type: "image", src: "/a.png", alt: "示例图", caption: "截图说明" },
  );
  assert(image.includes("tpl-chat-image"));
  assert(image.includes('data-chat-action="preview-image"'));
  assert(image.includes("截图说明"));

  const images = tpl.renderString(
    `<%~ include("tpl_chat_message_part", it) %>`,
    {
      type: "images",
      images: [{ src: "/a.png", alt: "1" }, { src: "/b.png", alt: "2" }],
    },
  );
  assert(images.includes("tpl-chat-images"));
  assert(images.includes('data-count="2"'));

  const video = tpl.renderString(
    `<%~ include("tpl_chat_message_part", it) %>`,
    {
      type: "video",
      video: { src: "/v.mp4", poster: "/p.png", title: "演示视频" },
    },
  );
  assert(video.includes("tpl-chat-video"));
  assert(video.includes("<video"));
  assert(video.includes('poster="/p.png"'));
  assert(video.includes('aria-label="演示视频"'));

  const confirm = tpl.renderString(
    `<%~ include("tpl_chat_message_part", it) %>`,
    {
      type: "confirm",
      confirm: {
        title: "允许写入文件",
        description: "助手请求修改项目配置",
        detail: "config.json",
        danger: true,
      },
    },
  );
  assert(confirm.includes("tpl-chat-confirm"));
  assert(confirm.includes('data-chat-action="confirm-approve"'));
  assert(confirm.includes('data-chat-action="confirm-deny"'));
  assert(confirm.includes("btn-type-error"));
  assert(confirm.includes('data-danger="true"'));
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

Deno.test("所有模板渲染结果不含被转义的属性片段", () => {
  for (const name of Object.keys(templates)) {
    const html = tpl.renderString(
      `<%~ include("${name}", it) %>`,
      fixtureFor(name),
    );
    assert(
      !html.includes('="&quot;'),
      `${name} 输出含属性片段转义（="&quot;）`,
    );
  }
});

Deno.test("tpl_vg_tabs 的 id 与 data-tab 不被转义", () => {
  const html = tpl.renderString(
    `<%~ include("tpl_vg_tabs", it) %>`,
    {
      id: "setting_tab",
      items: [{ key: "base", href: "?categories=base", title: "基础" }],
    },
  );
  assert(html.includes('id="setting_tab"'));
  assert(html.includes('data-tab="base"'));
  assert(!html.includes("&quot;"));
});

Deno.test("动态 id / data-* / uuid 属性按原值输出", () => {
  const cases: Array<[string, Record<string, unknown>, string[]]> = [
    [
      "tpl_chat_message",
      { role: "user", content: "内容", id: "m1" },
      ['data-message-id="m1"'],
    ],
    [
      "tpl_media_card",
      {
        id: "1",
        name: "素材",
        actions: [{ key: "rename", title: "重命名", id: "act1" }],
        actionsLayout: "dropdown",
      },
      ['data-action="rename"', 'id="act1"'],
    ],
    [
      "tpl_project_card_v2",
      { uuid: "p1", name: "项目" },
      ['uuid="p1"'],
    ],
    [
      "tpl_file_card",
      {
        uuid: "f1",
        name: "文件",
        actions: [{ key: "rename", title: "重命名" }],
      },
      ['uuid="f1"', 'data-action="rename"'],
    ],
    [
      "tpl_table",
      {
        id: "t1",
        columns: [{ title: "列" }],
        rows: [
          {
            uuid: "r1",
            cells: [{ text: "值" }],
            actions: [{ key: "edit", title: "编辑" }],
          },
        ],
      },
      ['id="t1"', 'data-uuid="r1"', 'data-action="edit"'],
    ],
    [
      "tpl_dropdown",
      { menuId: "menu", trigger: "更多", items: [] },
      ['aria-controls="menu"', 'id="menu"'],
    ],
    [
      "tpl_field_input",
      { name: "n", value: "旧值" },
      ['value="旧值"'],
    ],
    [
      "tpl_module_steps",
      { key: "step", steps: [], current: 0 },
      ['id="step"'],
    ],
    [
      "tpl_avatar",
      { href: "/u", alt: "头像", src: "/a.png" },
      ['href="/u"', 'aria-label="头像"'],
    ],
    [
      "tpl_model3d",
      { label: "模型" },
      ['aria-label="模型"'],
    ],
    [
      "tpl_tooltip",
      { id: "tip", content: "提示", position: "top", trigger: "<b>触发</b>" },
      ['id="tip"'],
    ],
    [
      "tpl_video",
      { src: "/v.mp4", poster: "/p.png", label: "视频" },
      ['poster="/p.png"', 'aria-label="视频"'],
    ],
  ];

  for (const [name, data, expectedList] of cases) {
    const html = tpl.renderString(`<%~ include("${name}", it) %>`, data);
    for (const expected of expectedList) {
      assert(html.includes(expected), `${name} 缺少 ${expected}`);
    }
    assert(!html.includes('="&quot;'), `${name} 输出含属性片段转义`);
  }
});

Deno.test("tpl_drawer 支持原生 dialog、位置、尺寸与变体", () => {
  const html = tpl.renderString(`<%~ include("tpl_drawer", it) %>`, {
    id: "settings",
    title: "设置",
    placement: "bottom",
    size: "lg",
    backdrop: "static",
    keyboard: false,
    scroll: true,
    sheet: true,
    translucent: true,
    instant: true,
    dark: true,
    body: "<p>内容</p>",
    footer: '<button class="vg-btn">保存</button>',
  });
  assert(html.includes("<dialog "));
  assert(
    html.includes(
      'class="vg-drawers vg-drawers--bottom vg-drawers--lg vg-drawers--sheet vg-drawers--translucent vg-drawers--instant vg-drawers--dark"',
    ),
  );
  assert(html.includes('id="settings"'));
  assert(html.includes('aria-labelledby="settings-title"'));
  assert(html.includes('data-drawer-backdrop="static"'));
  assert(html.includes('data-drawer-keyboard="false"'));
  assert(html.includes('data-drawer-scroll="true"'));
  assert(html.includes('class="vg-drawers-title" id="settings-title"'));
  assert(html.includes('class="vg-drawers-body"'));
  assert(html.includes('class="vg-drawers-footer"'));
  assert(!html.includes(" open>"));
});

Deno.test("tpl_drawer 兼容 side / 布尔 backdrop / open / 无标题", () => {
  const html = tpl.renderString(`<%~ include("tpl_drawer", it) %>`, {
    title: "",
    side: "start",
    backdrop: false,
    open: true,
    ariaLabel: "侧栏",
    body: "<p>内容</p>",
  });
  assert(html.includes("vg-drawers--start"));
  assert(html.includes('data-drawer-backdrop="false"'));
  assert(html.includes('aria-label="侧栏"'));
  assert(html.includes(" open>"));
  assert(!html.includes("vg-drawers-title"));
});

Deno.test("属性值中的引号只转义值，不转义整段属性", () => {
  const tabs = tpl.renderString(
    `<%~ include("tpl_vg_tabs", it) %>`,
    { id: 'a"b', items: [{ key: 'k"1', title: "A" }] },
  );
  assert(tabs.includes('id="a&quot;b"'));
  assert(tabs.includes('data-tab="k&quot;1"'));
  assert(!tabs.includes('="&quot;'));

  const message = tpl.renderString(
    `<%~ include("tpl_chat_message", it) %>`,
    { role: "user", content: "内容", id: 'a"b' },
  );
  assert(message.includes('data-message-id="a&quot;b"'));
  assert(!message.includes('="&quot;'));

  const input = tpl.renderString(
    `<%~ include("tpl_field_input", it) %>`,
    { name: "n", value: 'a"b' },
  );
  assert(input.includes('value="a&quot;b"'));
  assert(!input.includes('="&quot;'));

  const dropdown = tpl.renderString(
    `<%~ include("tpl_dropdown", it) %>`,
    { menuId: 'm"1', trigger: "更多", items: [] },
  );
  assert(dropdown.includes('aria-controls="m&quot;1"'));
  assert(dropdown.includes('id="m&quot;1"'));
  assert(!dropdown.includes('="&quot;'));
});

Deno.test("静态 aria-* 属性片段不被转义", () => {
  const listItem = tpl.renderString(
    `<%~ include("tpl_chat_thread_list_item", it) %>`,
    { id: "t1", title: "会话", active: true },
  );
  assert(listItem.includes('aria-current="page"'));

  const header = tpl.renderString(
    `<%~ include("tpl_header", it) %>`,
    { nav: [{ title: "首页", href: "/", active: true }] },
  );
  assert(header.includes('aria-current="page"'));

  const drawer = tpl.renderString(
    `<%~ include("tpl_drawer", it) %>`,
    { title: "抽屉", open: false, body: "内容" },
  );
  assert(drawer.includes('aria-labelledby="vg-drawer-title"'));
  assert(drawer.includes('<dialog class="vg-drawers vg-drawers--end"'));

  const menus = tpl.renderString(
    `<%~ include("tpl_menus", it) %>`,
    { items: [{ title: "首页", href: "/", active: true }] },
  );
  assert(menus.includes('aria-current="page"'));

  const accordion = tpl.renderString(
    `<%~ include("tpl_accordion", it) %>`,
    {
      key: "acc",
      items: [{ title: "标题", disabled: true, content: "内容" }],
    },
  );
  assert(accordion.includes('aria-disabled="true"'));

  const steps = tpl.renderString(
    `<%~ include("tpl_module_steps", it) %>`,
    { steps: [{ title: "步骤一" }], current: 0 },
  );
  assert(steps.includes('aria-current="step"'));

  const openFolder = tpl.renderString(
    `<%~ include("tpl_open_folder", it) %>`,
    { canGoUp: false, path: [], actions: [] },
  );
  assert(openFolder.includes('aria-disabled="true"'));
});
