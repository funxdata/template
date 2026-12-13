# setting 设置

`template/setting/index.ts` 提供 `setting_tpl`：页头 → 标签页 → 设置列表 → 软件分组。

## 数据

```ts
{
  ...PageBase,
  tabs?: TabItem[];            // 通用 / 设计软件 / 成员
  activeTab?: string;
  items?: SettingItem[];       // 基础设置行
  groups?: Array<{ key, title, extra?, items: SettingItem[] }>;
}
```

`SettingItem` 支持 `value`、`description`、`avatar`、`button`、`danger`、`input`、`accept`。

## tabs 渲染

`setting_tpl` 的 `tabs` 由 `tpl_tabs` 渲染，不需要下游覆盖 DOM：

```ts
const html = tpl.renderString(setting_tpl, {
  title: "设置",
  tabs: [
    { key: "general", title: "通用", active: true },
    { key: "designsoft", title: "设计软件" },
    { key: "members", title: "成员", disabled: true },
  ],
  items: [
    { key: "name", title: "项目名称", value: "品牌升级" },
  ],
});
```

如果页面沿用旧项目的 `.vg-tabs` 结构（例如 `#setting_tab`），可以直接渲染
`tpl_vg_tabs`：它同样输出 `role="tablist"` / `role="tab"` / `aria-selected`，
并在 `<li>` 上保留 `data-tab`，无 `href` 的项输出可聚焦的 `.vg-tabs-btn` 按钮。

```ts
import { tpl_vg_tabs } from "@funxdata/template/uicomps";

const tabs = tpl.renderString(tpl_vg_tabs, {
  id: "setting_tab",
  items: [
    { key: "general", title: "通用", active: true },
    { key: "designsoft", title: "设计软件" },
    { key: "members", title: "成员", disabled: true },
  ],
});
```

事件仍在容器上委托 `[data-tab]`，读取 `dataset.tab` 即可；键盘用户可以用 Tab
聚焦按钮，并用 Enter / Space 触发 click。

## 用法

```ts
import { setting_tpl } from "@funxdata/template/uitpl";

const html = await tpl.renderStringAsync(setting_tpl, {
  title: "设置",
  tabs: [{ key: "general", title: "通用", active: true }],
  items: [
    { key: "name", title: "项目名称", value: "品牌升级" },
  ],
});
```

## 效果

```html
<label class="vg-label">项目名称</label>
<div class="vg-input input-size-md">
  <input value="品牌升级" />
</div>
<button class="vg-btn btn-type-brand">保存</button>
<button class="vg-btn btn-type-error">删除项目</button>
```
