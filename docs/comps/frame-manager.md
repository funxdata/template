# frame-manager 框架容器

`comps/layout/frame-manager/tpl.ts` 提供 `tpl_frame_manager`：步骤条 + 框架内容，
步骤条复用 `tpl_module_steps`。

## 用法

```ts
import { tpl_frame_manager } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_frame_manager, {
  steps: [{ title: "基础信息" }, { title: "配置" }, { title: "完成" }],
  current: 1,
  content: "<p>当前步骤内容</p>",
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `steps` | 步骤数组，与 module 共用 |
| `current` | 当前步骤索引 |
| `content` | 框架内容 HTML（插槽） |
| `actions` | 底部操作 HTML（插槽） |

依赖 `tpl_module_steps` 已注册；渲染时通过 `include` 组合。

## 效果

```html
<div class="vg-module-steps">
  <div class="vg-module-steps-button">
    <div>
      <button class="vg-btn btn-size-sm" type="button">上一步</button>
      <button class="vg-btn btn-type-brand btn-size-sm" type="button">下一步</button>
    </div>
  </div>
</div>
```
