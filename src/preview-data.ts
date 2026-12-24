import { pages } from "./demo.ts";
import type { ChatPageData } from "@/template/chat/types.ts";
import type { ListPageData } from "@/template/list/index.ts";
import type { FormPageData } from "@/template/form/index.ts";
import type { DashboardPageData } from "@/template/dashboard/index.ts";
import type { ResultPageData } from "@/template/result/index.ts";
import type { ExceptionPageData } from "@/template/exception/index.ts";
import type { DetailPageData } from "@/template/detail/index.ts";
import type { AppShellData } from "@/template/app/index.ts";
import type { SkillsPageData } from "@/template/skills/index.ts";
import type { TaskflowsPageData } from "@/template/taskflows/index.ts";

/**
 * 模块预览页的演示数据：`template/*` 的整页模板需要数据才能渲染出完整布局，
 * 这里为每个页面模块准备一份可运行的数据，方便在 `/<module>` 直接做组合、拼装测试。
 *
 * 组件 / 元素模块没有整页模板，预览页改渲染其文档里的 html 示例，见 src/preview.ts。
 */

const LOGO = "https://uicdn.funxdata.com/assets/logo_piksel.png";
const AVATAR = "https://book.funxdata.com/public/img/funxdata/website/feature-03.png";

const chatPreview: ChatPageData = {
  threads: [
    { id: "t1", title: "设计聊天页", time: "2m", active: true },
    { id: "t2", title: "组件组合规范", time: "1h" },
    { id: "t3", title: "图片预览交互", time: "昨天" },
  ],
  header: {
    title: "设计聊天页",
    subtitle: "3 条消息",
    model: { name: "Fable 5.1", meta: "128k" },
  },
  messages: [
    { role: "user", content: "帮我用 template 组合一个聊天页。" },
    {
      role: "assistant",
      branches: { index: 1, count: 2 },
      parts: [
        { type: "text", text: "用 chattpl 打底，再把 comps/chat 的线程、消息、输入区拼进来即可。" },
        {
          type: "reasoning",
          reasoning: {
            title: "思考过程",
            duration: "2s",
            content: "先看 chattpl 的组合方式，再决定消息片段里放哪些子模板。",
          },
        },
        {
          type: "tool",
          tool: {
            name: "read_file",
            status: "success",
            duration: "0.3s",
            args: '{"path":"comps/chat/thread/index.ts"}',
            result: '<p class="text-sm">已读取 tpl_chat_thread：线程列表 + 消息流 + 输入区。</p>',
          },
        },
        {
          type: "sources",
          sources: [
            {
              title: "chat-thread 文档",
              url: "https://jsr.io/@funxdata/template",
              snippet: "线程模板的组合方式与数据契约",
            },
          ],
        },
        { type: "code", language: "ts", code: 'const html = await tpl.renderStringAsync(chattpl, data);' },
        {
          type: "image",
          src: AVATAR,
          alt: "页面结构示意",
          title: "布局示意",
          caption: "线程列表 + 消息流 + 输入区",
        },
        {
          type: "video",
          video: {
            src: "https://mdn.github.io/shared-assets/videos/flower.mp4",
            poster: LOGO,
            title: "演示视频",
            caption: "消息内嵌视频播放",
            aspect: "16-9",
          },
        },
        {
          type: "confirm",
          confirm: {
            title: "允许执行命令",
            description: "助手需要在项目目录执行构建命令。",
            detailLabel: "将要执行的命令",
            detail: "deno task build",
          },
        },
      ],
    },
    { role: "user", content: "输入区可以带附件吗？" },
    {
      role: "assistant",
      content: "可以，composer 的 attachments 会渲染成 tpl_chat_attachment。",
      createdAt: "刚刚",
      attachments: [
        { name: "设计稿.png", size: "182 KB", kind: "image", url: AVATAR },
        { name: "演示.mp4", size: "1.8 MB", kind: "video" },
      ],
    },
  ],
  composer: {
    placeholder: "输入消息，回车发送…",
    model: {
      name: "Fable 5.1",
      options: [
        { id: "fable-51", name: "Fable 5.1", meta: "128k" },
        { id: "fable-50", name: "Fable 5.0", meta: "64k" },
      ],
    },
    attachments: [{ name: "需求说明.md", size: "12 KB", kind: "document" }],
  },
  welcome: {
    title: "开始新的对话",
    description: "随便问点什么，或从下面的建议开始。",
    suggestions: [
      { title: "帮我设计一个聊天页" },
      { title: "列出可用组件" },
    ],
  },
};

