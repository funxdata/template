import type { NavItem } from "@/types/page.ts";
import type { MaterialPageData } from "@/template/material/index.ts";
import type { ProjectPageData } from "@/template/project/index.ts";
import type { WorkspacePageData } from "@/template/workspace/index.ts";
import type { SettingPageData } from "@/template/setting/index.ts";
import type { DocsPageData } from "@/template/docs/index.ts";

const LOGO = "https://uicdn.funxdata.com/assets/logo_piksel.png";
// book.funxdata.com 的图片已不可达，演示数据统一改用 picsum 的稳定 seed
const AVATAR = "https://picsum.photos/seed/funxdata-avatar/200/200";
const ICON_AI = "https://picsum.photos/seed/funxdata-ai/64/64";

/** 演示用的模拟图片：picsum 按 seed 稳定输出同一张图，避免每次刷新都换。 */
const PICSUM = (seed: string): string => `https://picsum.photos/seed/${seed}/800/600`;

/** 侧栏导航：hash 对应演示页面 */
export const navItems: NavItem[] = [
  { href: "#material", icon: "icon-folder-on", title: "素材" },
  { href: "#project", icon: "icon-project", title: "项目" },
  { href: "#workspace", icon: "icon-layout-left", title: "工作区" },
  { href: "#setting", icon: "icon-setting", title: "设置" },
  { href: "#docs", icon: "icon-file-info", title: "文档" },
];

export const aside = {
  brand: "template",
  logo: LOGO,
  home: "#material",
  items: navItems,
  user: { name: "funxdata", avatar: AVATAR, href: "#setting" },
};

const materialPage: MaterialPageData = {
  title: "素材管理",
  subtitle: "管理图片、视频与文档素材，支持分类筛选与批量操作",
  actions: [
    { key: "upload", title: "上传素材", icon: "icon-cloud-up", variant: "brand" },
    { key: "new-folder", title: "新建文件夹", icon: "icon-folder-on" },
  ],
  search: { id: "material_search", placeholder: "搜索素材" },
  slots: { grid: { attrs: { id: "all-cards-content" } } },
  tabs: [
    { key: "all", title: "全部", active: true },
    { key: "image", title: "图片" },
    { key: "video", title: "视频" },
    { key: "doc", title: "文档" },
  ],
  items: [
    { id: 1, uuid: "m-1", name: "品牌主视觉", cover: PICSUM("funxdata-material-keyvisual"), type_icon: ICON_AI, updated_at: "2026-10-20", actionsLayout: "inline", actions: [{ key: "rename", title: "重命名" }, { key: "delete", title: "删除", variant: "error" }] },
    { id: 2, uuid: "m-2", name: "产品细节图", cover: PICSUM("funxdata-material-detail"), type_icon: ICON_AI, updated_at: "2026-10-19", actions: [{ key: "rename", title: "重命名" }, { key: "delete", title: "删除", variant: "error" }] },
    { id: 3, uuid: "m-3", name: "首页 Banner", cover: PICSUM("funxdata-material-banner"), type_icon: ICON_AI, updated_at: "2026-10-18", actions: [{ key: "rename", title: "重命名" }, { key: "delete", title: "删除", variant: "error" }] },
    { id: 4, uuid: "m-4", name: "宣传视频", cover: PICSUM("funxdata-material-video"), type_icon: ICON_AI, updated_at: "2026-10-16", actions: [{ key: "rename", title: "重命名" }, { key: "delete", title: "删除", variant: "error" }] },
    { id: 5, uuid: "m-5", name: "设计规范", cover: PICSUM("funxdata-material-guide"), type_icon: ICON_AI, updated_at: "2026-10-12" },
    { id: 6, uuid: "m-6", name: "未命名素材", cover: PICSUM("funxdata-material-draft"), type_icon: ICON_AI, updated_at: "2026-10-08" },
    { id: 7, uuid: "m-7", name: "活动主图", cover: PICSUM("funxdata-material-campaign"), type_icon: ICON_AI, updated_at: "2026-10-05" },
    { id: 8, uuid: "m-8", name: "产品演示视频", cover: PICSUM("funxdata-material-demo"), type_icon: ICON_AI, updated_at: "2026-10-02" },
    { id: 9, uuid: "m-9", name: "配色方案", cover: PICSUM("funxdata-material-palette"), type_icon: ICON_AI, updated_at: "2026-09-28" },
  ],
  pagination: { total: 26, amount: 3, num: 1 },
  empty: { title: "暂无素材", description: "点击右上角上传素材，或拖拽文件到这里" },
};

