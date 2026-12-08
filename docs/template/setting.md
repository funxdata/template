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
