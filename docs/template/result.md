# result 结果页

`template/result/index.ts` 提供 `result_tpl`：成功 / 警告 / 失败 / 信息状态的结果页，
包含图标、标题、说明与操作按钮。

## 数据

```ts
{
  status?: "success" | "warning" | "error" | "info";
  title: string;
  description?: string;
  actions?: Array<{ title: string; href?: string; key?: string; variant?: string }>;
}
```

## 效果

```html
<div class="vg-card">
  <div class="vg-card-body text-center">
    <i class="vg-icon icon-tip font-size-20" aria-hidden="true"></i>
    <p class="font-size-20 font-weight-lg">提交成功</p>
    <p class="vg-card-text">项目已创建，可以继续上传素材或邀请成员。</p>
    <div class="row justify-center gap-10">
      <a class="vg-btn btn-type-brand" href="#">查看项目</a>
      <button class="vg-btn">返回列表</button>
    </div>
  </div>
</div>
```

点击代码块上方的「预览」按钮查看结果页效果。
