# workspace 工作区

`template/workspace/index.ts` 提供 `workspace_tpl`：页头 → 文件/设置标签 + 面包屑 → 设计文件卡。

## 数据

```ts
{
  ...PageBase,
  project?: { uuid?, name, description? };
  tabs?: TabItem[];            // 文件 / 设置
  activeTab?: string;
  breadcrumbs?: BreadcrumbItem[];
  files?: DesignFileItem[];    // name, cover, icon_svg, updated_at_display, actions
}
```

工具条里同时放标签页、面包屑和新建按钮，窄屏自动换行。

## 用法

```ts
import { workspace_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(workspace_tpl, {
  title: "品牌升级",
  tabs: [
    { key: "files", title: "文件", active: true },
    { key: "setting", title: "设置" },
  ],
  breadcrumbs: [{ title: "项目", href: "#project" }, { title: "品牌升级" }],
  files: [],
});
```

## 效果

```html
<div class="vg-tabs">
  <a href="#/template/workspace" class="select">文件</a>
  <a href="#/template/setting">设置</a>
</div>
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">品牌升级</p>
    <p class="vg-card-text">设计文件卡与面包屑由 workspace 模板组合。</p>
  </div>
</div>
```
