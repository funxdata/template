# exception 异常页

`template/exception/index.ts` 提供 `exception_tpl`：403 / 404 / 500 等状态的通用异常页。

## 数据

```ts
{
  code?: string | number;
  title: string;
  description?: string;
  actions?: Array<{ title: string; href?: string; key?: string; variant?: string }>;
}
```

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body text-center">
    <p class="font-size-24 font-weight-lg color-gray-500">404</p>
    <p class="font-size-20 font-weight-lg">页面不存在</p>
    <p class="vg-card-text">你访问的页面可能已被移动或删除。</p>
    <div class="row justify-center gap-10">
      <a class="vg-btn btn-type-brand" href="#">返回首页</a>
    </div>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看异常页效果。