const listPreview: ListPageData = {
  title: "门店管理",
  tabs: [
    { key: "store", title: "门店", active: true },
    { key: "group", title: "分组" },
  ],
  actions: [
    { key: "create-store", title: "添加门店", variant: "brand" },
    { key: "export", title: "导出" },
  ],
  columns: [{ title: "门店名称" }, { title: "创建人" }, { title: "状态" }],
  rows: [
    {
      uuid: "s-1",
      cells: [{ text: "一号店" }, { text: "admin" }, { text: "营业中" }],
      actions: [{ title: "编辑", key: "edit" }, { title: "删除", key: "delete", danger: true }],
    },
    {
      uuid: "s-2",
      cells: [{ text: "二号店" }, { text: "operator" }, { text: "已歇业" }],
      actions: [{ title: "编辑", key: "edit" }, { title: "删除", key: "delete", danger: true }],
    },
  ],
  pagination: { total: 12, amount: 2, num: 1 },
  empty: "暂无门店",
};

const inputHtml = (placeholder: string): string =>
  `<div class="vg-input input-size-lg flex1"><input placeholder="${placeholder}" autocomplete="off"></div>`;
const textareaHtml = (placeholder: string): string =>
  `<div class="vg-textarea"><textarea rows="4" class="vg-textarea-value" placeholder="${placeholder}"></textarea></div>`;

const formPreview: FormPageData = {
  title: "添加门店",
  submitText: "添加",
  cancelText: "取消",
  sections: [
    {
      title: "基本信息",
      fields: [
        { label: "门店名称", input: inputHtml("输入门店名称") },
        { label: "店长", input: inputHtml("输入店长姓名") },
      ],
    },
    {
      title: "补充信息",
      fields: [
        { label: "备注", input: textareaHtml("输入备注") },
      ],
    },
  ],
};

const dashboardPreview: DashboardPageData = {
  welcome: "下午好，管理员",
  subtitle: "今天有 3 个待处理任务",
  stats: [
    { title: "项目数", value: 12, icon: "icon-project", trendText: "较上周 +2" },
    { title: "素材数", value: 328, icon: "icon-folder-on", trendText: "本周新增 26" },
    { title: "成员", value: 8, icon: "icon-user", trendText: "2 人在线" },
  ],
  quickActions: [
    { title: "新建项目", href: "#project" },
    { title: "上传素材", key: "upload" },
    { title: "邀请成员", key: "invite" },
  ],
  activities: [
    { title: "创建了项目「品牌升级」", time: "10:24" },
    { title: "上传了 8 个素材", time: "09:50" },
    { title: "更新了设计规范", time: "昨天" },
  ],
};

const resultPreview: ResultPageData = {
  status: "success",
  title: "提交成功",
  description: "项目已创建，可以继续上传素材或邀请成员。",
  actions: [
    { title: "查看项目", href: "#project", variant: "brand" },
    { title: "返回列表", key: "back" },
  ],
};

const exceptionPreview: ExceptionPageData = {
  code: 404,
  title: "页面不存在",
  description: "你访问的页面可能已被移动或删除。",
  actions: [{ title: "返回首页", href: "/", variant: "brand" }],
};

const detailPreview: DetailPageData = {
  title: "梵响品牌升级",
  subtitle: "项目详情",
  actions: [
    { title: "编辑", key: "edit", variant: "brand" },
    { title: "删除", key: "delete" },
  ],
  items: [
    { label: "项目名称", value: "梵响品牌升级" },
    { label: "负责人", value: "admin" },
    { label: "成员数", value: "8 人" },
    { label: "创建时间", value: "2026-10-24 18:20" },
    { label: "简介", value: "品牌视觉与官网改版" },
  ],
};

const appPreview: AppShellData = {
  aside: {
    brand: "template",
    logo: LOGO,
    home: "/material",
    items: [
      { href: "/material", icon: "icon-folder-on", title: "素材", active: true },
      { href: "/project", icon: "icon-project", title: "项目" },
      { href: "/workspace", icon: "icon-layout-left", title: "工作区" },
      { href: "/dashboard", icon: "icon-grid", title: "工作台" },
      { href: "/setting", icon: "icon-setting", title: "设置" },
    ],
    user: { name: "funxdata", avatar: AVATAR, href: "/setting" },
  },
  page: "material_tpl",
  pageData: pages.material_tpl,
};

