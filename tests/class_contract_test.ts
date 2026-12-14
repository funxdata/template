import { assert, assertEquals } from "@std/assert";
import {
  dynamicClasses,
  scanClassContract,
  staticClasses,
} from "../src/check-class-contract.ts";

Deno.test("模板静态 class 均已登记在 class-contract.md", async () => {
  const { unregistered } = await scanClassContract();
  const names = [...unregistered.keys()].sort();
  assertEquals(
    names,
    [],
    `以下 class 未登记：${names.join(", ")}`,
  );
});

Deno.test("动态拼接 class 被识别，不误报为文档中登记但模板未输出", async () => {
  const { dynamicClasses: dynamic, stale } = await scanClassContract();
  assert(dynamic.has("tpl-card-action"));
  assert(dynamic.has("tpl-card-tools-inline"));
  assertEquals([...stale].sort(), []);
});

Deno.test("staticClasses 丢弃动态片段与以 - 结尾的前缀", () => {
  assertEquals(
    staticClasses("tpl-card-tools<%= inline ? ' tpl-card-tools-inline' : '' %>"),
    ["tpl-card-tools"],
  );
  assertEquals(staticClasses("btn-size-<%= size || 'sm' %>"), []);
  assertEquals(staticClasses("tpl-alert tpl-alert-<%= variant %>"), [
    "tpl-alert",
  ]);
});

Deno.test("dynamicClasses 提取动态片段内字符串字面量中的 class", () => {
  const source = [
    `class="tpl-card-tools<%= inline ? ' tpl-card-tools-inline' : '' %>"`,
    `<% var actionCls = 'tpl-card-action' + (action.className ? ' ' + action.className : ''); %>`,
  ].join("\n");
  const result = dynamicClasses(source);
  assert(result.has("tpl-card-tools-inline"));
  assert(result.has("tpl-card-action"));
  assert(!result.has("tpl-card-tools"));
});
