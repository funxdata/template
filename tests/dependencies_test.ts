import { assert } from "@std/assert";
import {
  templateDependencies,
  templates,
} from "../comps/registry.ts";

const includeRe = /include\(\s*["']([^"']+)["']/g;

/** 收集模板源码中的静态 include 目标（跳过 `<%` / `${` 动态模板名）。 */
const staticIncludes = (source: string): string[] => {
  const result: string[] = [];
  for (const match of source.matchAll(includeRe)) {
    const name = match[1];
    if (name.includes("<%") || name.includes("${")) continue;
    result.push(name);
  }
  return result;
};

Deno.test("所有静态 include 的目标都已注册", () => {
  for (const [name, source] of Object.entries(templates)) {
    for (const dependency of staticIncludes(source)) {
      assert(
        dependency in templates,
        `${name} include 了未注册模板 ${dependency}`,
      );
    }
  }
});

Deno.test("依赖表覆盖所有静态 include", () => {
  for (const [name, source] of Object.entries(templates)) {
    const declared = new Set(templateDependencies[name] ?? []);
    for (const dependency of staticIncludes(source)) {
      assert(
        declared.has(dependency),
        `${name} 的依赖表缺少 ${dependency}`,
      );
    }
  }
});

Deno.test("依赖表中的模板都已注册", () => {
  for (const [name, dependencies] of Object.entries(templateDependencies)) {
    assert(name in templates, `依赖表包含未注册模板 ${name}`);
    for (const dependency of dependencies) {
      assert(
        dependency in templates,
        `${name} 的依赖 ${dependency} 未注册`,
      );
    }
  }
});