const projectPage: ProjectPageData = {
  title: "所有项目",
  subtitle: "共 12 个项目，按更新时间排序",
  actions: [{ key: "create-project", title: "新建项目", icon: "icon-plus", variant: "brand" }],
  filters: [{ key: "filter-archived", title: "已归档" }],
  search: { id: "project_search", placeholder: "搜索项目" },
  addCard: { key: "create-project", title: "创建项目", icon: "icon-plus" },
  items: [
    { uuid: "p-1", name: "梵响品牌升级", cover: PICSUM("funxdata-project-brand"), icon: ICON_AI, updated_at: "2026-10-24 18:20", href: "#workspace" },
    { uuid: "p-2", name: "Piksel 官网", cover: PICSUM("funxdata-project-website"), icon: ICON_AI, updated_at: "2026-10-22 09:10", href: "#workspace" },
    { uuid: "p-3", name: "智能展厅", cover: PICSUM("funxdata-project-showroom"), icon: ICON_AI, updated_at: "2026-10-18 14:05", href: "#workspace" },
    { uuid: "p-4", name: "品牌包装设计", cover: PICSUM("funxdata-project-packaging"), icon: ICON_AI, updated_at: "2026-10-15 16:30", href: "#workspace" },
    { uuid: "p-5", name: "电商专题页", cover: PICSUM("funxdata-project-ecommerce"), icon: ICON_AI, updated_at: "2026-10-12 10:05", href: "#workspace" },
    { uuid: "p-6", name: "视觉规范库", cover: PICSUM("funxdata-project-guideline"), icon: ICON_AI, updated_at: "2026-10-08 09:40", href: "#workspace" },
  ],
  pagination: { total: 12, amount: 2, num: 1 },
  empty: { title: "还没有项目", description: "点击「创建项目」开始第一个项目" },
};

const workspacePage: WorkspacePageData = {
  title: "梵响品牌升级",
  subtitle: "项目文件与版本管理",
  project: { uuid: "p-1", name: "梵响品牌升级", description: "品牌视觉与官网改版" },
  tabs: [
    { key: "list", title: "文件", active: true },
    { key: "setting", title: "设置", href: "#setting" },
  ],
  breadcrumbs: [
    { title: "所有项目", href: "#project" },
    { title: "梵响品牌升级" },
  ],
  actions: [{ key: "new-file", title: "新建设计文件", icon: "icon-plus", variant: "brand" }],
  files: [
    { uuid: "f-1", name: "主视觉.psd", cover: PICSUM("funxdata-file-keyvisual"), updated_at_display: "2026-10-24 18:20", actions: [{ key: "edit-file", title: "编辑文件" }, { key: "view-steps", title: "查看版本" }] },
    { uuid: "f-2", name: "包装设计.ai", cover: PICSUM("funxdata-file-packaging"), updated_at_display: "2026-10-23 11:02", actions: [{ key: "edit-file", title: "编辑文件" }, { key: "view-steps", title: "查看版本" }] },
    { uuid: "f-3", name: "官网首页.fig", cover: PICSUM("funxdata-file-homepage"), updated_at_display: "2026-10-22 16:40", actions: [{ key: "edit-file", title: "编辑文件" }, { key: "view-steps", title: "查看版本" }] },
    { uuid: "f-4", name: "物料清单.xlsx", cover: PICSUM("funxdata-file-bom"), updated_at_display: "2026-10-20 10:15", actions: [{ key: "edit-file", title: "编辑文件" }, { key: "view-steps", title: "查看版本" }] },
  ],
  empty: { title: "暂无设计文件", description: "点击「新建设计文件」上传或创建" },
};

