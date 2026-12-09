# module 模块步骤条

`comps/layout/module/tpl.ts` 提供 `tpl_module_steps`：步骤条 + 内容区 + 底部按钮区，
与 frame-manager 共用。

## 用法

```ts
import { tpl_module_steps } from "@funxdata/template/uicomps";

const html = tpl.renderString(tpl_module_steps, {
  steps: [{ title: "基础信息" }, { title: "配置" }, { title: "完成" }],
  current: 1,
  actions: '<button class="vg-btn btn-type-brand">下一步</button>',
});
```

## 参数

| 字段 | 说明 |
| --- | --- |
| `steps[].title` | 步骤标题 |
| `steps[].status` | `done` / `current` / `todo` |
| `current` | 当前步骤索引 |
| `body` | 步骤内容 HTML（插槽） |
| `actions` | 底部按钮 HTML（插槽） |

当前步骤输出 `aria-current="step"`，底部按钮区固定在模块底部。

## 效果

```html
<div class="vg-module-steps">
  <ol class="vg-module-steps-list">
    <li class="vg-module-steps-item done"><span class="vg-module-steps-index">1</span><span class="vg-module-steps-title">基础信息</span></li>
    <li class="vg-module-steps-item current" aria-current="step"><span class="vg-module-steps-index">2</span><span class="vg-module-steps-title">配置</span></li>
    <li class="vg-module-steps-item todo"><span class="vg-module-steps-index">3</span><span class="vg-module-steps-title">完成</span></li>
  </ol>
  <div class="vg-module-steps-button">
    <div><button class="vg-btn btn-type-brand">下一步</button></div>
  </div>
</div>
```
