# detail 详情页

`template/detail/index.ts` 提供 `detail_tpl`：标题 + 操作 + 描述字段列表，适合成员、
门店、项目、商品等详情页。

## 数据

```ts
{
  title: string;
  subtitle?: string;
  items: Array<{ label: string; value: string }>;
  actions?: Array<{ title: string; href?: string; key?: string; variant?: string }>;
}
```

## 效果

```html
<div class="row align-center justify-space-between">
  <div>
    <p class="font-size-20 font-weight-lg">品牌升级</p>
    <p class="font-size-14 color-gray-500">项目详情</p>
  </div>
  <button class="vg-btn btn-size-sm">编辑</button>
</div>
<div class="vg-card">
  <div class="vg-card-body">
    <ul>
      <li class="row align-center mb-12"><span class="w-105 color-gray-500">项目名称</span><span>品牌升级</span></li>
      <li class="row align-center mb-12"><span class="w-105 color-gray-500">负责人</span><span>admin</span></li>
      <li class="row align-center mb-12"><span class="w-105 color-gray-500">创建时间</span><span>2026-12-09</span></li>
    </ul>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看详情页效果。
