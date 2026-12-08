# utils 工具

`comps/utils/` 提供模板实例获取与 uuid 生成。

## getTpl

```ts
import { getTpl } from "@funxdata/template/uicomps";

const tpl = getTpl();
const html = await tpl.renderStringAsync("tpl_page_header", { title: "标题" });
```

## uuidv4

```ts
import { uuidv4 } from "@funxdata/template/uicomps";

const id = uuidv4(); // 例如 3f2c...
```

## 说明

- `getTpl()` 读取全局 `TplToHtml` 实例。
- `uuidv4()` 用于提示条、临时节点等需要唯一 id 的场景。