const settingPage: SettingPageData = {
  title: "设置",
  subtitle: "项目信息、封面与设计软件",
  tabs: [
    { key: "general", title: "通用", active: true },
    { key: "design", title: "设计软件" },
    { key: "member", title: "成员" },
  ],
  items: [
    { key: "name", title: "项目名称", value: "梵响品牌升级", button: { key: "edit-name", title: "编辑名称" } },
    { key: "cover", title: "项目封面", description: "支持 2M 以内的 JPG、PNG 图片", avatar: ICON_AI, accept: ".jpg,.jpeg,.png", button: { key: "edit-cover", title: "上传封面" } },
    { key: "description", title: "项目简介", value: "品牌视觉与官网改版", button: { key: "edit-description", title: "编辑信息" } },
    { key: "archive", title: "项目归档", description: "注：项目未完成前，请不要归档", button: { key: "archive", title: "归档项目" } },
    { key: "delete", title: "删除项目", description: "删除后项目文件将永久删除，所有成员都无法访问", danger: true, button: { key: "delete-project", title: "删除项目", variant: "error" } },
  ],
  groups: [
    {
      key: "design-soft",
      title: "设计软件",
      extra: "检测本机已安装的设计软件",
      items: [
        { key: "detect", title: "检测软件", description: "输入关键字，如 Illustrator", input: { placeholder: "输入软件关键字" }, button: { key: "detect-soft", title: "检测" } },
        { key: "photoshop", title: "Adobe Photoshop", value: "版本 25.1", description: "路径：C:/Program Files/Adobe/Photoshop" , button: { key: "remove-soft", title: "删除" } },
        { key: "illustrator", title: "Adobe Illustrator", value: "版本 28.0", description: "路径：C:/Program Files/Adobe/Illustrator", button: { key: "remove-soft", title: "删除" } },
      ],
    },
  ],
  empty: { title: "暂无配置项" },
};

