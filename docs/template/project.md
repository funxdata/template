# project 项目列表

`template/project/index.ts` 提供 `project_tpl`：搜索、归档筛选、新建卡与项目卡片网格。

## 数据

```ts
{
  ...PageBase,
  items?: ProjectCardItem[];   // uuid, name, cover, icon, updated_at, href
  addCard?: { key, title, icon? };
  filters?: PageAction[];      // 已归档等
}
```

`tpl_project_grid` 在没有项目时仍会渲染「新建卡」。

## 用法

```ts
import { project_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(project_tpl, {
  title: "所有项目",
  items: [],
  addCard: { key: "create-project", title: "创建项目", icon: "icon-plus" },
});
```

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body">
    <p class="vg-card-title">创建项目</p>
    <p class="vg-card-text">新建卡 + 项目卡网格；无项目时保留新建入口。</p>
    <button class="vg-btn btn-type-brand">新建项目</button>
  </div>
</div>
```