const skillsPreview: SkillsPageData = {
  title: "Skills",
  subtitle: "项目内的开发规范与操作手册，点击条目展开查看与编辑 Markdown 内容",
  empty: { title: "暂无 skills", description: "新规范落盘后在这里登记" },
  items: [
    {
      key: "no-verify-during-dev",
      name: "规范：开发过程中直接修改，不做自动验证",
      summary: "开发过程中直接修改，不自行启动预览或截图；由用户通过页面确认",
      open: true,
      rows: 10,
      content: [
        "# 规范：开发过程中直接修改，不做自动验证",
        "",
        "- 状态：生效中（2026-12-09）",
        "- 适用范围：本仓库的日常开发（模板、页面、路由、脚本调整）",
        "",
        "## 规则",
        "",
        "1. 用户会在本地启动并保持 `deno task view` 运行，页面由用户自己查看。",
        "2. 开发过程中不启动 `deno task view`，不调用命令行的内置浏览器或截图验证页面。",
        "3. 直接修改代码或模板；修改后说明变更点，按需做静态检查。",
      ].join("\n"),
    },
    {
      key: "no-inline-style",
      name: "规范：模板只输出 class，不写内联样式",
      summary: "模板只输出 class 与结构，不写颜色值或内联样式；样式问题转到 stylesheet",
      rows: 10,
      content: [
        "# 规范：模板只输出 class，不写内联样式",
        "",
        "- 状态：生效中（2026-12-09）",
        "- 适用范围：`element/**`、`comps/**`、`template/**`",
        "",
        "## 规则",
        "",
        "1. 模板只输出结构、class 与 `data-*`，不写 `style` 属性、颜色值、间距值或媒体查询。",
        "2. 样式统一由 funxdata/stylesheet 提供。",
        "3. class 契约以 docs/guide/style-binding.md 为准。",
      ].join("\n"),
    },
  ],
};

const taskflowsPreview: TaskflowsPageData = {
  title: "新客欢迎流程",
  subtitle: "用户注册后自动发送欢迎邮件并同步线索",
  pluginOptions: ["用户注册", "发送欢迎邮件", "调用 AI 助手", "数据库查询", "发送短信", "更新客户标签"],
  methodOptions: ["Webhook", "HTTP 请求", "消息推送", "SQL 查询", "脚本执行", "AI 调用"],
  steps: [
    {
      key: "trigger-signup",
      plugin: "用户注册",
      method: "Webhook",
      useAI: false,
      position: { x: 16, y: 72 },
      params: [
        "# 输入输出参数",
        "",
        "- 输入：`user.signup`",
        "- 来源：官网 / 应用",
      ].join("\n"),
    },
    {
      key: "send-welcome",
      plugin: "发送欢迎邮件",
      method: "消息推送",
      useAI: true,
      position: { x: 216, y: 72 },
      params: [
        "# 输入输出参数",
        "",
        "1. 输入：`email`、`template = welcome`",
        "2. 输出：`message_id`",
      ].join("\n"),
    },
    {
      key: "check-plan",
      plugin: "数据库查询",
      method: "SQL 查询",
      useAI: true,
      position: { x: 416, y: 72 },
      params: "输入：`customer_id`\n\n输出：`is_paid`、`plan`",
    },
  ],
};

/** 模块名 -> 整页模板与演示数据。 */
export const PAGE_PREVIEWS: Record<string, { tpl: string; data: Record<string, unknown> }> = {
  app: { tpl: "app_tpl", data: appPreview as unknown as Record<string, unknown> },
  material: { tpl: "material_tpl", data: pages.material_tpl },
  project: { tpl: "project_tpl", data: pages.project_tpl },
  workspace: { tpl: "workspace_tpl", data: pages.workspace_tpl },
  setting: { tpl: "setting_tpl", data: pages.setting_tpl },
  docs: { tpl: "docs_tpl", data: pages.docs_tpl },
  chat: { tpl: "chattpl", data: chatPreview as unknown as Record<string, unknown> },
  list: { tpl: "list_tpl", data: listPreview as unknown as Record<string, unknown> },
  form: { tpl: "form_tpl", data: formPreview as unknown as Record<string, unknown> },
  dashboard: { tpl: "dashboard_tpl", data: dashboardPreview as unknown as Record<string, unknown> },
  result: { tpl: "result_tpl", data: resultPreview as unknown as Record<string, unknown> },
  exception: { tpl: "exception_tpl", data: exceptionPreview as unknown as Record<string, unknown> },
  detail: { tpl: "detail_tpl", data: detailPreview as unknown as Record<string, unknown> },
  skills: { tpl: "skills_tpl", data: skillsPreview as unknown as Record<string, unknown> },
  taskflows: { tpl: "taskflows_tpl", data: taskflowsPreview as unknown as Record<string, unknown> },
};