const docsPage: DocsPageData = {
  title: "模板文档",
  subtitle: "guide / ele / comps / template",
  sections: [
    {
      key: "guide",
      title: "Guide 指南",
      extra: "项目定位、三层结构、布局与样式",
      items: [
        {
          name: "三层结构",
          desc: "element → comps → template，依赖只能从下往上",
          path: "docs/guide/architecture.md",
        },
        {
          name: "项目规范",
          desc: "目录职责、模板规范、组件与变更纪律",
          path: "docs/guide/standards.md",
        },
        {
          name: "布局体系",
          desc: "三栏壳、会话区、响应式与无动画约定",
          path: "docs/guide/layout.md",
        },
        {
          name: "样式契约",
          desc: "tpl-*、vg-*、icon-* 的来源与引用方式",
          path: "docs/guide/style-binding.md",
        },
        {
          name: "本地与接入",
          desc: "deno task view 预览、注册模板与渲染页面",
          path: "docs/guide/index.md",
        },
        {
          name: "发布流程",
          desc: "JSR 发布、评分项与入口文档要求",
          path: "docs/guide/publishing.md",
        },
      ],
    },
    {
      key: "ele",
      title: "Ele 元素",
      extra: "element/*",
      items: [
        {
          name: "Link",
          desc: "链接元素，接收 href / text / type / size",
          path: "element/link/index.ts",
        },
        {
          name: "button_tpl",
          desc: "按钮元素，接收 text / btn_type / btn_size",
          path: "element/link/button.ts",
        },
        {
          name: "编写约定",
          desc: "单一语义、扁平数据、不绑定事件；需要 include 时先注册",
          path: "docs/ele/index.md",
        },
      ],
    },
    {
      key: "comps",
      title: "Comps 组件",
      extra: "comps/*/tpl.ts",
      items: [
        {
          name: "组件约定",
          desc: "include、data-action 事件与样式约定",
          path: "docs/comps/index.md",
        },
        {
          name: "page",
          desc: "页头、工具条、区块头、空状态、设置列表",
          path: "comps/layout/page/tpl.ts",
        },
        {
          name: "nav",
          desc: "应用侧栏、标签页、面包屑",
          path: "comps/navigation/nav/tpl.ts",
        },
        {
          name: "card",
          desc: "素材卡、项目卡、设计文件卡、新建卡与网格",
          path: "comps/data-display/card/tpl.ts",
        },
        {
          name: "form",
          desc: "搜索框、输入行、表单行、上传行",
          path: "comps/forms/form/tpl.ts",
        },
        {
          name: "dialog",
          desc: "提示/确认/多字段表单模板，openDialog() 返回 Promise",
          path: "comps/feedback/dialog/extra.ts + open.ts",
        },
        {
          name: "layout",
          desc: "三栏壳 tpl_shell、会话区 tpl_thread、消息 tpl_thread_message",
          path: "comps/layout/shell/tpl.ts",
        },
        {
          name: "chat",
          desc: "聊天侧栏、消息区与聊天输入区",
          path: "comps/chat/ + chat-input/",
        },
        {
          name: "pagination / select",
          desc: "分页与下拉选择",
          path: "comps/navigation/pagination/index.ts + comps/forms/select/index.ts",
        },
        {
          name: "loading / message",
          desc: "加载指示与全局提示条",
          path: "element/loading/index.ts + message/index.ts",
        },
      ],
    },
    {
      key: "template",
      title: "Template 页面",
      extra: "template/*",
      items: [
        {
          name: "页面契约",
          desc: "页面数据公共字段、渲染示例与新增页面步骤",
          path: "docs/template/index.md",
        },
        {
          name: "app_tpl",
          desc: "左侧图标栏 + 主内容壳",
          path: "template/app/index.ts",
        },
        {
          name: "material_tpl",
          desc: "素材管理：页头、搜索、类型标签、卡片网格、分页",
          path: "template/material/index.ts",
        },
        {
          name: "project_tpl",
          desc: "所有项目：搜索、归档筛选、新建卡、项目卡片",
          path: "template/project/index.ts",
        },
        {
          name: "workspace_tpl",
          desc: "工作区：文件/设置标签、面包屑、设计文件卡片",
          path: "template/workspace/index.ts",
        },
        {
          name: "setting_tpl",
          desc: "设置：标签页、设置列表、设计软件分组",
          path: "template/setting/index.ts",
        },
        {
          name: "docs_tpl",
          desc: "本文档页，使用 stylesheet 文档站布局",
          path: "template/docs/index.ts",
        },
        {
          name: "chattpl",
          desc: "聊天三栏页，沿用原 chat 组件",
          path: "template/chat/index.ts",
        },
      ],
    },
  ],
};

/** 页面模板名 -> 页面数据 */
export const pages: Record<string, Record<string, unknown>> = {
  material_tpl: materialPage as unknown as Record<string, unknown>,
  project_tpl: projectPage as unknown as Record<string, unknown>,
  workspace_tpl: workspacePage as unknown as Record<string, unknown>,
  setting_tpl: settingPage as unknown as Record<string, unknown>,
  docs_tpl: docsPage as unknown as Record<string, unknown>,
};

/** hash -> 页面模板名 */
export const pageMap: Record<string, string> = {
  material: "material_tpl",
  project: "project_tpl",
  workspace: "workspace_tpl",
  setting: "setting_tpl",
  docs: "docs_tpl",
};
