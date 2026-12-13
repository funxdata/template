import { assert } from "@std/assert";
import * as uicomps from "../comps/index.ts";
import { templates } from "../comps/registry.ts";

Deno.test("uicomps 导出的 tpl_* 字符串模板都已注册", () => {
  for (const [name, value] of Object.entries(uicomps)) {
    if (!name.startsWith("tpl_")) continue;
    if (typeof value !== "string") continue;
    assert(name in templates, `${name} 已导出但未在 templates 注册`);
  }
});

Deno.test("公开入口导出的 tpl_pagination 已注册", () => {
  assert(typeof uicomps.tpl_pagination === "string");
  assert("tpl_pagination" in templates);
});

Deno.test("公开入口导出的状态模板已注册", () => {
  for (const name of ["tpl_page_loading", "tpl_page_error", "tpl_alert"]) {
    assert(name in uicomps, `${name} 未从 uicomps 导出`);
    assert(name in templates, `${name} 未在 templates 注册`);
  }
});
